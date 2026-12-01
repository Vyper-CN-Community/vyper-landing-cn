export function EventMap({
  name,
  poiId,
  className,
}: {
  name: string
  poiId: string
  className: string
}) {
  const mapQuery = new URLSearchParams({ id: poiId, platform: 'pc', src: 'vyper-landing-cn' })

  return (
    <iframe
      title={`${name}地图`}
      src={`https://www.amap.com/ssr/embed/place?${mapQuery}`}
      className={className}
      loading="lazy"
      referrerPolicy="strict-origin-when-cross-origin"
    />
  )
}
