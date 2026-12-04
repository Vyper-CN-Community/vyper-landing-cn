import { ArrowUpRight } from 'lucide-react'

export function EventMap({
  name,
  coordinates: { latitude, longitude },
  className,
}: {
  name: string
  coordinates: { latitude: number; longitude: number }
  className: string
}) {
  const latitudePadding = 0.003
  const longitudePadding = 0.005
  const bounds = [
    longitude - longitudePadding,
    latitude - latitudePadding,
    longitude + longitudePadding,
    latitude + latitudePadding,
  ]
  const mapQuery = new URLSearchParams({
    bbox: bounds.map(value => value.toFixed(5)).join(','),
    layer: 'mapnik',
    marker: `${latitude},${longitude}`,
  })

  return (
    <iframe
      title={`${name}位置地图`}
      src={`https://www.openstreetmap.org/export/embed.html?${mapQuery}`}
      className={className}
      loading="lazy"
      referrerPolicy="strict-origin-when-cross-origin"
    />
  )
}

export function EventMapLinks({
  name,
  address,
  coordinates: { latitude, longitude },
  amapUrl,
}: {
  name: string
  address: string
  coordinates: { latitude: number; longitude: number }
  amapUrl: string
}) {
  const baiduQuery = new URLSearchParams({
    location: `${latitude},${longitude}`,
    title: name,
    content: address,
    coord_type: 'wgs84',
    output: 'html',
    src: 'webapp.vyper.landing-cn',
  })
  const links = [
    { label: '在高德地图中打开', href: amapUrl },
    { label: '在百度地图中打开', href: `https://api.map.baidu.com/marker?${baiduQuery}` },
  ]

  return (
    <div className="flex items-center gap-2.5">
      {links.map(({ label, href }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label={`${label}${name}`}
          className="inline-flex shrink-0 items-center gap-1 rounded-sm text-xs font-medium whitespace-nowrap underline underline-offset-4 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          {label}
          <ArrowUpRight aria-hidden="true" className="size-3" />
        </a>
      ))}
    </div>
  )
}
