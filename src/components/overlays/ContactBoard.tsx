import { useReducer, useRef } from 'react'
import { useForm } from '@formspree/react' // 👈 新增：引入 Formspree
import { NOTE_COLORS, SEED_NOTES } from '../../data/content'
import CloseButton from './CloseButton'
import ContactTypewriter from './ContactTypewriter'
import './overlay.css'
import './contact.css'

type Note = {
  id: string
  no: number
  text: string
  color: string
  x: number
  y: number
  rot: number
  /** 用户自己钉上去的便签才可以拖动、移动和删除 */
  own: boolean
}

type Board = {
  /** 下一张便签的编号，同时显示在打字纸抬头上 */
  seq: number
  notes: Note[]
  draft: string
  /** 刚钉上去、正在播入场动画的便签 */
  fresh: string | null
  /** 给屏幕阅读器的状态播报 */
  status: string
}

type Action =
  | { type: 'draft'; text: string }
  | { type: 'pin' }
  | { type: 'settle'; id: string }
  | { type: 'move'; id: string; x: number; y: number }
  | { type: 'remove'; id: string }

/* 软木板上不压住打字机的落点 */
const SPOTS = [
  { x: 34, y: 14 },
  { x: 52, y: 8 },
  { x: 16, y: 12 },
  { x: 63, y: 46 },
  { x: 8, y: 62 },
  { x: 44, y: 62 },
  { x: 86, y: 58 },
  { x: 24, y: 33 },
]

const FIRST_NO = SEED_NOTES.length + 1

/** 由编号推出的确定性抖动：reducer 必须是纯函数，不能在里面掷随机数 */
function jitter(seed: number, span: number) {
  const t = Math.sin(seed * 12.9898) * 43758.5453
  return (t - Math.floor(t) - 0.5) * span
}

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n))
}

const initial: Board = {
  seq: FIRST_NO,
  notes: SEED_NOTES.map((n) => ({ ...n, no: 0, own: false })),
  draft: '',
  fresh: null,
  status: '',
}

/**
 * 便签板事务。
 */
function reduce(state: Board, action: Action): Board {
  switch (action.type) {
    case 'draft':
      return { ...state, draft: action.text }

    case 'pin': {
      const text = state.draft.trim()
      if (!text) return state
      const no = state.seq
      const id = `n${no}`
      const spot = SPOTS[(no - FIRST_NO) % SPOTS.length]
      const note: Note = {
        id,
        no,
        text,
        color: NOTE_COLORS[(no - 1) % NOTE_COLORS.length],
        x: clamp(spot.x + jitter(no, 6), 0, 88),
        y: clamp(spot.y + jitter(no + 99, 6), 0, 78),
        rot: jitter(no + 7, 8),
        own: true,
      }
      return {
        seq: no + 1,
        notes: [...state.notes, note],
        draft: '',
        fresh: id,
        status: `便签 ${String(no).padStart(3, '0')} 已钉在软木板上。`,
      }
    }

    case 'settle':
      return state.fresh === action.id ? { ...state, fresh: null } : state

    case 'move':
      return {
        ...state,
        notes: state.notes.map((n) => (n.id === action.id ? { ...n, x: action.x, y: action.y } : n)),
      }

    case 'remove': {
      const gone = state.notes.find((n) => n.id === action.id)
      if (!gone?.own) return state
      return {
        ...state,
        notes: state.notes.filter((n) => n.id !== action.id),
        fresh: state.fresh === action.id ? null : state.fresh,
        status: `便签 ${String(gone.no).padStart(3, '0')} 已取下。`,
      }
    }
  }
}

/** CONTACT —— 软木板 + 打字机留言 */
export default function ContactBoard() {
  const [board, dispatch] = useReducer(reduce, initial)
  // 👇 👇 👇 注意：把你自己的 Formspree ID 填在这里！ 👇 👇 👇
  const [formState, submitToFormspree] = useForm('YOUR_FORM_ID') 
  
  const taRef = useRef<HTMLTextAreaElement>(null)
  const corkRef = useRef<HTMLDivElement>(null)

  // 修改了 pin 函数，在生成本地便签前，先发送邮件
  const pin = async () => {
    if (!board.draft.trim()) {
      taRef.current?.focus()
      return
    }

    // 1. 发送留言到你的邮箱
    await submitToFormspree({ message: board.draft, date: new Date().toLocaleString() })
    
    // 2. 在本机生成一张便利贴
    dispatch({ type: 'pin' })
    taRef.current?.focus()
  }

  const moveTo = (el: HTMLElement, note: Note, x: number, y: number) => {
    const cork = corkRef.current
    if (!cork) return
    const cr = cork.getBoundingClientRect()
    const w = el.offsetWidth
    const h = el.offsetHeight
    const rad = (note.rot * Math.PI) / 180
    const cos = Math.abs(Math.cos(rad))
    const sin = Math.abs(Math.sin(rad))
    const padX = (w * cos + h * sin - w) / 2
    const padY = (w * sin + h * cos - h) / 2
    const minX = (padX / cr.width) * 100
    const minY = (padY / cr.height) * 100
    dispatch({
      type: 'move',
      id: note.id,
      x: clamp(x, minX, 100 - ((w + padX) / cr.width) * 100),
      y: clamp(y, minY, 100 - ((h + padY) / cr.height) * 100),
    })
  }

  const startDrag = (e: React.PointerEvent<HTMLDivElement>, note: Note) => {
    if (!note.own || e.button !== 0) return
    const el = e.currentTarget
    const cork = corkRef.current
    if (!cork) return
    const cr = cork.getBoundingClientRect()
    const startX = e.clientX
    const startY = e.clientY
    try {
      el.setPointerCapture(e.pointerId)
    } catch {}
    el.focus({ preventScroll: true })

    const onMove = (ev: PointerEvent) => {
      moveTo(
        el,
        note,
        note.x + ((ev.clientX - startX) / cr.width) * 100,
        note.y + ((ev.clientY - startY) / cr.height) * 100,
      )
    }
    const stop = () => {
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerup', stop)
      el.removeEventListener('pointercancel', stop)
    }
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerup', stop)
    el.addEventListener('pointercancel', stop)
  }

  const onNoteKey = (e: React.KeyboardEvent<HTMLDivElement>, note: Note) => {
    if (!note.own) return
    const step = e.shiftKey ? 8 : 2
    const el = e.currentTarget
    switch (e.key) {
      case 'ArrowLeft':
        e.preventDefault()
        moveTo(el, note, note.x - step, note.y)
        break
      case 'ArrowRight':
        e.preventDefault()
        moveTo(el, note, note.x + step, note.y)
        break
      case 'ArrowUp':
        e.preventDefault()
        moveTo(el, note, note.x, note.y - step)
        break
      case 'ArrowDown':
        e.preventDefault()
        moveTo(el, note, note.x, note.y + step)
        break
      case 'Delete':
      case 'Backspace':
        e.preventDefault()
        dispatch({ type: 'remove', id: note.id })
        taRef.current?.focus()
        break
    }
  }

  const noteNo = String(board.seq).padStart(3, '0')

  return (
    <div className="ov">
      <div className="cb">
        <CloseButton />
        <div className="cb__frame">
          <div className="cb__cork" ref={corkRef}>
            <p className="cb__sr" aria-live="polite">
              {board.status}
            </p>

            {board.notes.map((n) => (
              <div
                key={n.id}
                className="cb__note"
                data-fresh={board.fresh === n.id ? '' : undefined}
                data-own={n.own || undefined}
                aria-hidden={n.own ? undefined : true}
                role={n.own ? 'group' : undefined}
                aria-roledescription={n.own ? '便签' : undefined}
                aria-label={
                  n.own
                    ? `便签 ${String(n.no).padStart(3, '0')}：${n.text}。方向键移动，Shift 加速，Delete 取下。`
                    : undefined
                }
                tabIndex={n.own ? 0 : undefined}
                onPointerDown={(e) => startDrag(e, n)}
                onKeyDown={(e) => onNoteKey(e, n)}
                onAnimationEnd={() => dispatch({ type: 'settle', id: n.id })}
                style={{
                  left: `${n.x}%`,
                  top: `${n.y}%`,
                  background: n.color,
                  transform: `rotate(${n.rot}deg)`,
                }}
              >
                <span className="cb__pin" aria-hidden />
                {/* 强制显示文字 */}
                <p style={{ color: '#333', fontSize: '14px', opacity: 1, visibility: 'visible' }}>{n.text}</p>
                {n.own && (
                  <button
                    type="button"
                    className="cb__del"
                    aria-label={`取下便签 ${String(n.no).padStart(3, '0')}`}
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={() => {
                      dispatch({ type: 'remove', id: n.id })
                      taRef.current?.focus()
                    }}
                  >
                    ×
                  </button>
                )}
              </div>
            ))}

            <div className="cb__machine" aria-hidden>
              <ContactTypewriter />
            </div>

            <form
              className="cb__paper"
              onSubmit={(e) => {
                e.preventDefault()
                pin()
              }}
            >
              <span className="cb__paperTop">
                <span>NOTE No. {noteNo}</span>
                <span>TYPEWRITER OFFICE</span>
              </span>
              <textarea
                ref={taRef}
                className="cb__input"
                value={board.draft}
                maxLength={90}
                spellCheck={false}
                aria-label="留言内容"
                placeholder="在这里输入一段想法……"
                onChange={(e) => dispatch({ type: 'draft', text: e.target.value })}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
                    e.preventDefault()
                    pin()
                  }
                }}
              />
              <span className="cb__paperFoot">
                <span className="cb__kbd">⌘ / Ctrl + Enter</span>
                {/* 发送时按钮会变成“发送中...”，防止连续点击 */}
                <button type="submit" className="cb__submit" disabled={formState.submitting}>
                  {formState.submitting ? '发送中...' : 'TYPE NOTE'}
                </button>
              </span>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
