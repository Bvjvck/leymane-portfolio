import { profile, socials } from '../data/content'
import { Reveal } from './ui'

export default function Contact() {
  const links = socials.filter((s) => s.href)
  return (
    <section id="contact" className="relative px-3 pt-6 pb-6 bg-paper sm:px-6">
      <Reveal className="relative overflow-hidden flex flex-col items-center gap-5 px-6 py-16 mx-auto text-center text-white max-w-page sm:px-12 sm:py-[72px] bg-ink rounded-[32px]">
        <div data-spotlight aria-hidden="true" className="absolute inset-0 pointer-events-none" />
        <p className="relative font-mono text-[13px] text-lilac">// contact</p>
        <h2 className="relative font-display font-bold leading-none text-[clamp(40px,6vw,68px)]">Travaillons ensemble</h2>
        <p className="relative max-w-xl text-[17px] leading-relaxed text-haze">
          Une idée, une refonte ou une question technique ? Écrivez-moi, je réponds rapidement.
        </p>
        <a
          href={`mailto:${profile.email}`}
          data-magnetic
          className="relative py-1.5 font-display text-[clamp(20px,3vw,30px)] text-white underline underline-offset-[6px] decoration-accent-soft hover:decoration-white break-all"
        >
          {profile.email}
        </a>
        <div className="relative flex flex-wrap justify-center gap-3 mt-2">
          {links.map((s) => (
            <a
              key={s.label}
              data-magnetic
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 text-[15px] border rounded-xl border-[#3A3452] hover:bg-white/10 transition-colors"
            >
              {s.label}
            </a>
          ))}
        </div>
      </Reveal>
      <p className="flex flex-wrap justify-between gap-2 px-2 pt-6 pb-1 mx-auto font-mono text-xs max-w-page text-subtle">
        <span>conçu &amp; développé par {profile.nickname}</span>
        <span>Dakar · Abidjan — {new Date().getFullYear()}</span>
      </p>
    </section>
  )
}
