'use client'

import {
  createElement,
  type FocusEvent,
  type MouseEvent,
  type ReactNode,
  useRef,
  useState,
} from 'react'
import { createPortal } from 'react-dom'
import styles from './page.module.css'
import { TiltCard } from './tilt-card'

declare global {
  interface Window {
    SakugaFX?: {
      calm: boolean
      at: (element: HTMLElement) => { x: number; y: number; w: number }
      burst: (x: number, y: number, options: { r: number; life: number }) => void
      shards: (x: number, y: number, options: { n: number; speed: number; life: number }) => void
      puff: (x: number, y: number, options: { size: number; vx: number; life: number }) => void
    }
  }
}

export function LogoButton({ name, children }: { name: string; children: ReactNode }) {
  const [impact, setImpact] = useState<{ id: number; left: number; top: number } | null>(null)
  const [keyboardFocus, setKeyboardFocus] = useState(false)
  const nextImpact = useRef(0)

  function handleFocus(event: FocusEvent<HTMLElement>) {
    const button = event.currentTarget.shadowRoot?.activeElement
    setKeyboardFocus(button?.matches(':focus-visible') === true)
  }

  function showImpact(event: MouseEvent<HTMLElement>) {
    const host = event.currentTarget
    const rect = host.getBoundingClientRect()
    const gutter = Math.min(window.innerWidth / 2, Math.max(76, name.length * 16 + 10))
    setImpact({
      id: ++nextImpact.current,
      left: Math.max(gutter, Math.min(window.innerWidth - gutter, rect.left + rect.width / 2)),
      top: Math.max(72, rect.top - 8),
    })

    const fx = window.SakugaFX
    if (!fx || fx.calm) return

    const { x, y, w } = fx.at(host)
    fx.burst(x, y, { r: 48, life: 0.34 })
    fx.shards(x, y, { n: 7, speed: 160, life: 0.65 })
    fx.puff(x - w / 2, y, { size: 9, vx: -30, life: 0.55 })
    fx.puff(x + w / 2, y, { size: 9, vx: 30, life: 0.55 })
  }

  return (
    <>
      <TiltCard>
        {createElement(
          'sakuga-button',
          {
            class: styles.logoButton,
            variant: 'secondary',
            'data-keyboard-focus': keyboardFocus ? 'true' : undefined,
            onFocus: handleFocus,
            onBlur: () => setKeyboardFocus(false),
            onClick: showImpact,
          },
          children,
          <span className="sr-only">{name}</span>,
        )}
      </TiltCard>
      {impact &&
        createPortal(
          <span
            key={impact.id}
            aria-hidden="true"
            className={styles.logoImpact}
            style={{ left: impact.left, top: impact.top }}
            onAnimationEnd={() => setImpact(current => (current === impact ? null : current))}
          >
            {name}
          </span>,
          document.body,
        )}
    </>
  )
}
