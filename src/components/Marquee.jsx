import { skillGroups } from '../data/content'

// Bandeau de technos qui défile en continu (pause au survol).
export default function Marquee() {
  const items = skillGroups.flatMap((g) => g.items).slice(0, 16)
  const row = [...items, ...items]
  return (
    <div aria-hidden="true" className="relative py-6 overflow-hidden bg-paper border-y border-line">
      <div data-marquee className="flex w-max">
        {row.map((t, i) => (
          <span
            key={i}
            className={`flex items-center gap-6 pr-6 font-display font-bold text-3xl sm:text-[44px] leading-none whitespace-nowrap ${
              i % 2 ? 'text-outline' : 'text-ink'
            }`}
          >
            {t}
            <span className="inline-block w-2.5 h-2.5 rotate-45 bg-accent" />
          </span>
        ))}
      </div>
    </div>
  )
}
