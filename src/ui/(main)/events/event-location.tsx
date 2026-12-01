'use client'

import { ArrowUpRight, MapPin } from 'lucide-react'
import { Popover } from 'radix-ui'
import { type PointerEvent, useEffect, useRef, useState } from 'react'

export function EventLocation({
  name,
  address,
  poiId,
  venueNote,
}: {
  name: string
  address: string
  poiId: string
  venueNote?: string
}) {
  const [openMode, setOpenMode] = useState<'hover' | 'focus' | 'click' | null>(null)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const trigger = useRef<HTMLButtonElement>(null)
  const content = useRef<HTMLDivElement>(null)
  const mapQuery = new URLSearchParams({ id: poiId, platform: 'pc', src: 'vyper-landing-cn' })

  useEffect(() => () => clearTimeout(closeTimer.current), [])

  function closeAfterHover(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== 'mouse' || openMode !== 'hover') return

    clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => {
      setOpenMode(mode => (mode === 'hover' ? null : mode))
    }, 180)
  }

  return (
    <Popover.Root open={openMode !== null} onOpenChange={() => setOpenMode(null)}>
      <Popover.Trigger
        ref={trigger}
        className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm underline decoration-dotted underline-offset-4 transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        onPointerEnter={event => {
          if (event.pointerType !== 'mouse') return

          clearTimeout(closeTimer.current)
          setOpenMode(mode => mode ?? 'hover')
        }}
        onPointerLeave={closeAfterHover}
        onFocus={event => {
          if (event.currentTarget.matches(':focus-visible')) {
            setOpenMode(mode => (mode === 'click' ? mode : 'focus'))
          }
        }}
        onClick={event => {
          event.preventDefault()
          clearTimeout(closeTimer.current)
          setOpenMode(mode => (mode === 'click' ? null : 'click'))
        }}
      >
        <MapPin aria-hidden="true" className="size-4 shrink-0" />
        {name}
      </Popover.Trigger>

      <Popover.Content
        ref={content}
        align="start"
        sideOffset={6}
        collisionPadding={12}
        className="z-10 flex max-h-(--radix-popover-content-available-height) w-96 max-w-(--radix-popover-content-available-width) flex-col gap-3 overflow-y-auto rounded-xl border border-border bg-popover p-4 text-popover-foreground shadow-lg"
        onOpenAutoFocus={event => event.preventDefault()}
        onCloseAutoFocus={event => event.preventDefault()}
        onEscapeKeyDown={() => {
          if (content.current?.contains(document.activeElement)) trigger.current?.focus()
        }}
        onPointerEnter={() => clearTimeout(closeTimer.current)}
        onPointerLeave={closeAfterHover}
        onFocusCapture={() => setOpenMode(mode => (mode === 'hover' ? 'focus' : mode))}
      >
        <div className="flex flex-col gap-1">
          <Popover.Title className="font-semibold">{name}</Popover.Title>
          <Popover.Description className="text-sm text-muted-foreground">
            {address}
          </Popover.Description>
          {venueNote && <p className="text-sm text-muted-foreground">{venueNote}</p>}
        </div>
        <iframe
          title={`${name}地图`}
          src={`https://www.amap.com/ssr/embed/place?${mapQuery}`}
          className="block h-60 w-full shrink-0 rounded-lg border border-border"
          referrerPolicy="strict-origin-when-cross-origin"
        />
        <a
          href={`https://ditu.amap.com/place/${encodeURIComponent(poiId)}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex w-fit items-center gap-1 rounded-sm text-sm underline underline-offset-4 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          在高德地图中打开
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </a>
      </Popover.Content>
    </Popover.Root>
  )
}
