import type { Metadata } from 'next'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { scuMiniHackathon } from '@/content/events/events'
import { VyperLogo } from '@/ui/components/shared/vyper-logo'
import { AgendaButton } from './agenda-button'
import architecture from './hackathon-architecture.webp'
import bust from './hackathon-bust.webp'
import laptop from './hackathon-laptop.webp'
import { LogoButton } from './logo-button'
import oxweLogo from './logos/0xwe.webp'
import cuitbcaLogo from './logos/cuitbca.webp'
import scuBlockchainLogo from './logos/scu-blockchain.webp'
import styles from './page.module.css'

export const metadata: Metadata = {
  title: scuMiniHackathon.title,
  description: scuMiniHackathon.description,
  alternates: { canonical: scuMiniHackathon.href },
}

const agenda = [
  { title: '签到', description: '领取活动指引' },
  { title: '线上赛介绍', description: '赛道、赛制和赛程' },
  { title: '合约实操', description: '编写并部署 Vyper 合约' },
  { title: '选题与组队', description: '2 ~ 4 人一队，现场报名' },
  { title: 'Demo 展示', description: '各组展示，嘉宾点评' },
]

function EventLogos({ className }: { className: string }) {
  return (
    <ul className={className} aria-label="活动标识">
      <li>
        <div className={styles.logoBadge}>
          <LogoButton name="Vyper">
            <span className={styles.vyperWordmark} aria-hidden="true">
              <VyperLogo className={styles.vyperMark} />
              <span>yper</span>
            </span>
          </LogoButton>
        </div>
      </li>
      <li>
        <div className={styles.logoBadge}>
          <LogoButton name="四川大学区块链协会">
            <Image src={scuBlockchainLogo} alt="" className={styles.scuMark} sizes="144px" />
          </LogoButton>
        </div>
      </li>
      <li>
        <div className={styles.logoBadge}>
          <LogoButton name="成都信息工程大学区块链协会">
            <Image src={cuitbcaLogo} alt="" className={styles.cuitMark} sizes="64px" />
          </LogoButton>
        </div>
      </li>
      <li>
        <div className={styles.logoBadge}>
          <LogoButton name="0xWE">
            <Image src={oxweLogo} alt="" className={styles.oxweMark} sizes="184px" />
          </LogoButton>
        </div>
      </li>
    </ul>
  )
}

export default function ScuMiniHackathonPage() {
  const { title, organizer, dateLabel, format, location } = scuMiniHackathon
  const titleBreak = title.lastIndexOf(' ')

  return (
    <div className={styles.page}>
      <script src="/sakuga-vfx/button.js" async />
      <section className={styles.poster} aria-labelledby="hackathon-title">
        <div className={styles.posterScene}>
          <div className={styles.sceneCanvas}>
            <Image
              src={architecture}
              alt=""
              fill
              className={styles.architecture}
              sizes="max(100vw, 150svh)"
              preload
            />
            <EventLogos className={styles.logoOrbit} />
            <div className={styles.bust}>
              <Image src={bust} alt="" fill sizes="max(49vw, 74svh)" loading="eager" />
            </div>
            <span className={styles.interfaceWindows} />
            <div className={styles.laptop}>
              <Image
                src={laptop}
                alt=""
                fill
                sizes="(max-width: 42rem) 53svh, max(44vw, 66svh)"
                loading="eager"
              />
            </div>
          </div>
        </div>
        <div className={styles.posterFrame}>
          <header className={styles.masthead}>
            <Link href="/events" className={styles.backLink}>
              <ArrowLeft aria-hidden="true" size={16} />
              返回活动
            </Link>
            <p>{organizer}</p>
          </header>

          <div className={styles.posterCopy}>
            <h1 id="hackathon-title" className={styles.posterTitle}>
              <span>{title.slice(0, titleBreak)}</span> <span>{title.slice(titleBreak + 1)}</span>
            </h1>
            <div className={styles.posterFooter}>
              <p className={styles.posterInfo}>
                <span>{location.name}</span>
                <span>{dateLabel}</span>
              </p>
              <AgendaButton />
            </div>
          </div>
        </div>
      </section>

      <div className={styles.logoStrip}>
        <EventLogos className={styles.logoList} />
      </div>

      <div className={styles.details}>
        <section className={styles.facts}>
          <h2>活动信息</h2>
          <dl>
            <div>
              <dt>形式</dt>
              <dd>{format}，约 3 小时</dd>
            </div>
            <div>
              <dt>地点</dt>
              <dd>
                {location.name}
                <p>{location.address}</p>
                <p>{location.venueNote}</p>
                <a
                  href={`https://ditu.amap.com/place/${encodeURIComponent(location.poiId)}`}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.mapLink}
                >
                  在高德地图中打开
                  <ArrowUpRight aria-hidden="true" size={16} />
                </a>
              </dd>
            </div>
          </dl>
        </section>

        <section id="agenda" className={styles.agenda} aria-labelledby="agenda-title" tabIndex={-1}>
          <h2 id="agenda-title">拟定流程</h2>
          <ol className={styles.agendaList}>
            {agenda.map(item => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  )
}
