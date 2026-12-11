import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Marquee from './components/Marquee'
import Services from './components/Services'
import Projects from './components/Projects'
import Method from './components/Method'
import Skills from './components/Skills'
import Journey from './components/Journey'
import Devis from './components/Devis'
import Contact from './components/Contact'
import { ScrollProgress, BackToTop } from './components/ui'
import useSiteMotion from './motion/useSiteMotion'

export default function App() {
  useSiteMotion()

  return (
    <>
      <a
        href="#apropos"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-white focus:text-ink"
      >
        Aller au contenu
      </a>
      <ScrollProgress />
      <Navbar />
      <main className="bg-paper">
        <Hero />
        <About />
        <Marquee />
        <Services />
        <Projects />
        <Method />
        <Skills />
        <Journey />
        <Devis />
        <Contact />
      </main>
      <BackToTop />

      {/* Curseur personnalisé (souris uniquement, activé par useSiteMotion) */}
      <div
        data-cursor-dot
        aria-hidden="true"
        className="fixed top-0 left-0 z-[100] w-1.5 h-1.5 rounded-full opacity-0 pointer-events-none bg-accent mix-blend-difference"
      />
      <div
        data-cursor-ring
        aria-hidden="true"
        className="fixed top-0 left-0 z-[100] w-9 h-9 border rounded-full opacity-0 pointer-events-none border-ink/40"
      />
    </>
  )
}
