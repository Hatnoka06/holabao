import type { ReactNode } from 'react'
import Mascot, { type MascotMood, type MascotName } from './Mascot'

export function Page({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-4">
      <h1 className="text-3xl font-extrabold">{title}</h1>
      {children}
    </div>
  )
}

export function Card({ children }: { children: ReactNode }) {
  return <section className="rounded-3xl bg-card p-5 shadow-sm">{children}</section>
}

export function Empty({ mascot, mood, text }: { mascot: MascotName; mood: MascotMood; text: string }) {
  return (
    <Card>
      <div className="flex flex-col items-center gap-3 text-center">
        <Mascot name={mascot} mood={mood} />
        <p>{text}</p>
      </div>
    </Card>
  )
}
