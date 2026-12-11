import { experience, education, languages } from '../data/content'
import { Reveal, SectionHeading } from './ui'

function Timeline({ title, items }) {
  return (
    <div className="flex flex-col gap-6">
      <h3 className="font-mono text-[13px] font-medium tracking-[0.06em] text-subtle">{title}</h3>
      {items.map((it, i) => (
        <Reveal key={it.title} delay={i * 0.06} className="pl-5 border-l-2 border-[#D9D3F5]">
          <p className="font-mono text-xs text-accent">{it.period}</p>
          <p className="mt-1 text-[19px] font-semibold">{it.title}</p>
          {it.text && <p className="mt-1 text-[15px] leading-relaxed text-muted">{it.text}</p>}
        </Reveal>
      ))}
    </div>
  )
}

export default function Journey() {
  return (
    <section id="parcours" data-sheet className="relative bg-white border-y border-[#ECE9F2]">
      <div className="py-20 container-page sm:py-24">
        <SectionHeading eyebrow="// parcours" title="Formation & expérience" className="mb-10" />
        <div className="grid gap-12 md:grid-cols-2">
          <Timeline title="EXPÉRIENCE" items={experience} />
          <div className="flex flex-col gap-6">
            <Timeline title="FORMATION" items={education} />
            <ul className="flex flex-wrap gap-2">
              {languages.map((l) => (
                <li key={l} className="px-3 py-1.5 text-[13px] rounded-full bg-accent-pale">
                  {l}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
