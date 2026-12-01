import type { Metadata } from 'next'
import { Clock } from 'lucide-react'
import Link from 'next/link'
import { events } from '@/content/events/events'
import { EventLocation } from '@/ui/(main)/events/event-location'
import { MaxWidthWrapper } from '@/ui/components/shared/max-width-wrapper'

export const metadata: Metadata = {
  title: '活动',
  description: '查看 Vyper 中文社区的活动公告。',
  alternates: { canonical: '/events' },
}

export default function EventsPage() {
  return (
    <MaxWidthWrapper className="flex max-w-3xl flex-col gap-8 py-12 md:gap-12 md:py-20">
      <h1 className="text-4xl font-bold tracking-tight md:text-5xl">社区活动</h1>

      <ol className="ms-1.5 flex list-decimal flex-col gap-8 border-s border-border marker:text-transparent">
        {events.map(event => (
          <li key={event.id} className="relative ps-5 sm:ps-7">
            <span
              aria-hidden="true"
              className="absolute top-1.5 -left-px size-2.5 -translate-x-1/2 rounded-full bg-primary ring-4 ring-background"
            />
            <p className="text-sm font-medium text-muted-foreground">{event.dateLabel}</p>

            <article className="relative mt-3 flex flex-col gap-4 rounded-xl border border-border bg-card p-5 text-card-foreground transition-colors hover:border-ring sm:p-6">
              <div className="flex flex-col gap-1">
                <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
                  <Link
                    href={event.href}
                    className="after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-ring"
                  >
                    {event.title}
                  </Link>
                </h2>
                <p className="text-sm text-muted-foreground">{event.organizer}</p>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">{event.description}</p>
              <div className="flex flex-wrap gap-x-5 gap-y-2 border-t border-border pt-4 text-sm text-muted-foreground">
                <div className="relative z-10 inline-flex">
                  <EventLocation {...event.location} />
                </div>
                <span className="inline-flex items-center gap-1.5">
                  <Clock aria-hidden="true" className="size-4 shrink-0" />
                  {event.format}
                </span>
              </div>
            </article>
          </li>
        ))}
      </ol>
    </MaxWidthWrapper>
  )
}
