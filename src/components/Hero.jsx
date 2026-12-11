import { motion } from 'framer-motion'
import { profile, heroTiles } from '../data/content'

const tileTints = ['#221E33', '#1B1829', '#261F38', '#1D1A2C', '#1E1B2E', '#241F36', '#1A1727', '#221D33', '#1C192B', '#231E35', '#1E1A2D']
const ease = [0.22, 1, 0.36, 1]
const CTA_INDEX = 6 // 2e ligne, 3e colonne sur grand écran : c'est elle qui grandit au défilement

function buildTiles() {
  const tiles = heroTiles.slice(0, 11).map((t, i) => ({ ...t, tint: tileTints[i % tileTints.length] }))
  tiles.splice(CTA_INDEX, 0, { label: 'Le vôtre ?', cta: true })
  return tiles
}

export default function Hero() {
  const tiles = buildTiles()
  const letters = profile.lastName.split('')

  return (
    <section id="accueil" data-hero className="relative h-[100svh] min-h-[640px] overflow-hidden bg-night">
      {/* Mur de projets */}
      <div
        data-wall
        aria-hidden="true"
        className="absolute inset-0 grid grid-cols-2 gap-1 grid-rows-6 sm:grid-cols-3 sm:grid-rows-4 lg:grid-cols-4 lg:grid-rows-3"
      >
        {tiles.map((t, i) =>
          t.cta ? (
            <motion.div
              key="cta"
              data-wall-cta
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.5, ease }}
              className="relative flex items-center justify-center overflow-hidden bg-accent"
            >
              <span data-wall-cta-label className="text-3xl font-bold text-white font-display">
                {t.label}
              </span>
            </motion.div>
          ) : (
            <motion.div
              key={t.label}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.9 }}
              transition={{ duration: 1, delay: 0.05 * i }}
              className="relative overflow-hidden"
              style={{ backgroundColor: t.tint }}
            >
              <div data-tile-inner className="absolute -inset-6">
                {t.image ? (
                  <img src={t.image} alt="" className="object-cover w-full h-full" />
                ) : (
                  <div className="flex items-center justify-center w-full h-full text-xs text-[#8D86A8]">{t.label}</div>
                )}
              </div>
            </motion.div>
          ),
        )}
      </div>
      <div
        data-hero-veil
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-[linear-gradient(180deg,rgba(15,13,24,0.30)_0%,rgba(15,13,24,0.5)_45%,rgba(15,13,24,0.96)_84%)]"
      />

      <div data-hero-ui className="relative flex flex-col justify-end h-full pb-16 text-white container-page sm:pb-20">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease }}
          className="mb-3.5 font-mono text-[13px] text-[#C9C2E8]"
        >
          {`// ${profile.role}`}
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease }}
          className="text-2xl font-medium text-[#E9E6F3]"
        >
          {profile.firstName}
        </motion.p>

        <h1
          aria-label={`${profile.firstName} ${profile.lastName} — ${profile.role}`}
          className="font-display font-extrabold leading-[0.95] tracking-[-0.02em] text-[clamp(64px,11vw,148px)]"
        >
          <span aria-hidden="true" className="inline-flex overflow-hidden">
            {letters.map((l, i) => (
              <motion.span
                key={i}
                className="inline-block"
                initial={{ y: '110%', rotate: 8 }}
                animate={{ y: '0%', rotate: 0 }}
                transition={{ duration: 0.9, delay: 0.4 + i * 0.07, ease }}
              >
                {l}
              </motion.span>
            ))}
          </span>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9, ease }}
          className="flex flex-wrap items-end justify-between gap-6 mt-6"
        >
          <div className="flex flex-col gap-2.5 max-w-xl">
            <p className="text-lg font-medium sm:text-[19px]">{profile.tagline}</p>
            <p className="flex items-center gap-2 text-[15px] text-[#C9C2E8]">
              {profile.available && (
                <span className="relative flex w-2 h-2">
                  <span className="absolute inline-flex w-full h-full rounded-full opacity-75 bg-mint animate-ping" />
                  <span className="relative inline-flex w-2 h-2 rounded-full bg-mint" />
                </span>
              )}
              {profile.available ? 'Disponible · ' : ''}
              {profile.location}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a data-magnetic href="#projets" className="btn-accent">
              Voir mes projets
            </a>
            <a data-magnetic href="#contact" className="btn-ghost-dark">
              Me contacter
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
