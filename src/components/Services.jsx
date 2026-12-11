import { MonitorSmartphone, Smartphone, MessageSquareText, ShieldCheck } from 'lucide-react'
import { services } from '../data/content'
import { SectionHeading } from './ui'

const icons = { web: MonitorSmartphone, mobile: Smartphone, ai: MessageSquareText, shield: ShieldCheck }

// Grand écran : la section se fige et les cartes défilent à l'horizontale.
// Téléphone : les cartes se balaient au doigt.
export default function Services() {
  return (
    <section id="services" data-hscroll className="relative bg-white border-y border-[#ECE9F2]">
      <div data-scene-inner className="py-20 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-10 container-page">
          <SectionHeading eyebrow="// services" title="Ce que je propose" />
          <div className="hidden w-48 h-0.5 overflow-hidden rounded-full lg:block bg-line" aria-hidden="true">
            <i data-hscroll-bar className="block w-full h-full origin-left scale-x-0 bg-accent" />
          </div>
        </div>
        <div data-hscroll-viewport className="overflow-x-auto snap-x snap-mandatory [scrollbar-width:none]">
          <ul data-hscroll-track className="flex gap-5 px-5 pb-2 w-max sm:px-8 lg:pl-[max(2rem,calc((100vw-1200px)/2+2rem))]">
            {services.map((s, i) => {
              const Icon = icons[s.icon]
              return (
                <li key={s.title} className="snap-start">
                  <article
                    data-tilt
                    className="flex flex-col justify-between w-[82vw] sm:w-[440px] lg:w-[480px] h-[400px] lg:h-[440px] p-8 border group rounded-[28px] border-line bg-[#FBFAF8] hover:border-accent/40 transition-colors"
                  >
                    <div className="flex items-start justify-between">
                      <span className="flex items-center justify-center w-14 h-14 transition-colors rounded-2xl bg-accent-pale text-accent group-hover:bg-accent group-hover:text-white">
                        <Icon size={26} strokeWidth={1.8} aria-hidden="true" />
                      </span>
                      <span className="font-extrabold leading-none font-display text-7xl text-accent/10">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <div className="flex flex-col gap-3">
                      <h3 className="text-[26px] font-semibold leading-tight">{s.title}</h3>
                      <p className="text-base leading-relaxed text-muted">{s.text}</p>
                    </div>
                  </article>
                </li>
              )
            })}
            <li className="snap-start">
              <a
                href="#devis"
                data-magnetic
                className="flex flex-col justify-between w-[82vw] sm:w-[440px] lg:w-[380px] h-[400px] lg:h-[440px] p-8 text-white rounded-[28px] bg-accent hover:bg-accent-dark transition-colors"
              >
                <span className="font-mono text-[13px] text-white/70">// et vous ?</span>
                <span className="font-display font-bold text-4xl leading-[1.05]">Parlons de votre projet →</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
