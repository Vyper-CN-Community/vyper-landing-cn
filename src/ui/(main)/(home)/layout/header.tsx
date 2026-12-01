import type { ComponentProps, FC } from 'react'
import Link from 'next/link'
import { MaxWidthWrapper } from '@/ui/components/shared/max-width-wrapper'
import { VyperLogo } from '@/ui/components/shared/vyper-logo'
import { SwitchTheme } from '@/ui/shadcn/switch-theme'
import { routes } from './constant'
import { MobileMenu } from './mobile-menu'

export const Header: FC<ComponentProps<'header'>> = () => {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <MaxWidthWrapper className="flex h-14 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <VyperLogo className="size-5" />
          <h2 className="mt-1 -ml-1.5 font-mono text-2xl font-bold tracking-tight text-[#9f4cf2]">
            yper
          </h2>
        </Link>

        <nav className="flex items-center gap-1">
          <div className="hidden items-center gap-1 md:flex">
            {routes.map(({ name, href, external, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                target={external ? '_blank' : '_self'}
                className="rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <span className="relative inline-block">
                  {name}
                  {Icon && (
                    <Icon
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-0.5 left-full ml-0.5 size-3 text-orange-500"
                    />
                  )}
                </span>
              </Link>
            ))}
            <div className="mx-1 h-4 w-px bg-border" />
          </div>
          <SwitchTheme />
          <MobileMenu />
        </nav>
      </MaxWidthWrapper>
    </header>
  )
}
