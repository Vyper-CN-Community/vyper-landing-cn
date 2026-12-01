'use client'

/**
 * Adapted from Bencho Tilt Card, https://bencho.dev/blocks/tilt
 *
 * MIT License
 * Copyright (c) 2026 Lorenzo Cabra
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */

import {
  type CSSProperties,
  type PointerEvent,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from 'react'
import styles from './page.module.css'

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))
const mix = (from: number, to: number, amount: number) => from + (to - from) * amount
const springTune = 50
const stiffness = 0.08 + (springTune / 100) * 0.16
const damping = 0.62 + (springTune / 100) * 0.2
const tilt = 5
const sink = 8
const shade = 0.3
const restingPointer = { x: 0, y: 0, active: false }

function useSpring(target: number) {
  const [value, setValue] = useState(target)
  const current = useRef(target)
  const velocity = useRef(0)

  useEffect(() => {
    if (current.current === target && velocity.current === 0) return

    let previousTime = 0
    let frame = requestAnimationFrame(tick)

    function tick(time: number) {
      const step = previousTime ? clamp((time - previousTime) / 16.67, 0, 2.5) : 1
      previousTime = time
      velocity.current += (target - current.current) * stiffness * step
      velocity.current *= damping ** step
      current.current += velocity.current * step

      if (Math.abs(target - current.current) < 0.02 && Math.abs(velocity.current) < 0.02) {
        current.current = target
        velocity.current = 0
        setValue(target)
        return
      }

      setValue(current.current)
      frame = requestAnimationFrame(tick)
    }

    return () => cancelAnimationFrame(frame)
  }, [target])

  return value
}

export function TiltCard({ children }: { children: ReactNode }) {
  const [pointer, setPointer] = useState(restingPointer)
  const x = useSpring(pointer.x)
  const y = useSpring(pointer.y)
  const lit = clamp(useSpring(pointer.active ? 1 : 0), 0, 1)
  const lightX = ((x + 1) / 2) * 100
  const lightY = ((y + 1) / 2) * 100

  function track(event: PointerEvent<HTMLDivElement>) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const rect = event.currentTarget.getBoundingClientRect()
    setPointer({
      x: clamp(((event.clientX - rect.left) / rect.width) * 2 - 1, -1, 1),
      y: clamp(((event.clientY - rect.top) / rect.height) * 2 - 1, -1, 1),
      active: true,
    })
  }

  function clearPointer(event: PointerEvent<HTMLDivElement>) {
    if (
      !(event.relatedTarget instanceof Node) ||
      !event.currentTarget.contains(event.relatedTarget)
    ) {
      setPointer(restingPointer)
    }
  }

  return (
    <div
      className={styles.logoTilt}
      onPointerMove={track}
      onPointerDown={track}
      onPointerOut={clearPointer}
      onPointerCancel={() => setPointer(restingPointer)}
    >
      <div
        className={styles.logoTiltCard}
        style={
          {
            '--tilt-transform': `translateZ(${-sink * lit}px) rotateX(${-y * tilt}deg) rotateY(${x * tilt}deg)`,
            '--tilt-shadow': `0 ${mix(8, 4, lit)}px ${mix(18, 9, lit)}px -4px rgb(15 9 24 / ${mix(0.34, 0.22, lit)})`,
          } as CSSProperties
        }
      >
        {children}
        <span
          className={styles.logoTiltSheen}
          aria-hidden="true"
          style={{
            backgroundImage: `radial-gradient(42% 34% at ${lightX}% ${lightY}%, rgb(9 14 28 / ${shade * 0.55 * lit}), transparent), radial-gradient(52% 42% at ${100 - lightX}% ${100 - lightY}%, rgb(255 255 255 / ${shade * 0.34 * lit}), transparent)`,
          }}
        />
      </div>
    </div>
  )
}
