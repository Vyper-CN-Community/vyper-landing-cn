import type { CSSProperties } from 'react'
import { Globe } from 'lucide-react'
import { siDiscord, siQq, siWechat, siX, siXiaohongshu } from 'simple-icons'
import { communityLinks } from '@/content/community-links'
import vyperWechatQr from '@/ui/components/shared/vyper-wechat-qr.jpg'
import { EventArtwork } from './event-artwork'
import { FooterWechatQr } from './footer-wechat-qr'
import footerArtwork from './hackathon-footer-ascii.webp'
import mobileFooterArtwork from './hackathon-footer-ascii-mobile.webp'
import styles from './page.module.css'
import scuWechatQr from './scu-wechat-qr.jpg'

const socialGroups = [
  {
    name: 'Vyper',
    wechatQr: vyperWechatQr,
    links: [
      {
        label: '小红书',
        href: communityLinks.xiaohongshu,
        icon: <BrandIcon icon={siXiaohongshu} className={styles.eventSocialIconLarge} />,
      },
      { label: 'X', href: 'https://x.com/vyperlang', icon: <BrandIcon icon={siX} /> },
      { label: 'Discord', href: communityLinks.discord, icon: <BrandIcon icon={siDiscord} /> },
    ],
  },
  {
    name: '川大链协',
    wechatQr: scuWechatQr,
    links: [
      {
        label: '官网',
        href: 'https://scu-blockchain-website.scu-blockchain.workers.dev',
        icon: (
          <Globe
            aria-hidden="true"
            className={styles.eventSocialIconLarge}
            style={{ '--event-social-hover': '#00d0e0' } as CSSProperties}
          />
        ),
      },
      {
        label: 'QQ 群 517041496',
        href: 'mqqapi://card/show_pslcard?src_type=internal&version=1&uin=517041496&card_type=group&source=qrcode',
        icon: <BrandIcon icon={siQq} />,
      },
    ],
  },
  {
    name: '成信大链协',
    links: [
      {
        label: '官网',
        href: 'https://www.cuitbca.online/',
        icon: (
          <Globe
            aria-hidden="true"
            className={styles.eventSocialIconLarge}
            style={
              {
                '--event-social-hover': 'color-mix(in srgb, #181880 58%, white)',
              } as CSSProperties
            }
          />
        ),
      },
      { label: 'X', href: 'https://x.com/cuitbca2020', icon: <BrandIcon icon={siX} /> },
    ],
  },
  {
    name: '0xWE',
    links: [{ label: 'X', href: 'https://x.com/0xwe2026?s=11', icon: <BrandIcon icon={siX} /> }],
  },
]

function BrandIcon({
  icon,
  className,
}: {
  icon: { slug: string; hex: string; path: string }
  className?: string
}) {
  const hoverColor = icon.slug === 'x' ? '#fff' : `#${icon.hex}`

  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      style={{ '--event-social-hover': hoverColor } as CSSProperties}
    >
      <path d={icon.path} />
    </svg>
  )
}

export function EventFooter() {
  return (
    <footer className={styles.eventFooter}>
      <picture>
        <source media="(max-width: 42rem)" srcSet={mobileFooterArtwork.src} />
        <EventArtwork src={footerArtwork} fill unoptimized className={styles.eventFooterArtwork} />
      </picture>
      <div className={styles.eventFooterInner}>
        <nav aria-label="社交媒体与联系方式" className={styles.eventSocialGroups}>
          {socialGroups.map(group => (
            <div key={group.name}>
              <h2 className={styles.eventSocialTitle}>{group.name}</h2>
              <ul className={styles.eventSocialLinks}>
                {group.wechatQr && (
                  <FooterWechatQr name={group.name} qr={group.wechatQr}>
                    <BrandIcon icon={siWechat} />
                  </FooterWechatQr>
                )}
                {group.links.map(link => (
                  <li key={link.label}>
                    <a
                      className={styles.eventSocialLink}
                      href={link.href}
                      aria-label={`${group.name} ${link.label}`}
                      title={link.label}
                      target={link.href.startsWith('https:') ? '_blank' : undefined}
                      rel="noopener noreferrer"
                    >
                      {link.icon}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
    </footer>
  )
}
