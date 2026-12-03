'use client'

import Image, { type ImageProps } from 'next/image'
import { cn } from '@/lib/utils/shadcn'
import styles from './page.module.css'

export function EventArtwork({ className, ...props }: Omit<ImageProps, 'alt' | 'onLoad'>) {
  return (
    <Image
      {...props}
      alt=""
      className={cn(styles.artwork, className)}
      onLoad={({ currentTarget }) => {
        currentTarget.dataset.loaded = ''
      }}
    />
  )
}
