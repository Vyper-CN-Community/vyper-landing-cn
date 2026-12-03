'use client'

import Image, { type StaticImageData } from 'next/image'
import { Popover } from 'radix-ui'
import { type ReactNode, useRef, useState } from 'react'
import styles from './page.module.css'

export function FooterWechatQr({
  name,
  qr,
  children,
}: {
  name: string
  qr: StaticImageData
  children: ReactNode
}) {
  const [openMode, setOpenMode] = useState<'hover' | 'press' | null>(null)
  const isMousePress = useRef(false)

  return (
    <Popover.Root
      open={openMode !== null}
      onOpenChange={open => setOpenMode(open ? 'press' : null)}
    >
      <li
        onPointerEnter={event => {
          if (event.pointerType === 'mouse') setOpenMode(mode => mode ?? 'hover')
        }}
        onPointerLeave={event => {
          if (event.pointerType === 'mouse') setOpenMode(mode => (mode === 'hover' ? null : mode))
        }}
      >
        <Popover.Trigger
          aria-label={`${name} 微信公众号`}
          title="微信公众号"
          className={styles.eventSocialLink}
          onPointerDown={event => {
            isMousePress.current = event.pointerType === 'mouse'
          }}
          onClick={event => {
            if (event.detail > 0 && isMousePress.current) event.preventDefault()
          }}
        >
          {children}
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Content
            aria-label={`${name} 微信公众号`}
            className={styles.eventFooterQrPopup}
            side="top"
            collisionPadding={12}
            onOpenAutoFocus={event => event.preventDefault()}
            onCloseAutoFocus={event => event.preventDefault()}
          >
            <Image
              src={qr}
              alt={`${name} 微信公众号二维码`}
              className={styles.eventFooterQr}
              sizes="240px"
              loading="eager"
            />
          </Popover.Content>
        </Popover.Portal>
      </li>
    </Popover.Root>
  )
}
