import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useInView, useReducedMotion } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { featured, projects, smallProjects } from '../data/content'
import { Reveal, SectionHeading, BrowserPreview } from './ui'

export default function Projects() {
  return (
    <section id="projets" className="relative bg-paper">
      <div className="py-24 container-page sm:py-28">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
        <SectionHeading eyebrow="// projets" title="Mes réalisations" />
        <Reveal>
          <p className="max-w-md text-base leading-relaxed text-muted">
            Des produits conçus de A à Z, du schéma de base de données au déploiement en production.
          </p>
        </Reveal>
      </div>

      {/* Grand écran : les cartes s'empilent en restant collées en haut */}
      <div className="flex flex-col gap-6 lg:gap-10">
        <div data-stack-card className="lg:sticky lg:top-[110px] origin-top">
          <Featured />
        </div>
        {projects.map((p, i) => (
          <div key={p.id} data-stack-card className="lg:sticky origin-top" style={{ top: `${110 + (i + 1) * 18}px` }}>
            <article className="grid overflow-hidden bg-white border group rounded-[28px] border-line lg:grid-cols-[1.15fr_1fr] lg:min-h-[520px]">
              <div className={`p-4 sm:p-6 lg:p-8 ${p.tint}`}>
                <BrowserPreview
                  src={p.image}
                  url={p.link}
                  tint={p.tint}
                  alt={`Aperçu du site ${p.title}`}
                  label={`Capture ${p.title}`}
                  className="aspect-[16/11] lg:aspect-auto"
                />
              </div>
              <div className="flex flex-col gap-4 p-7 sm:p-10">
                <div className="flex items-center justify-between gap-4">
                  <p className="font-mono text-xs text-subtle">{p.tag}</p>
                  <span className="font-mono text-xs text-subtle">
                    {String(i + 2).padStart(2, '0')} / {String(projects.length + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="font-display font-bold text-4xl lg:text-5xl leading-[1.02]">{p.title}</h3>
                <p className="text-base leading-relaxed text-muted">{p.description}</p>
                <ul className="flex flex-wrap gap-2">
                  {p.stack.map((t) => (
                    <li key={t} className="px-3 py-1.5 text-[13px] rounded-full bg-accent-pale">
                      {t}
                    </li>
                  ))}
                </ul>
                {p.link && (
                  <a
                    data-magnetic
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="self-start mt-auto btn-accent"
                  >
                    Voir le projet <ArrowUpRight size={16} />
                    <span className="sr-only"> {p.title} (nouvel onglet)</span>
                  </a>
                )}
              </div>
            </article>
          </div>
        ))}
      </div>

      {smallProjects.map((p) => (
        <Reveal
          key={p.id}
          as="article"
          className="flex flex-wrap items-center gap-x-7 gap-y-3 px-7 py-6 mt-10 bg-white border rounded-3xl border-line"
        >
          <p className="font-mono text-xs text-subtle">{p.tag}</p>
          <h3 className="text-2xl font-bold font-display">{p.title}</h3>
          <p className="flex-[1_1_320px] text-[15px] leading-relaxed text-muted">{p.description}</p>
        </Reveal>
      ))}
      </div>
    </section>
  )
}

function Featured() {
  const f = featured
  return (
    <article className="flex flex-wrap items-center gap-10 p-7 text-white sm:p-10 bg-ink rounded-[28px] lg:min-h-[520px] lg:flex-nowrap">
      <div className="flex flex-col gap-4 flex-[1_1_380px] min-w-0">
        <div className="flex flex-wrap gap-2">
          {f.badges.map((b) => (
            <span key={b} className="px-2.5 py-1.5 font-mono text-xs rounded-lg bg-[#2A2540] text-[#CFC7FF]">
              {b}
            </span>
          ))}
        </div>
        <h3 className="font-display font-bold text-3xl sm:text-[40px] leading-[1.05]">{f.title}</h3>
        <p className="text-base leading-[1.65] text-haze">{f.description}</p>
        <ul className="flex flex-col gap-2 text-[15px] text-[#E6E2F2]">
          {f.points.map((pt) => (
            <li key={pt} className="flex gap-2">
              <ArrowRight size={16} className="flex-none mt-1 text-accent-soft" aria-hidden="true" />
              {pt}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-2">
          {f.stack.map((s) => (
            <span key={s} className="px-3 py-1.5 text-[13px] border rounded-full border-[#3A3452]">
              {s}
            </span>
          ))}
        </div>
        {f.link && (
          <a href={f.link} target="_blank" rel="noopener noreferrer" className="self-start mt-2 btn-accent">
            Voir le projet <ArrowUpRight size={16} />
          </a>
        )}
      </div>

      <ChatPreview chat={f.chat} />
    </article>
  )
}

// Aperçu du widget : la question arrive, l'assistant « écrit », puis répond.
function ChatPreview({ chat }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -120px 0px' })
  const reduce = useReducedMotion()
  const [step, setStep] = useState(reduce ? 3 : 0)

  useEffect(() => {
    if (!inView || reduce) return
    const t = [setTimeout(() => setStep(1), 300), setTimeout(() => setStep(2), 1100), setTimeout(() => setStep(3), 2600)]
    return () => t.forEach(clearTimeout)
  }, [inView, reduce])

  const bubble = { initial: { opacity: 0, y: 12, scale: 0.96 }, animate: { opacity: 1, y: 0, scale: 1 }, exit: { opacity: 0 } }

  return (
    <motion.div
      ref={ref}
      aria-hidden="true"
      initial={{ opacity: 0, y: 40, rotate: 2 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: '0px 0px -80px 0px' }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="flex-[1_1_320px] max-w-[440px] mx-auto overflow-hidden bg-white text-ink rounded-[22px] shadow-[0_24px_60px_rgba(0,0,0,0.35)]"
    >
      <div className="flex items-center gap-2.5 px-4 py-3.5 text-white bg-accent">
        <span className="flex items-center justify-center text-[13px] font-bold bg-white rounded-full w-[30px] h-[30px] text-accent">E</span>
        <div>
          <p className="text-sm font-semibold">Assistant ESTM</p>
          <p className="text-xs opacity-85">{step === 2 ? 'écrit…' : 'En ligne'}</p>
        </div>
      </div>
      <div className="flex flex-col gap-2.5 p-4 text-sm leading-[1.45] bg-[#F6F5FA] min-h-[230px]">
        <AnimatePresence>
          {step >= 1 && (
            <motion.p key="q" {...bubble} className="self-end max-w-[78%] px-3.5 py-2.5 text-white bg-accent rounded-[16px_16px_4px_16px]">
              {chat.question}
            </motion.p>
          )}
          {step === 2 && (
            <motion.p key="typing" {...bubble} className="self-start flex gap-1 px-4 py-3.5 bg-white border border-line rounded-[16px_16px_16px_4px]">
              {[0, 1, 2].map((d) => (
                <span key={d} className="w-1.5 h-1.5 rounded-full bg-subtle animate-typing" style={{ animationDelay: `${d * 0.15}s` }} />
              ))}
            </motion.p>
          )}
          {step >= 3 && (
            <motion.p key="a" {...bubble} className="self-start max-w-[85%] px-3.5 py-2.5 bg-white border border-line rounded-[16px_16px_16px_4px]">
              {chat.answer}
            </motion.p>
          )}
          {step >= 3 && (
            <motion.p key="s" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="self-start font-mono text-[11px] text-subtle">
              {chat.source}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
      <div className="flex items-center gap-2 px-3.5 py-3 border-t border-line">
        <span className="flex-1 px-3 py-2.5 text-sm rounded-[10px] text-[#6B6680] bg-[#F6F5FA]">Posez votre question…</span>
        <span className="flex items-center justify-center w-[38px] h-[38px] rounded-[10px] bg-accent text-white">
          <ArrowRight size={16} />
        </span>
      </div>
    </motion.div>
  )
}
