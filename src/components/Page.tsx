import type { ReactNode } from 'react'

/** `task`: màn làm bài, thẻ từ: khổ 640px ở màn rộng để một câu hỏi chiếm đúng tầm mắt */
export function Page({ title, aside, wide, task, children }: { title: string; aside?: ReactNode; wide?: boolean; task?: boolean; children: ReactNode }) {
  return (
    <div className={`mx-auto flex w-full flex-col gap-4 ${wide ? 'max-w-5xl' : task ? 'max-w-2xl lg:max-w-[640px]' : 'max-w-2xl'}`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-semibold lg:text-4xl">{title}</h1>
        {aside}
      </div>
      {children}
    </div>
  )
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <section className={`rise rounded-card border border-line bg-card p-5 shadow-card ${className}`}>{children}</section>
}

export function Empty({ art, text }: { art: ReactNode; text: string }) {
  return (
    <Card>
      <div className="flex flex-col items-center gap-3 text-center">
        {art}
        <p>{text}</p>
      </div>
    </Card>
  )
}
