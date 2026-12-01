import Image from 'next/image'
import { communityLinks } from '@/content/community-links'
import vyperWechatQr from '@/ui/components/shared/vyper-wechat-qr.jpg'
import { CopyWechatAccount } from './copy-wechat-account'
import footerArtwork from './hackathon-footer.webp'
import styles from './page.module.css'

const socialGroups = [
  {
    name: 'Vyper',
    wechatQr: vyperWechatQr,
    links: [
      { label: '小红书', href: communityLinks.xiaohongshu },
      { label: 'X', href: 'https://x.com/vyperlang' },
      { label: 'Discord', href: communityLinks.discord },
    ],
  },
  {
    name: '川大链协',
    wechatAccount: '0x SCU区块chain',
    links: [
      {
        label: 'QQ 群 517041496',
        href: 'mqqapi://card/show_pslcard?src_type=internal&version=1&uin=517041496&card_type=group&source=qrcode',
      },
    ],
  },
  {
    name: '成信大链协',
    links: [
      { label: '官网', href: 'https://www.cuitbca.online/' },
      { label: 'X', href: 'https://x.com/cuitbca2020' },
    ],
  },
]

export function EventFooter() {
  return (
    <footer className={styles.eventFooter}>
      <Image src={footerArtwork} alt="" fill sizes="100vw" className={styles.eventFooterArtwork} />
      <div className={styles.eventFooterInner}>
        <nav aria-label="社交媒体与联系方式" className={styles.eventSocialGroups}>
          {socialGroups.map(group => (
            <div key={group.name} className={styles.eventSocialGroup}>
              <h2>{group.name}</h2>
              <ul className={styles.eventSocialLinks}>
                {group.wechatQr && (
                  <li>
                    <details className={styles.eventFooterWechat}>
                      <summary className={styles.eventSocialLink}>微信公众号</summary>
                      <Image
                        src={group.wechatQr}
                        alt={`${group.name} 中文社区微信公众号二维码`}
                        className={styles.eventFooterQr}
                        sizes="160px"
                      />
                    </details>
                  </li>
                )}
                {group.wechatAccount && (
                  <li>
                    <CopyWechatAccount account={group.wechatAccount} />
                  </li>
                )}
                {group.links.map(link => (
                  <li key={link.label}>
                    <a
                      className={styles.eventSocialLink}
                      href={link.href}
                      target={link.href.startsWith('https:') ? '_blank' : undefined}
                      rel="noopener noreferrer"
                    >
                      {link.label}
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
