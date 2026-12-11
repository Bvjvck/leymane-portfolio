import { motion } from 'framer-motion'
import { profile, heroTiles } from '../data/content'

const tileTints = ['#221E33', '#1B1829', '#261F38', '#1D1A2C', '#1E1B2E', '#241F36', '#1A1727', '#221D33', '#1C192B', '#231E35', '#1E1A2D']

const container = { hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } } }
const item = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } } }

export default function Hero() {
  return (
    <section id="accueil" className="relative overflow-hidden bg-night min-h-[640px] sm:min-h-[760px]">
      {/* Mosaïque de projets */}
      <div
        aria-hidden="true"
        className="absolute inset-0 grid grid-cols-2 gap-1 opacity-90 sm:grid-cols-3 lg:grid-cols-4 auto-rows-[200px] sm:auto-rows-[254px]"
      >
        {heroTiles.map((t, i) => (
          <motion.div
            key={t.label}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.04 * i }}
            className="overflow-hidden"
            style={{ backgroundColor: tileTints[i % tileTints.length] }}
          >
            {t.image ? (
              <img src={t.image} alt="" className="object-cover w-full h-full" />
            ) : (
              <div className="flex items-center justify-center w-full h-full text-xs text-[#8D86A8]">{t.label}</div>
            )}
          </motion.div>
        ))}
        <a
          href="#devis"
          tabIndex={-1}
          className="flex items-center justify-center text-3xl font-bold text-white transition-colors bg-accent font-display hover:bg-accent-dark"
        >
          Le vôtre ?
        </a>
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-[linear-gradient(180deg,rgba(15,13,24,0.35)_0%,rgba(15,13,24,0.55)_45%,rgba(15,13,24,0.97)_82%)]"
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative pt-64 pb-16 text-white container-page sm:pt-[300px] sm:pb-[72px]"
      >
        <motion.p variants={item} className="mb-3.5 font-mono text-[13px] text-[#C9C2E8]">
          {`// ${profile.role}`}
        </motion.p>
        <motion.p variants={item} className="text-2xl font-medium text-[#E9E6F3]">
          {profile.firstName}
        </motion.p>
        <motion.h1
          variants={item}
          className="font-display font-extrabold leading-[0.92] tracking-[-0.02em] text-[clamp(64px,11vw,148px)]"
        >
          {profile.lastName}
          <span className="sr-only"> — {profile.role}</span>
        </motion.h1>
        <motion.div variants={item} className="flex flex-wrap items-end justify-between gap-6 mt-6">
          <div className="flex flex-col gap-2.5 max-w-xl">
            <p className="text-lg font-medium sm:text-[19px]">{profile.tagline}</p>
            <p className="flex items-center gap-2 text-[15px] text-[#C9C2E8]">
              {profile.available && <span className="w-2 h-2 rounded-full bg-mint" />}
              {profile.available ? 'Disponible · ' : ''}
              {profile.location}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="#projets" className="btn-accent">
              Voir mes projets
            </a>
            <a href="#contact" className="btn-ghost-dark">
              Me contacter
            </a>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
