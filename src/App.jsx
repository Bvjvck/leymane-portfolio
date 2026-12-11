import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Projects from './components/Projects'
import Method from './components/Method'
import Skills from './components/Skills'
import Journey from './components/Journey'
import Devis from './components/Devis'
import Contact from './components/Contact'

export default function App() {
  return (
    <>
      <a
        href="#apropos"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-white focus:text-ink"
      >
        Aller au contenu
      </a>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Projects />
        <Method />
        <Skills />
        <Journey />
        <Devis />
        <Contact />
      </main>
    </>
  )
}
