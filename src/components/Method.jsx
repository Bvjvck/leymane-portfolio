import { method } from '../data/content'
import { Reveal, SectionHeading } from './ui'

export default function Method() {
  return (
    <section id="methode" className="text-white bg-ink">
      <div className="py-20 container-page sm:py-24">
        <SectionHeading eyebrow="// méthode" title="Comment je travaille" dark className="mb-11" />
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {method.map((m, i) => (
            <Reveal key={m.title} as="li" delay={i * 0.08} className="flex flex-col gap-2.5 pt-5 border-t-2 border-accent-soft">
              <span className="font-mono text-[13px] text-lilac">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="text-[22px] font-semibold">{m.title}</h3>
              <p className="text-[15px] leading-relaxed text-haze">{m.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
