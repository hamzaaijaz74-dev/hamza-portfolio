// Infinite CSS marquee. Items are duplicated so the loop is seamless.
export default function Marquee({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const row = [...items, ...items]
  return (
    <div className="marquee" aria-hidden="true">
      <div className={`marquee-track ${reverse ? 'rev' : ''}`}>
        {row.map((t, i) => (
          <span key={i}>
            {t}
            <b>✦</b>
          </span>
        ))}
      </div>
    </div>
  )
}
