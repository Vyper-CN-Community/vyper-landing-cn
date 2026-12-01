import type { Metadata } from 'next'
import { ArrowDown, ArrowLeft, ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { scuMiniHackathon } from '@/content/events/events'
import architecture from './hackathon-architecture.webp'
import bust from './hackathon-bust.webp'
import laptop from './hackathon-laptop.webp'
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

export default function ScuMiniHackathonPage() {
  const { title, organizer, dateLabel, format, location } = scuMiniHackathon
  const titleBreak = title.lastIndexOf(' ')

  return (
    <div className={styles.page}>
      <section className={styles.poster} aria-labelledby="hackathon-title">
        <div className={styles.posterScene} aria-hidden="true">
          <div className={styles.sceneCanvas}>
            <Image
              src={architecture}
              alt=""
              fill
              className={styles.architecture}
              sizes="max(100vw, 150svh)"
              preload
            />
            <Image
              src={bust}
              alt=""
              className={styles.bust}
              sizes="max(49vw, 74svh)"
              loading="eager"
            />
            <span className={styles.interfaceWindows} />
            <Image
              src={laptop}
              alt=""
              className={styles.laptop}
              sizes="(max-width: 42rem) 53svh, max(44vw, 66svh)"
              loading="eager"
            />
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
              <a className={styles.agendaLink} href="#agenda">
                活动流程
                <ArrowDown aria-hidden="true" size={16} />
              </a>
            </div>
          </div>
        </div>
      </section>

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
