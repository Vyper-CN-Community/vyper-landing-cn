import type { ReactNode } from 'react'

export default function EventDetailLayout({ children }: { children: ReactNode }) {
  return <main className="min-h-screen bg-background text-foreground">{children}</main>
}
