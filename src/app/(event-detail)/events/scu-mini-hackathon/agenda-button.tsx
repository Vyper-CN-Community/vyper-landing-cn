'use client'

import { createElement, type MouseEvent } from 'react'
import styles from './page.module.css'

export function AgendaButton() {
  function openAgenda(event: MouseEvent<HTMLElement & { done: () => void }>) {
    const agenda = document.getElementById('agenda')
    if (!agenda) return

    agenda.focus({ preventScroll: true })
    if (document.activeElement !== agenda) return

    if (window.location.hash !== '#agenda') {
      window.history.pushState(null, '', '#agenda')
    }

    agenda.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'instant'
        : 'smooth',
    })
    event.currentTarget.done()
  }

  return createElement(
    'sakuga-button',
    { class: styles.agendaButton, onClick: openAgenda },
    '活动流程',
  )
}
