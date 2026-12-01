import { Flame, type LucideIcon } from 'lucide-react'

export const routes: {
  name: string
  href: string
  pattern: RegExp
  external: boolean
  icon?: LucideIcon
}[] = [
  {
    name: '活动',
    href: '/events',
    pattern: /^\/events($|\/)/,
    external: false,
    icon: Flame,
  },
  {
    name: '文档',
    href: '/docs',
    pattern: /^\/docs($|\/)/,
    external: false,
  },
  {
    name: '博客',
    href: 'https://blog.vyperlang.org/',
    pattern: /^\/blog($|\/)/,
    external: true,
  },
  {
    name: '贡献',
    href: 'https://github.com/vyperlang/vyper/issues',
    pattern: /^\/contribute($|\/)/,
    external: true,
  },
]
