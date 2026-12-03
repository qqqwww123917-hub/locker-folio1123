/* ============================================================================
 * 首屏资源清单 AssetManifest
 * ========================================================================== */

import { useSyncExternalStore } from 'react'

/* ── 类型 ─────────────────────────────────────────────────── */

export type AssetKind = 'image' | 'font'

export type AssetGroup =
  | 'hero.prop'
  | 'hero.decal'
  | 'type.display'
  | 'work.poster'
  | 'work.photo'
  | 'work.cover'
  | 'work.magazine'

export type FailPolicy = 'error' | 'degrade'

export type AssetVariant = {
  width: number
  url: string
  bytes: number
  version: string
}

export type AssetEntry = {
  id: string
  url: string
  kind: AssetKind
  group: AssetGroup
  blocking: boolean
  preload: boolean
  bytes: number
  decode: 'img-decode' | 'font-ready'
  fallback: string | null
  onFail: FailPolicy
  timeoutMs: number
  license: string
  version: string
  variants: readonly AssetVariant[]
}

const DEFAULT_TIMEOUT = 9_000
const LICENSE_TODO = 'unverified/待确认'
// ✅ 直接把你的仓库前缀写死，绝不报错
const BASE = '/locker-folio1123/'

function prop(
  id: string,
  url: string,
  bytes: number,
  version: string,
  preload = false,
): AssetEntry {
  return {
    id,
    url: BASE + url.replace(/^\//, ''),
    kind: 'image',
    group: 'hero.prop',
    blocking: true,
    preload,
    bytes,
    decode: 'img-decode',
    fallback: null,
    onFail: 'error',
    timeoutMs: DEFAULT_TIMEOUT,
    license: LICENSE_TODO,
    version,
    variants: [],
  }
}

function decal(
  id: string,
  url: string,
  bytes: number,
  version: string,
  preload = false,
): AssetEntry {
  return {
    id,
    url: BASE + url.replace(/^\//, ''),
    kind: 'image',
    group: 'hero.decal',
    blocking: true,
    preload,
    bytes,
    decode: 'img-decode',
    fallback: null,
    onFail: 'degrade',
    timeoutMs: 8_000,
    license: LICENSE_TODO,
    version,
    variants: [],
  }
}

function lazyAsset(
  id: string,
  url: string,
  group: AssetGroup,
  bytes: number,
  version: string,
): AssetEntry {
  return {
    id,
    url: BASE + url.replace(/^\//, ''),
    kind: 'image',
    group,
    blocking: false,
    preload: false,
    bytes,
    decode: 'img-decode',
    fallback: null,
    onFail: 'degrade',
    timeoutMs: DEFAULT_TIMEOUT,
    license: LICENSE_TODO,
    version,
    variants: (WORK_VARIANTS[url] ?? []).map((v) => ({
      ...v,
      url: BASE + v.url.replace(/^\//, ''),
    })),
  }
}

/* ── 清单本体 ─────────────────────────────────────────────── */

const HERO_PROPS: AssetEntry[] = [
  prop('hero.posterwall', '/assets/obj/posterwall.webp', 83900, '2e4607b3', true),
  prop('hero.findaword', '/assets/obj/findaword2.webp', 30894, '193897a8', true),
  prop('hero.door4.polaroids', '/assets/obj2/polaroids.webp', 65492, 'df8d6564', true),
]

const HERO_DECALS: AssetEntry[] = [
  decal('hero.decalAtlas', '/assets/obj2/doorDecals.webp', 244716, '41baddc8', true),
]

const TYPE_STAGE: AssetEntry = {
  id: 'type.display',
  url: 'https://fonts.googleapis.com/css2?family=Ultra…',
  kind: 'font',
  group: 'type.display',
  blocking: true,
  preload: false,
  bytes: 24_000,
  decode: 'font-ready',
  fallback: 'system-ui 尺寸校准回退栈（见 global.css --font-*）',
  onFail: 'degrade',
  timeoutMs: 2_500,
  license: 'Google Fonts / OFL',
  version: 'css2-2026-08',
  variants: [],
}

const WORK_VARIANTS: Record<string, readonly AssetVariant[]> = {
  '/assets/photo/p1.webp': [
    { width: 300, url: '/assets/photo/p1-300.webp', bytes: 9470, version: '3f9595f9' },
    { width: 600, url: '/assets/photo/p1-600.webp', bytes: 30562, version: '699959ac' },
    { width: 900, url: '/assets/photo/p1-900.webp', bytes: 57478, version: 'e9a9e0ad' },
  ],
  '/assets/photo/p2.webp': [
    { width: 300, url: '/assets/photo/p2-300.webp', bytes: 12300, version: '51c1a6cb' },
    { width: 600, url: '/assets/photo/p2-600.webp', bytes: 45054, version: 'cc7ee9fb' },
    { width: 900, url: '/assets/photo/p2-900.webp', bytes: 92466, version: 'adf44781' },
  ],
  '/assets/photo/p3.webp': [
    { width: 300, url: '/assets/photo/p3-300.webp', bytes: 15680, version: '1b51f0b6' },
    { width: 600, url: '/assets/photo/p3-600.webp', bytes: 56048, version: 'c159422d' },
    { width: 900, url: '/assets/photo/p3-900.webp', bytes: 114590, version: 'edc6b1cb' },
  ],
  '/assets/photo/p4.webp': [
    { width: 300, url: '/assets/photo/p4-300.webp', bytes: 6144, version: '348bee3c' },
    { width: 600, url: '/assets/photo/p4-600.webp', bytes: 17086, version: '7b67284a' },
    { width: 900, url: '/assets/photo/p4-900.webp', bytes: 30724, version: '02d86f2e' },
  ],
  '/assets/photo/p5.webp': [
    { width: 300, url: '/assets/photo/p5-300.webp', bytes: 6452, version: 'b5012b78' },
    { width: 600, url: '/assets/photo/p5-600.webp', bytes: 20132, version: 'e743da83' },
    { width: 900, url: '/assets/photo/p5-900.webp', bytes: 39166, version: 'a4bb8f0a' },
  ],
  '/assets/photo/p6.webp': [
    { width: 300, url: '/assets/photo/p6-300.webp', bytes: 16512, version: '8bda4dff' },
    { width: 600, url: '/assets/photo/p6-600.webp', bytes: 59526, version: '1649edae' },
    { width: 900, url: '/assets/photo/p6-900.webp', bytes: 118540, version: '180765eb' },
  ],
  '/assets/posters/butterfly.webp': [
    { width: 400, url: '/assets/posters/butterfly-400.webp', bytes: 17446, version: 'be190f40' },
    { width: 700, url: '/assets/posters/butterfly-700.webp', bytes: 42286, version: 'd9d5182c' },
  ],
  '/assets/posters/childhood.webp': [
    { width: 400, url: '/assets/posters/childhood-400.webp', bytes: 33844, version: 'f28eb893' },
    { width: 700, url: '/assets/posters/childhood-700.webp', bytes: 75096, version: '90aedcf9' },
  ],
  '/assets/posters/chocaward.webp': [
    { width: 400, url: '/assets/posters/chocaward-400.webp', bytes: 17402, version: '781de108' },
    { width: 700, url: '/assets/posters/chocaward-700.webp', bytes: 39798, version: 'ca85c960' },
  ],
  '/assets/posters/chocmint.webp': [
    { width: 400, url: '/assets/posters/chocmint-400.webp', bytes: 13866, version: 'e0ad8732' },
    { width: 700, url: '/assets/posters/chocmint-700.webp', bytes: 34908, version: 'b07fccbe' },
  ],
  '/assets/posters/frangipani.webp': [
    { width: 400, url: '/assets/posters/frangipani-400.webp', bytes: 10878, version: '5243ca8d' },
    { width: 700, url: '/assets/posters/frangipani-700.webp', bytes: 21570, version: '27fd936e' },
  ],
  '/assets/posters/grassfest.webp': [
    { width: 400, url: '/assets/posters/grassfest-400.webp', bytes: 39122, version: '1d9da198' },
    { width: 700, url: '/assets/posters/grassfest-700.webp', bytes: 99842, version: 'ad1f1e82' },
  ],
  '/assets/posters/greenapple.webp': [
    { width: 400, url: '/assets/posters/greenapple-400.webp', bytes: 11500, version: '4a5b4d09' },
    { width: 700, url: '/assets/posters/greenapple-700.webp', bytes: 24714, version: 'cd8252d1' },
  ],
  '/assets/posters/happynewyear.webp': [
    { width: 400, url: '/assets/posters/happynewyear-400.webp', bytes: 24158, version: '506b38c9' },
    { width: 700, url: '/assets/posters/happynewyear-700.webp', bytes: 47674, version: '232ff36a' },
  ],
  '/assets/posters/research.webp': [
    { width: 400, url: '/assets/posters/research-400.webp', bytes: 17446, version: '73b44364' },
    { width: 700, url: '/assets/posters/research-700.webp', bytes: 38796, version: '8b39d60a' },
  ],
  '/assets/posters/streamnow.webp': [
    { width: 400, url: '/assets/posters/streamnow-400.webp', bytes: 19032, version: '4fedc2f1' },
    { width: 700, url: '/assets/posters/streamnow-700.webp', bytes: 43708, version: '669ca6d8' },
  ],
  '/assets/posters/yexing.webp': [
    { width: 400, url: '/assets/posters/yexing-400.webp', bytes: 13148, version: '25cb7716' },
    { width: 700, url: '/assets/posters/yexing-700.webp', bytes: 23330, version: '5280ec7f' },
  ],
  '/assets/mag/m1.webp': [
    { width: 420, url: '/assets/mag/m1-420.webp', bytes: 36306, version: '5f1141cf' },
    { width: 760, url: '/assets/mag/m1-760.webp', bytes: 86436, version: 'e0221d74' },
  ],
  '/assets/mag/m2.webp': [
    { width: 420, url: '/assets/mag/m2-420.webp', bytes: 9282, version: 'dea1f114' },
    { width: 760, url: '/assets/mag/m2-760.webp', bytes: 29790, version: 'f20fed77' },
  ],
  '/assets/mag/m3.webp': [
    { width: 420, url: '/assets/mag/m3-420.webp', bytes: 13878, version: '1956bc49' },
    { width: 760, url: '/assets/mag/m3-760.webp', bytes: 55716, version: '788fe0d8' },
  ],
  '/assets/mag/m4.webp': [
    { width: 420, url: '/assets/mag/m4-420.webp', bytes: 21890, version: 'e9aab9a8' },
    { width: 760, url: '/assets/mag/m4-760.webp', bytes: 56362, version: '5c3e95f7' },
  ],
  '/assets/mag/m5.webp': [
    { width: 420, url: '/assets/mag/m5-420.webp', bytes: 24760, version: 'f386818c' },
    { width: 760, url: '/assets/mag/m5-760.webp', bytes: 73848, version: 'c6153111' },
  ],
  '/assets/mag/m6.webp': [
    { width: 420, url: '/assets/mag/m6-420.webp', bytes: 11510, version: '9b880c3d' },
    { width: 760, url: '/assets/mag/m6-760.webp', bytes: 36006, version: 'f33e97cd' },
  ],
  '/assets/cover/coffee.webp': [
    { width: 480, url: '/assets/cover/coffee-480.webp', bytes: 9884, version: '8df54a37' },
    { width: 640, url: '/assets/cover/coffee-640.webp', bytes: 15000, version: '971a4c8d' },
    { width: 960, url: '/assets/cover/coffee-960.webp', bytes: 27670, version: '1f074ddb' },
  ],
  '/assets/cover/drama.webp': [
    { width: 480, url: '/assets/cover/drama-480.webp', bytes: 11226, version: 'c5e2e458' },
    { width: 640, url: '/assets/cover/drama-640.webp', bytes: 15742, version: '362495d6' },
    { width: 960, url: '/assets/cover/drama-960.webp', bytes: 25030, version: '17ed5bed' },
  ],
  '/assets/cover/pv1.webp': [
    { width: 480, url: '/assets/cover/pv1-480.webp', bytes: 9736, version: '07e0a8dd' },
    { width: 640, url: '/assets/cover/pv1-640.webp', bytes: 14140, version: '7da7ebea' },
    { width: 960, url: '/assets/cover/pv1-960.webp', bytes: 23284, version: '25893e5d' },
  ],
  '/assets/cover/pv2.webp': [
    { width: 480, url: '/assets/cover/pv2-480.webp', bytes: 9742, version: 'be84e6f4' },
    { width: 640, url: '/assets/cover/pv2-640.webp', bytes: 14014, version: 'b6e991d8' },
    { width: 960, url: '/assets/cover/pv2-960.webp', bytes: 22412, version: 'ad353bf8' },
  ],
  '/assets/cover/wechat.webp': [
    { width: 480, url: '/assets/cover/wechat-480.webp', bytes: 14812, version: '27c25d07' },
    { width: 640, url: '/assets/cover/wechat-640.webp', bytes: 27566, version: 'b7c8c14e' },
    { width: 960, url: '/assets/cover/wechat-960.webp', bytes: 59956, version: '227ddc04' },
  ],
}

const WORK_ASSETS: AssetEntry[] = [
  lazyAsset('poster.butterfly', '/assets/posters/butterfly.webp', 'work.poster', 174186, 'cbba82ef'),
  lazyAsset('poster.childhood', '/assets/posters/childhood.webp', 'work.poster', 173676, '975a733b'),
  lazyAsset('poster.chocaward', '/assets/posters/chocaward.webp', 'work.poster', 129226, '14b39fe6'),
  lazyAsset('poster.chocmint', '/assets/posters/chocmint.webp', 'work.poster', 103698, '08718db6'),
  lazyAsset('poster.frangipani','/assets/posters/frangipani.webp','work.poster',58214,'f786d9ac'),
  lazyAsset('poster.grassfest', '/assets/posters/grassfest.webp', 'work.poster', 347112, '29293951'),
  lazyAsset('poster.greenapple','/assets/posters/greenapple.webp','work.poster',80844,'867cc445'),
  lazyAsset('poster.happynewyear','/assets/posters/happynewyear.webp','work.poster',144796,'9cad0f80'),
  lazyAsset('poster.research', '/assets/posters/research.webp', 'work.poster', 162886, 'c0911601'),
  lazyAsset('poster.streamnow', '/assets/posters/streamnow.webp', 'work.poster', 173162, '54b5134a'),
  lazyAsset('poster.yexing', '/assets/posters/yexing.webp', 'work.poster', 52526, 'c33b79c6'),

  lazyAsset('photo.p1', '/assets/photo/p1.webp', 'work.photo', 186058, 'b124e85d'),
  lazyAsset('photo.p2', '/assets/photo/p2.webp', 'work.photo', 313260, '0559f26c'),
  lazyAsset('photo.p3', '/assets/photo/p3.webp', 'work.photo', 394916, '6ee5f345'),
  lazyAsset('photo.p4', '/assets/photo/p4.webp', 'work.photo', 98262, 'f3848db4'),
  lazyAsset('photo.p5', '/assets/photo/p5.webp', 'work.photo', 146254, 'a15f0004'),
  lazyAsset('photo.p6', '/assets/photo/p6.webp', 'work.photo', 380112, '8437a334'),

  lazyAsset('cover.coffee', '/assets/cover/coffee.webp', 'work.cover', 93228, '05c9bfa9'),
  lazyAsset('cover.drama', '/assets/cover/drama.webp', 'work.cover', 63816, 'c2b35052'),
  lazyAsset('cover.pv1', '/assets/cover/pv1.webp', 'work.cover', 51286, 'c8a696ad'),
  lazyAsset('cover.pv2', '/assets/cover/pv2.webp', 'work.cover', 55314, '803b87d2'),
  lazyAsset('cover.wechat', '/assets/cover/wechat.webp', 'work.cover', 229136, '7840b9cd'),

  lazyAsset('mag.m1', '/assets/mag/m1.webp', 'work.magazine', 283594, 'a25bd5f2'),
  lazyAsset('mag.m2', '/assets/mag/m2.webp', 'work.magazine', 184180, 'a02c812c'),
  lazyAsset('mag.m3', '/assets/mag/m3.webp', 'work.magazine', 304300, 'dad485a0'),
  lazyAsset('mag.m4', '/assets/mag/m4.webp', 'work.magazine', 187844, '98a1ad37'),
  lazyAsset('mag.m5', '/assets/mag/m5.webp', 'work.magazine', 294262, '4937dc94'),
  lazyAsset('mag.m6', '/assets/mag/m6.webp', 'work.magazine', 170560, '5d56aee1'),
]

export const ASSET_MANIFEST: readonly AssetEntry[] = [
  ...HERO_PROPS,
  ...HERO_DECALS,
  TYPE_STAGE,
  ...WORK_ASSETS,
]

export const BLOCKING_ASSETS: readonly AssetEntry[] = ASSET_MANIFEST.filter((a) => a.blocking)
export const PRELOAD_ASSETS: readonly AssetEntry[] = ASSET_MANIFEST.filter((a) => a.preload)
export const ASSETS_BY_ID: ReadonlyMap<string, AssetEntry> = new Map(ASSET_MANIFEST.map((a) => [a.id, a]))

export function assetsInGroup(group: AssetGroup): AssetEntry[] {
  return ASSET_MANIFEST.filter((a) => a.group === group)
}

export const VARIANT_WIDTHS: Readonly<Partial<Record<AssetGroup, readonly number[]>>> =
  ASSET_MANIFEST.reduce<Partial<Record<AssetGroup, readonly number[]>>>((acc, a) => {
    if (a.variants.length > 0 && acc[a.group] === undefined) {
      acc[a.group] = a.variants.map((v) => v.width)
    }
    return acc
  }, {})

export const ASSET_FILE_COUNT = ASSET_MANIFEST.reduce(
  (n, a) => n + (a.kind === 'image' ? 1 + a.variants.length : 0),
  0,
)

const BLOCKING_BYTES = BLOCKING_ASSETS.reduce((n, a) => n + a.bytes, 0)

/* ============================================================================
 * 运行时：真实进度统计
 * ========================================================================== */

export type AssetStatus = 'pending' | 'loading' | 'decoding' | 'ready' | 'degraded' | 'failed'

export type AssetRuntime = {
  entry: AssetEntry
  status: AssetStatus
  attempts: number
  netMs: number | null
  decodeMs: number | null
  error: string | null
}

export type LoadSnapshot = {
  progress: number
  settled: boolean
  ok: boolean
  retrying: boolean
  failed: readonly AssetRuntime[]
  readyCount: number
  totalCount: number
  elapsedMs: number
  items: readonly AssetRuntime[]
}

const NET_SHARE = 0.55
const MAX_ATTEMPTS = 3
const RETRY_BACKOFF = [350, 1_000]
const HARD_DEADLINE_MS = 12_000

const runtimes: AssetRuntime[] = BLOCKING_ASSETS.map((entry) => ({
  entry,
  status: 'pending',
  attempts: 0,
  netMs: null,
  decodeMs: null,
  error: null,
}))

const warmed: HTMLImageElement[] = []
const listeners = new Set<() => void>()
let startedAt = 0
let settledAt = 0
let progressFloor = 0
let retryingCount = 0
let snapshot: LoadSnapshot = buildSnapshot()
let loadPromise: Promise<LoadSnapshot> | null = null
let aborted = false

function isSettled(status: AssetStatus) {
  return status === 'ready' || status === 'degraded' || status === 'failed'
}

function statusShare(rt: AssetRuntime): number {
  switch (rt.status) {
    case 'pending':
    case 'loading':
      return 0
    case 'decoding':
      return NET_SHARE
    default:
      return 1
  }
}

function buildSnapshot(): LoadSnapshot {
  let weighted = 0
  let readyCount = 0
  const failed: AssetRuntime[] = []
  let settled = true

  for (const rt of runtimes) {
    weighted += rt.entry.bytes * statusShare(rt)
    if (rt.status === 'ready') readyCount += 1
    if (rt.status === 'failed') failed.push(rt)
    if (!isSettled(rt.status)) settled = false
  }

  const raw = BLOCKING_BYTES > 0 ? (weighted / BLOCKING_BYTES) * 100 : 100
  progressFloor = Math.max(progressFloor, Math.min(100, raw))

  return {
    progress: settled ? 100 : Math.min(99, progressFloor),
    settled,
    ok: settled && failed.length === 0,
    retrying: retryingCount > 0,
    failed,
    readyCount,
    totalCount: runtimes.length,
    elapsedMs: startedAt === 0 ? 0 : (settledAt || performance.now()) - startedAt,
    items: runtimes,
  }
}

function emit() {
  snapshot = buildSnapshot()
  for (const fn of listeners) fn()
}

function subscribe(fn: () => void) {
  listeners.add(fn)
  return () => { listeners.delete(fn) }
}

function sleep(ms: number) {
  return new Promise<void>((r) => setTimeout(r, ms))
}

function warmImage(rt: AssetRuntime, url: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    warmed.push(img)
    img.decoding = 'async'
    const t0 = performance.now()
    let done = false

    const timer = window.setTimeout(() => {
      if (done) return
      done = true
      img.src = ''
      reject(new Error(`超时 ${rt.entry.timeoutMs}ms`))
    }, rt.entry.timeoutMs)

    const fail = (msg: string) => {
      if (done) return
      done = true
      window.clearTimeout(timer)
      reject(new Error(msg))
    }

    img.onerror = () => fail('请求失败或不是可解码的图片')
    img.onload = () => {
      if (done) return
      rt.netMs = performance.now() - t0
      rt.status = 'decoding'
      emit()
      const t1 = performance.now()
      const finish = () => {
        if (done) return
        done = true
        window.clearTimeout(timer)
        rt.decodeMs = performance.now() - t1
        resolve()
      }
      img.decode().then(finish, finish)
    }

    img.src = url
  })
}

const CRITICAL_FACES = ['400 1em Ultra', '300 1em Inter']

function warmFonts(rt: AssetRuntime): Promise<void> {
  if (typeof document === 'undefined' || !('fonts' in document)) return Promise.resolve()
  const t0 = performance.now()
  rt.status = 'decoding'
  emit()
  const load = Promise.all(CRITICAL_FACES.map((f) => document.fonts.load(f)))
    .then(() => document.fonts.ready)
    .then(() => undefined)
  return Promise.race([
    load,
    sleep(rt.entry.timeoutMs).then(() => {
      throw new Error(`字体未在 ${rt.entry.timeoutMs}ms 内就绪，使用回退字体栈`)
    }),
  ]).then(() => {
    rt.decodeMs = performance.now() - t0
  })
}

async function runOne(rt: AssetRuntime) {
  const maxAttempts = rt.entry.decode === 'font-ready' ? 1 : MAX_ATTEMPTS

  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    if (aborted) break
    rt.attempts = attempt
    rt.status = 'loading'
    rt.error = null
    emit()
    try {
      if (rt.entry.decode === 'font-ready') await warmFonts(rt)
      else await warmImage(rt, rt.entry.url)
      rt.status = 'ready'
      emit()
      return
    } catch (err) {
      rt.error = err instanceof Error ? err.message : String(err)
      if (attempt < maxAttempts && !aborted) {
        await sleep(RETRY_BACKOFF[attempt - 1] ?? 1_000)
        continue
      }
    }
  }

  if (!aborted && rt.entry.fallback && rt.entry.decode === 'img-decode') {
    try {
      await warmImage(rt, rt.entry.fallback)
      rt.status = 'degraded'
      emit()
      return
    } catch { /* fallback 也失败 */ }
  }
  if (isSettled(rt.status)) return
  rt.status = rt.entry.onFail === 'degrade' ? 'degraded' : 'failed'
  emit()
}

function forceSettle() {
  aborted = true
  let changed = false
  for (const rt of runtimes) {
    if (isSettled(rt.status)) continue
    rt.error = rt.error ?? `超出首屏加载预算 ${HARD_DEADLINE_MS}ms`
    rt.status = rt.entry.onFail === 'degrade' ? 'degraded' : 'failed'
    changed = true
  }
  if (changed) emit()
}

export function startBlockingLoad(): Promise<LoadSnapshot> {
  if (loadPromise) return loadPromise
  startedAt = performance.now()
  emit()
  const watchdog = window.setTimeout(forceSettle, HARD_DEADLINE_MS)
  loadPromise = Promise.all(runtimes.map(runOne)).then(() => {
    window.clearTimeout(watchdog)
    settledAt = performance.now()
    emit()
    return snapshot
  })
  return loadPromise
}

export function blockingAssetsReady(): Promise<LoadSnapshot> {
  return startBlockingLoad()
}

export function retryFailedAssets(): void {
  const broken = runtimes.filter((rt) => rt.status === 'failed')
  if (broken.length === 0) return
  aborted = false
  window.setTimeout(forceSettle, HARD_DEADLINE_MS)
  retryingCount += broken.length
  emit()
  for (const rt of broken) {
    void runOne(rt).finally(() => {
      retryingCount = Math.max(0, retryingCount - 1)
      emit()
    })
  }
}

export const FONT_STAGE_ID = 'type.display'

export function isDisplayFontReady(snap: LoadSnapshot): boolean {
  const rt = snap.items.find((i) => i.entry.id === FONT_STAGE_ID)
  return rt === undefined || isSettled(rt.status)
}

export function useBlockingAssets(): LoadSnapshot {
  return useSyncExternalStore(subscribe, () => snapshot, () => snapshot)
}

if (typeof window !== 'undefined') void startBlockingLoad()
