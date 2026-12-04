import type { Metadata } from 'next'
import { ArrowLeft } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { scuBlockchainClubName, scuMiniHackathon } from '@/content/events/events'
import { EventMap, EventMapLinks } from '@/ui/components/shared/event-map'
import { VyperLogo } from '@/ui/components/shared/vyper-logo'
import { AgendaButton } from './agenda-button'
import { AgendaTimeline } from './agenda-timeline'
import { EventArtwork } from './event-artwork'
import { EventFooter } from './event-footer'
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
  { minutes: '0–10', title: '签到与破冰', description: '领取上手指引，按编程基础预分组。' },
  {
    minutes: '10–30',
    title: '开场与线上赛发布',
    description: 'Vyper 嘉宾连线，介绍赛道、赛制、奖励和赛程。',
  },
  {
    minutes: '30–100',
    title: 'Vyper 上手带练',
    description: '编写并部署一个合约，了解如何提交作品。',
  },
  { minutes: '100–120', title: '选题组队', description: '每队 2–4 人，选赛道并报名线上赛。' },
  {
    minutes: '120–140',
    title: '开发冲刺（可选）',
    description: '把合约扩展成作品雏形，线上导师答疑。',
  },
  {
    minutes: '140–160',
    title: 'Demo 展示',
    description: '每队展示 3 分钟，嘉宾点评并评选最佳 Demo。',
  },
  { minutes: '165–180', title: '收尾与启动', description: '线上赛正式启动，现场发放奖励并合影。' },
]

const onlineSchedule = [
  { when: '线下场前 14 天', title: '开放报名' },
  { when: '线下场当天', title: '线上赛启动' },
  { when: '线下场后 14 天', title: '作品提交截止' },
  { when: '线下场后 21 天', title: '公布结果' },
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
          <LogoButton name={scuBlockchainClubName}>
            <Image src={scuBlockchainLogo} alt="" className={styles.scuMark} sizes="152px" />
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
  const { title, organizer, format, sessions } = scuMiniHackathon
  const titleBreak = title.lastIndexOf(' ')

  return (
    <div className={styles.page} data-scroll-behavior="auto">
      <script src="/sakuga-vfx/button.js" async />
      <section className={styles.poster} aria-labelledby="hackathon-title">
        <div className={styles.posterScene}>
          <div className={styles.sceneCanvas}>
            <EventArtwork
              src={architecture}
              fill
              className={styles.architecture}
              sizes="max(100vw, 150svh)"
              preload
            />
            <EventLogos className={styles.logoOrbit} />
            <div className={styles.bust}>
              <EventArtwork src={bust} fill sizes="max(49vw, 74svh)" loading="eager" />
            </div>
            <span className={styles.interfaceWindows} />
            <div className={styles.laptop}>
              <EventArtwork
                src={laptop}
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
                {sessions.map(({ date, dateLabel, school }) => (
                  <time key={date} dateTime={date}>
                    {dateLabel}
                    {school}
                  </time>
                ))}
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
          <p className={styles.eventIntro}>
            线上黑客松的校园预热场。现场学习 Vyper、组队并报名线上赛。
          </p>
          <dl>
            <div>
              <dt>形式</dt>
              <dd>{format}，约 3 小时</dd>
            </div>
            <div>
              <dt>参会准备</dt>
              <dd>自带电脑，提前装好开发环境。</dd>
            </div>
            {sessions.map(({ date, dateLabel, location }) => (
              <div key={date} className={styles.venue}>
                <dt>
                  <time dateTime={date}>{dateLabel}</time>
                </dt>
                <dd>
                  {location.name}
                  <p>{location.address}</p>
                  <p>{location.venueNote}</p>
                  <EventMap
                    name={location.name}
                    coordinates={location.coordinates}
                    className={styles.venueMap}
                  />
                  <div className="mt-2">
                    <EventMapLinks
                      name={location.name}
                      address={location.address}
                      coordinates={location.coordinates}
                      amapUrl={location.amapUrl}
                    />
                  </div>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="agenda" className={styles.agenda} aria-labelledby="agenda-title" tabIndex={-1}>
          <h2 id="agenda-title">活动流程</h2>
          <p className={styles.agendaNote}>以下为拟定流程，从开场时刻计时。</p>
          <AgendaTimeline entries={agenda} />

          <div className={styles.onlineSchedule}>
            <h3>线上赛程</h3>
            <dl>
              {onlineSchedule.map(item => (
                <div key={item.when}>
                  <dt>{item.when}</dt>
                  <dd>{item.title}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </div>

      <EventFooter />
    </div>
  )
}
