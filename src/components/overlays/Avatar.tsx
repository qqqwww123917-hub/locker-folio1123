import { type CSSProperties } from 'react'

export default function Avatar({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}assets/my_avatar.webp`} // 👈 注意这里的文件名要和你的图片一模一样
      className={className}
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        borderRadius: '8px', // 加个圆角好看点，如果不想要可以删掉这行
        ...style
      }}
      alt="Avatar"
    />
  )
}
