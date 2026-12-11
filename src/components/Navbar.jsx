import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { profile } from '../data/content'

const links = [
  { href: '#apropos', label: 'À propos' },
  { href: '#services', label: 'Services' },
  { href: '#projets', label: 'Projets' },
  { href: '#methode', label: 'Méthode' },
  { href: '#parcours', label: 'Parcours' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [active, setActive] = useState('')
  const close = () => setOpen(false)

  // Se cache quand on descend, réapparaît quand on remonte.
  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setHidden(y > 300 && y > prev && !open)
  })

  // Souligne la section visible.
  useEffect(() => {
    const ids = links.map((l) => l.href.slice(1))
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [])

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: hidden ? -110 : 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4"
    >
      <nav
        aria-label="Navigation principale"
        className="flex items-center gap-4 py-2.5 pl-3.5 pr-3 mx-auto border max-w-page rounded-2xl border-line bg-white/85 backdrop-blur-md shadow-[0_8px_30px_rgba(23,21,31,0.08)]"
      >
        <a href="#accueil" onClick={close} className="flex items-center gap-2.5 text-ink">
          <span className="flex items-center justify-center text-lg font-extrabold text-white rounded-[10px] w-9 h-9 bg-ink font-display">
            L
          </span>
          <span className="text-[15px] font-semibold">
            {profile.firstName} <span className="text-accent">{profile.lastName}</span>
          </span>
        </a>

        <ul className="items-center justify-center flex-1 hidden gap-6 text-sm lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                aria-current={active === l.href.slice(1) ? 'true' : undefined}
                className={`relative py-2.5 transition-colors hover:text-ink ${active === l.href.slice(1) ? 'text-ink font-medium' : 'text-muted'}`}
              >
                {l.label}
                {active === l.href.slice(1) && (
                  <motion.span layoutId="nav-underline" className="absolute left-0 right-0 h-0.5 rounded-full -bottom-0.5 bg-accent" />
                )}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#devis"
          className="hidden px-4 py-3 ml-auto text-sm font-medium text-white transition-colors sm:inline-flex lg:ml-0 rounded-xl bg-ink hover:bg-accent"
        >
          Demander un devis
        </a>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={open}
          className="flex items-center justify-center ml-auto sm:ml-0 w-11 h-11 rounded-xl text-ink hover:bg-accent-pale lg:hidden"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="flex flex-col p-2 mx-auto mt-2 bg-white border shadow-lg max-w-page rounded-2xl border-line lg:hidden"
          >
            {links.concat({ href: '#devis', label: 'Demander un devis' }).map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={close} className="block px-4 py-3 rounded-xl text-ink hover:bg-accent-pale">
                  {l.label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
