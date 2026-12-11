import { MonitorSmartphone, Smartphone, MessageSquareText, ShieldCheck } from 'lucide-react'
import { services } from '../data/content'
import { Reveal, SectionHeading } from './ui'

const icons = { web: MonitorSmartphone, mobile: Smartphone, ai: MessageSquareText, shield: ShieldCheck }

export default function Services() {
  return (
    <section id="services" className="bg-white border-y border-[#ECE9F2]">
      <div className="py-20 container-page sm:py-24">
        <SectionHeading eyebrow="// services" title="Ce que je propose" className="mb-10" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => {
            const Icon = icons[s.icon]
            return (
              <Reveal
                key={s.title}
                as="article"
                delay={i * 0.07}
                className="flex flex-col gap-3 p-7 border rounded-[22px] border-line bg-[#FBFAF8] hover:border-accent/40 transition-colors"
              >
                <Icon size={28} strokeWidth={1.8} className="text-accent" aria-hidden="true" />
                <h3 className="text-[21px] font-semibold leading-snug">{s.title}</h3>
                <p className="text-[15px] leading-relaxed text-muted">{s.text}</p>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
