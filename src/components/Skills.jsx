import { skillGroups } from '../data/content'
import { Reveal, SectionHeading } from './ui'

export default function Skills() {
  return (
    <section id="stack" data-sheet className="relative bg-paper">
      <div className="py-20 container-page sm:py-24">
      <SectionHeading eyebrow="// stack" title="Stack technique" className="mb-10" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g, i) => (
          <Reveal key={g.label} delay={(i % 3) * 0.06}>
          <div data-tilt className="h-full p-6 bg-white border rounded-[20px] border-line">
            <h3 className="mb-3 text-[17px] font-semibold">{g.label}</h3>
            <ul className="flex flex-wrap gap-2">
              {g.items.map((it) => (
                <li key={it} className="px-3 py-1.5 text-sm rounded-full bg-accent-pale text-ink">
                  {it}
                </li>
              ))}
            </ul>
          </div>
          </Reveal>
        ))}
      </div>
      </div>
    </section>
  )
}
