'use client'

import { inView } from 'motion'
import { useEffect, useRef } from 'react'
import styles from './page.module.css'

export function AgendaTimeline({
  entries,
}: {
  entries: { minutes: string; title: string; description: string }[]
}) {
  const list = useRef<HTMLOListElement>(null)

  useEffect(() => {
    const timeline = list.current
    if (!timeline || window.location.hash === '#agenda') return

    const { top, bottom } = timeline.getBoundingClientRect()
    if (top < window.innerHeight && bottom > 0) return

    return inView(timeline, () => {
      timeline.dataset.entered = ''
    })
  }, [])

  return (
    <ol ref={list} className={styles.agendaList}>
      {entries.map((item, index) => (
        <li key={item.minutes}>
          <div className={styles.agendaEntry} style={{ animationDelay: `${index * 45}ms` }}>
            <span className={styles.agendaTime}>{item.minutes} 分钟</span>
            <div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </div>
        </li>
      ))}
    </ol>
  )
}
