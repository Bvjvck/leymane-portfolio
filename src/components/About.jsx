import { Download } from 'lucide-react'
import { profile, about } from '../data/content'
import { Reveal, PictureOrPlaceholder } from './ui'

export default function About() {
  return (
    <section id="apropos" className="pt-24 pb-20 container-page sm:pt-28 sm:pb-24">
      <Reveal>
        <p className="mb-3 eyebrow">// à propos</p>
      </Reveal>
      <div className="flex flex-wrap items-start gap-10 lg:gap-14">
        <Reveal className="flex flex-col gap-5 flex-[1_1_320px]">
          <h2 className="heading">Qui suis-je ?</h2>
          <div className="w-full max-w-[400px] aspect-[4/5] rounded-3xl overflow-hidden bg-[#E7E3F1]">
            <PictureOrPlaceholder
              src={profile.photo}
              alt={`Portrait de ${profile.firstName} ${profile.lastName}`}
              label={
                <span className="font-extrabold font-display text-8xl text-accent/30">
                  {profile.nickname[0]}
                </span>
              }
            />
          </div>
        </Reveal>

        <div className="flex flex-col gap-6 pt-2 flex-[1.3_1_440px] min-w-0">
          <Reveal>
            <p className="font-display text-2xl sm:text-[28px] leading-[1.3] font-medium">{about.lead}</p>
          </Reveal>
          {about.paragraphs.map((p, i) => (
            <Reveal key={i} delay={0.05 * (i + 1)}>
              <p className="text-[17px] leading-[1.65] text-muted">{p}</p>
            </Reveal>
          ))}

          <Reveal className="grid grid-cols-2 gap-4 py-5 border-y border-[#E1DDE9] sm:grid-cols-4">
            {about.stats.map((s) => (
              <div key={s.label}>
                <p className="font-display font-extrabold text-[38px] sm:text-[42px] leading-tight text-accent">{s.value}</p>
                <p className="mt-0.5 font-mono text-xs text-subtle">{s.label}</p>
              </div>
            ))}
          </Reveal>

          <Reveal className="flex flex-col gap-4 p-6 text-white sm:p-7 bg-ink rounded-[22px]">
            <p className="font-mono text-xs tracking-[0.08em] text-lilac">EN CE MOMENT</p>
            {about.now.map((n) => (
              <div key={n.title} className="flex gap-3">
                <span className={`mt-[7px] w-2 h-2 rounded-full flex-none ${n.color}`} />
                <div>
                  <p className="font-semibold">{n.title}</p>
                  <p className="mt-0.5 text-sm text-[#B9B4C9]">{n.text}</p>
                </div>
              </div>
            ))}
            {profile.cvUrl && (
              <a href={profile.cvUrl} download className="mt-1 btn-accent">
                <Download size={16} /> Télécharger le CV
              </a>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
