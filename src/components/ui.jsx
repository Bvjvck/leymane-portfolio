import { useEffect, useRef, useState } from 'react'
import {
  motion,
  animate,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useMotionValueEvent,
  AnimatePresence,
} from 'framer-motion'
import { ArrowUp } from 'lucide-react'

export function Reveal({ children, delay = 0, className = '', as = 'div', y = 28 }) {
  const Tag = motion[as] ?? motion.div
  return (
    <Tag
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -60px 0px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </Tag>
  )
}

// Titre de section : le texte monte depuis un masque, mot par mot.
export function SectionHeading({ eyebrow, title, dark = false, className = '' }) {
  const words = title.split(' ')
  return (
    <div className={className}>
      <Reveal>
        <p className={`eyebrow ${dark ? 'text-lilac' : ''}`}>{eyebrow}</p>
      </Reveal>
      <h2 className="mt-3 heading" aria-label={title}>
        {words.map((w, i) => (
          <span key={i} aria-hidden="true" className="inline-block pb-[0.08em] -mb-[0.08em] overflow-hidden align-bottom">
            <motion.span
              className="inline-block"
              initial={{ y: '105%' }}
              whileInView={{ y: '0%' }}
              viewport={{ once: true, margin: '0px 0px -60px 0px' }}
              transition={{ duration: 0.8, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              {w}
              {i < words.length - 1 ? ' ' : ''}
            </motion.span>
          </span>
        ))}
      </h2>
    </div>
  )
}

export function PictureOrPlaceholder({ src, alt, label, className = '', imgClassName = 'object-cover' }) {
  if (src) {
    return <img src={src} alt={alt} loading="lazy" className={`w-full h-full ${imgClassName} ${className}`} />
  }
  return (
    <div className={`flex items-center justify-center w-full h-full text-sm text-subtle ${className}`}>{label}</div>
  )
}

// Compteur animé : « 48h » compte de 0 à 48 puis garde le suffixe ; un texte non chiffré reste tel quel.
export function CountUp({ value, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -40px 0px' })
  const reduce = useReducedMotion()
  const match = String(value).match(/^(\d+)(.*)$/)
  const [display, setDisplay] = useState(match && !reduce ? `0${match[2]}` : value)

  useEffect(() => {
    if (!match || !inView || reduce) return
    const target = parseInt(match[1], 10)
    const controls = animate(0, target, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(`${Math.round(v)}${match[2]}`),
    })
    return () => controls.stop()
  }, [inView]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  )
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })
  return <motion.div aria-hidden="true" style={{ scaleX }} className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-accent" />
}

export function BackToTop() {
  const { scrollY } = useScroll()
  const [show, setShow] = useState(false)
  useMotionValueEvent(scrollY, 'change', (y) => setShow(y > 700))
  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href="#accueil"
          aria-label="Revenir en haut de la page"
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          whileHover={{ y: -3 }}
          className="fixed z-40 flex items-center justify-center w-12 h-12 text-white rounded-full shadow-lg right-5 bottom-5 bg-ink hover:bg-accent"
        >
          <ArrowUp size={18} />
        </motion.a>
      )}
    </AnimatePresence>
  )
}

// Cadre de navigateur : la capture pleine page défile à l'intérieur (voir useSiteMotion).
export function BrowserPreview({ src, url, alt, label, tint = 'bg-[#ECE8F6]', className = '' }) {
  const host = url ? url.replace(/^https?:\/\//, '').replace(/\/$/, '') : ''
  return (
    <div className={`flex flex-col h-full overflow-hidden bg-white border rounded-2xl border-line shadow-[0_18px_40px_rgba(23,21,31,0.10)] ${className}`}>
      <div className="flex items-center flex-none gap-3 px-4 py-2.5 border-b bg-[#F6F5FA] border-line">
        <span className="flex gap-1.5" aria-hidden="true">
          <i className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
          <i className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
          <i className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
        </span>
        {host && (
          <span className="flex-1 px-3 py-1 font-mono text-[11px] text-center truncate bg-white rounded-md text-subtle">{host}</span>
        )}
      </div>
      <div data-pan className={`relative flex-1 min-h-[220px] overflow-hidden ${tint}`}>
        {src ? (
          <img src={src} alt={alt} loading="lazy" className="absolute top-0 left-0 block w-full h-auto will-change-transform" />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-sm text-subtle">{label}</div>
        )}
      </div>
    </div>
  )
}
