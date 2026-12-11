import { motion } from 'framer-motion'
import { Download } from 'lucide-react'
import { profile, about } from '../data/content'
import { Reveal, PictureOrPlaceholder, CountUp } from './ui'

// Découpe un texte en mots pour l'effet « le texte s'encre à la lecture ».
function Ink({ text, className }) {
  return (
    <p data-ink className={className}>
      {text.split(' ').map((w, i) => (
        <span key={i} className="ink-w">
          {w}{' '}
        </span>
      ))}
    </p>
  )
}

export default function About() {
  return (
    // Panneau arrondi qui remonte par-dessus le hero, puis « feuille » qui recule
    <div data-sheet className="relative -mt-12 rounded-t-[40px] bg-paper shadow-[0_-20px_60px_rgba(15,13,24,0.25)]">
      <section id="apropos" className="pt-20 pb-20 container-page sm:pt-24 sm:pb-24">
        <Reveal>
          <p className="mb-3 eyebrow">// à propos</p>
        </Reveal>
        <div className="flex flex-wrap items-start gap-10 lg:gap-14">
          <div className="flex flex-col gap-5 flex-[1_1_320px]">
            <Reveal>
              <h2 className="heading">Qui suis-je ?</h2>
            </Reveal>
            {/* Le cadre est observé ; c'est l'intérieur qui se dévoile de bas en haut */}
            <motion.div
              data-tilt
              initial="hidden"
              whileInView="shown"
              viewport={{ once: true, margin: '0px 0px -80px 0px' }}
              className="w-full max-w-[400px] aspect-[4/5]"
            >
              <motion.div
                variants={{
                  hidden: { clipPath: 'inset(100% 0% 0% 0% round 24px)' },
                  shown: { clipPath: 'inset(0% 0% 0% 0% round 24px)' },
                }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                className="w-full h-full rounded-3xl overflow-hidden bg-[#E7E3F1]"
              >
                <PictureOrPlaceholder
                  src={profile.photo}
                  alt={`Portrait de ${profile.firstName} ${profile.lastName}`}
                  label={<span className="font-extrabold font-display text-8xl text-accent/30">{profile.nickname[0]}</span>}
                />
              </motion.div>
            </motion.div>
          </div>

          <div className="flex flex-col gap-6 pt-2 flex-[1.3_1_440px] min-w-0">
            <Ink text={about.lead} className="font-display text-2xl sm:text-[30px] leading-[1.3] font-medium" />
            {about.paragraphs.map((p, i) => (
              <Ink key={i} text={p} className="text-[17px] leading-[1.65] text-muted" />
            ))}

            <Reveal className="grid grid-cols-2 gap-4 py-5 border-y border-[#E1DDE9] sm:grid-cols-4">
              {about.stats.map((s) => (
                <div key={s.label}>
                  <p className="font-display font-extrabold text-[38px] sm:text-[42px] leading-tight text-accent">
                    <CountUp value={s.value} />
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-subtle">{s.label}</p>
                </div>
              ))}
            </Reveal>

            <Reveal className="flex flex-col gap-4 p-6 text-white sm:p-7 bg-ink rounded-[22px]">
              <p className="font-mono text-xs tracking-[0.08em] text-lilac">EN CE MOMENT</p>
              {about.now.map((n, i) => (
                <motion.div
                  key={n.title}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.15 + i * 0.12 }}
                  className="flex gap-3"
                >
                  <span className="relative flex flex-none w-2 h-2 mt-[7px]">
                    {i === 0 && <span className={`absolute inline-flex w-full h-full rounded-full opacity-75 animate-ping ${n.color}`} />}
                    <span className={`relative inline-flex w-2 h-2 rounded-full ${n.color}`} />
                  </span>
                  <div>
                    <p className="font-semibold">{n.title}</p>
                    <p className="mt-0.5 text-sm text-[#B9B4C9]">{n.text}</p>
                  </div>
                </motion.div>
              ))}
              {profile.cvUrl && (
                <a data-magnetic href={profile.cvUrl} download className="mt-1 btn-accent">
                  <Download size={16} /> Télécharger le CV
                </a>
              )}
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  )
}
