import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

const $ = (s, r = document) => r.querySelector(s)
const $$ = (s, r = document) => [...r.querySelectorAll(s)]

// Grand écran + souris : les effets « scène » (épinglage, défilement horizontal…).
const SCENE = '(min-width: 1024px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)'
// Souris précise : curseur, aimant, relief, halo.
const POINTER = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
const MOTION = '(prefers-reduced-motion: no-preference)'

export default function useSiteMotion() {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia()
    let lenis

    // ── Défilement doux, synchronisé avec ScrollTrigger ──
    mm.add(MOTION, () => {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true, anchors: { offset: -90 } })
      window.__lenis = lenis
      lenis.on('scroll', ScrollTrigger.update)
      const raf = (t) => lenis.raf(t * 1000)
      gsap.ticker.add(raf)
      gsap.ticker.lagSmoothing(0)
      return () => {
        gsap.ticker.remove(raf)
        lenis.destroy()
        window.__lenis = undefined
      }
    })

    // ── Hero : les cases suivent la souris, chacune à sa vitesse ──
    mm.add(POINTER, () => {
      const hero = $('[data-hero]')
      if (!hero) return
      const tiles = $$('[data-tile-inner]', hero).map((el, i) => ({
        x: gsap.quickTo(el, 'x', { duration: 0.9, ease: 'power3' }),
        y: gsap.quickTo(el, 'y', { duration: 0.9, ease: 'power3' }),
        k: 10 + ((i * 7) % 5) * 6,
      }))
      const onMove = (e) => {
        const r = hero.getBoundingClientRect()
        const dx = (e.clientX - r.left) / r.width - 0.5
        const dy = (e.clientY - r.top) / r.height - 0.5
        tiles.forEach((t) => {
          t.x(-dx * t.k)
          t.y(-dy * t.k)
        })
      }
      hero.addEventListener('mousemove', onMove)
      return () => hero.removeEventListener('mousemove', onMove)
    })

    // ── Hero : au défilement, la case « Le vôtre ? » grandit jusqu'à remplir l'écran ──
    mm.add(SCENE, () => {
      const hero = $('[data-hero]')
      const wall = $('[data-wall]', hero)
      const cta = $('[data-wall-cta]', hero)
      if (!hero || !wall || !cta) return
      const origin = () => {
        const w = wall.getBoundingClientRect()
        const c = cta.getBoundingClientRect()
        return `${c.left - w.left + c.width / 2}px ${c.top - w.top + c.height / 2}px`
      }
      gsap.set(wall, { transformOrigin: origin() })
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: '+=110%',
          pin: true,
          scrub: 0.5,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onRefresh: () => gsap.set(wall, { transformOrigin: origin() }),
        },
      })
      tl.to('[data-hero-ui]', { opacity: 0, y: 40, duration: 0.2 }, 0)
        .to('[data-hero-veil]', { opacity: 0, duration: 0.2 }, 0)
        .to('[data-wall-cta-label]', { opacity: 0, duration: 0.15 }, 0.3)
        .to(wall, { scale: 6, duration: 1, ease: 'power2.in' }, 0)
    })

    // ── À propos : le texte s'encre à la lecture ──
    mm.add(MOTION, () => {
      $$('[data-ink]').forEach((block) => {
        const words = $$('.ink-w', block)
        gsap.fromTo(
          words,
          { opacity: 0.16 },
          {
            opacity: 1,
            ease: 'none',
            stagger: 0.05,
            scrollTrigger: { trigger: block, start: 'top 80%', end: 'bottom 45%', scrub: true },
          },
        )
      })
    })

    // ── Feuilles : la section recule et s'assombrit quand la suivante arrive ──
    mm.add(SCENE, () => {
      const sheets = $$('[data-sheet]')
      const dims = sheets.map((s) => {
        const d = document.createElement('i')
        d.setAttribute('aria-hidden', 'true')
        d.className = 'sheet-dim'
        s.append(d)
        return d
      })
      const place = () =>
        sheets.forEach((s) => {
          const h = s.offsetHeight
          const v = window.innerHeight
          s.style.top = `${Math.min(0, v - h)}px`
          s.style.transformOrigin = `50% ${h > v ? h - v / 2 : v / 2}px`
        })
      sheets.forEach((s) => s.classList.add('is-sheet'))
      place()
      ScrollTrigger.addEventListener('refreshInit', place)
      sheets.forEach((s, i) => {
        const next = s.nextElementSibling
        if (!next) return
        gsap
          .timeline({
            defaults: { ease: 'none' },
            scrollTrigger: { trigger: next, start: 'top bottom', end: 'top top', scrub: true },
          })
          .to(s, { scale: 0.92, borderRadius: 36, duration: 1 }, 0)
          .to(dims[i], { opacity: 0.55, duration: 1 }, 0)
      })
      return () => {
        ScrollTrigger.removeEventListener('refreshInit', place)
        sheets.forEach((s, i) => {
          s.classList.remove('is-sheet')
          s.style.top = ''
          dims[i].remove()
          gsap.set(s, { clearProps: 'transform,borderRadius,transformOrigin' })
        })
      }
    })

    // ── Services : défilement horizontal ──
    mm.add(SCENE, () => {
      const sec = $('[data-hscroll]')
      if (!sec) return
      const track = $('[data-hscroll-track]', sec)
      const bar = $('[data-hscroll-bar]', sec)
      const dist = () => Math.max(0, track.scrollWidth - window.innerWidth + 64)
      const setH = () => {
        sec.style.height = `${window.innerHeight + dist() * 1.05}px`
      }
      sec.classList.add('is-scene')
      setH()
      ScrollTrigger.addEventListener('refreshInit', setH)
      gsap.to(track, {
        x: () => -dist(),
        ease: 'none',
        scrollTrigger: {
          trigger: sec,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.4,
          invalidateOnRefresh: true,
          onUpdate: (st) => bar && (bar.style.transform = `scaleX(${st.progress})`),
        },
      })
      return () => {
        sec.classList.remove('is-scene')
        sec.style.height = ''
        ScrollTrigger.removeEventListener('refreshInit', setH)
      }
    })

    // ── Méthode : une étape à la fois ──
    mm.add(SCENE, () => {
      const sec = $('[data-steps]')
      if (!sec) return
      const steps = $$('[data-step]', sec)
      const dots = $$('[data-step-dot]', sec)
      const fill = $('[data-step-fill]', sec)
      const part = (s, n) => $(`[data-step-${n}]`, s)
      sec.classList.add('is-scene')
      const setH = () => {
        sec.style.height = `${window.innerHeight * (steps.length * 0.8 + 0.4)}px`
      }
      setH()
      ScrollTrigger.addEventListener('refreshInit', setH)
      steps.slice(1).forEach((s) => {
        gsap.set(part(s, 'title'), { yPercent: 115 })
        gsap.set([part(s, 'num'), part(s, 'text')], { opacity: 0 })
      })
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: sec,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.5,
          onUpdate: () => {
            const t = tl.time()
            dots.forEach((d, i) => d.classList.toggle('is-on', i === 0 || t >= i - 0.2))
          },
        },
      })
      tl.to(fill, { scaleX: 1, duration: steps.length - 1 }, 0)
      steps.forEach((s, i) => {
        if (!i) return
        const p = steps[i - 1]
        const t = i - 1 + 0.35
        tl.to(part(p, 'title'), { yPercent: -115, duration: 0.42, ease: 'power2.inOut' }, t)
          .to([part(p, 'num'), part(p, 'text')], { opacity: 0, y: -22, duration: 0.24 }, t)
          .to(part(s, 'title'), { yPercent: 0, duration: 0.42, ease: 'power2.inOut' }, t + 0.12)
          .fromTo([part(s, 'num'), part(s, 'text')], { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3 }, t + 0.25)
      })
      tl.to({}, { duration: 0.4 })
      return () => {
        sec.classList.remove('is-scene')
        sec.style.height = ''
        ScrollTrigger.removeEventListener('refreshInit', setH)
        gsap.set(steps.flatMap((s) => [part(s, 'title'), part(s, 'num'), part(s, 'text')]), { clearProps: 'all' })
      }
    })

    // ── Projets : les cartes s'empilent ──
    mm.add(SCENE, () => {
      const cards = $$('[data-stack-card]')
      cards.forEach((c, i) => {
        const next = cards[i + 1]
        if (!next) return
        gsap.fromTo(c, { scale: 1, filter: 'brightness(1)' }, {
          scale: 1 - (cards.length - i) * 0.025,
          filter: 'brightness(0.82)',
          ease: 'none',
          scrollTrigger: { trigger: next, start: 'top bottom', end: 'top 140px', scrub: true },
        })
      })
      return () => gsap.set(cards, { clearProps: 'transform,filter' })
    })

    // ── Aperçus : la capture pleine page défile dans sa fenêtre au rythme du scroll ──
    mm.add(MOTION, () => {
      const views = $$('[data-pan]')
      views.forEach((view) => {
        const img = $('img', view)
        if (!img) return
        const dist = () => Math.max(0, img.offsetHeight - view.offsetHeight)
        const card = view.closest('[data-stack-card]')
        const next = card?.nextElementSibling?.matches('[data-stack-card]') ? card.nextElementSibling : null
        gsap.fromTo(
          img,
          { y: 0 },
          {
            y: () => -dist(),
            ease: 'none',
            scrollTrigger: next
              ? { trigger: card, start: 'top 75%', endTrigger: next, end: 'top 40%', scrub: 0.4, invalidateOnRefresh: true }
              : { trigger: view, start: 'top 85%', end: 'bottom top', scrub: 0.4, invalidateOnRefresh: true },
          },
        )
        img.addEventListener('load', () => ScrollTrigger.refresh(), { once: true })
      })
    })

    // ── Bandeau : accélère avec la vitesse du défilement ──
    mm.add(MOTION, () => {
      const tweens = $$('[data-marquee]').map((el) =>
        gsap.to(el, { xPercent: -50, ease: 'none', duration: 40, repeat: -1 }),
      )
      let boost = 0
      const tick = () => {
        const v = Math.abs(window.__lenis?.velocity ?? 0)
        boost += (Math.min(v * 0.25, 6) - boost) * 0.08
        tweens.forEach((t) => t.timeScale(1 + boost))
      }
      gsap.ticker.add(tick)
      return () => {
        gsap.ticker.remove(tick)
        tweens.forEach((t) => t.kill())
      }
    })

    // ── Curseur personnalisé ──
    mm.add(POINTER, () => {
      const dot = $('[data-cursor-dot]')
      const ring = $('[data-cursor-ring]')
      if (!dot || !ring) return
      document.documentElement.classList.add('has-cursor')
      gsap.set([dot, ring], { xPercent: -50, yPercent: -50, opacity: 1 })
      const dx = gsap.quickTo(dot, 'x', { duration: 0.08 })
      const dy = gsap.quickTo(dot, 'y', { duration: 0.08 })
      const rx = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'power3' })
      const ry = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'power3' })
      const move = (e) => {
        dx(e.clientX)
        dy(e.clientY)
        rx(e.clientX)
        ry(e.clientY)
      }
      const over = (e) => {
        const hit = e.target.closest('a, button, [data-magnetic], select, label')
        ring.classList.toggle('is-hover', !!hit)
      }
      const leave = () => gsap.to([dot, ring], { opacity: 0, duration: 0.2 })
      const enter = () => gsap.to([dot, ring], { opacity: 1, duration: 0.2 })
      window.addEventListener('mousemove', move)
      document.addEventListener('mouseover', over)
      document.addEventListener('mouseleave', leave)
      document.addEventListener('mouseenter', enter)
      return () => {
        document.documentElement.classList.remove('has-cursor')
        window.removeEventListener('mousemove', move)
        document.removeEventListener('mouseover', over)
        document.removeEventListener('mouseleave', leave)
        document.removeEventListener('mouseenter', enter)
        gsap.set([dot, ring], { opacity: 0 })
      }
    })

    // ── Boutons magnétiques ──
    mm.add(POINTER, () => {
      const offs = $$('[data-magnetic]').map((el) => {
        const x = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'elastic.out(1, 0.4)' })
        const y = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'elastic.out(1, 0.4)' })
        const move = (e) => {
          const r = el.getBoundingClientRect()
          x((e.clientX - r.left - r.width / 2) * 0.3)
          y((e.clientY - r.top - r.height / 2) * 0.35)
        }
        const out = () => {
          x(0)
          y(0)
        }
        el.addEventListener('mousemove', move)
        el.addEventListener('mouseleave', out)
        return () => {
          el.removeEventListener('mousemove', move)
          el.removeEventListener('mouseleave', out)
        }
      })
      return () => offs.forEach((f) => f())
    })

    // ── Relief 3D sous le curseur ──
    mm.add(POINTER, () => {
      const offs = $$('[data-tilt]').map((el) => {
        gsap.set(el, { transformPerspective: 900 })
        const rx = gsap.quickTo(el, 'rotationX', { duration: 0.5, ease: 'power3' })
        const ry = gsap.quickTo(el, 'rotationY', { duration: 0.5, ease: 'power3' })
        const move = (e) => {
          const r = el.getBoundingClientRect()
          ry(((e.clientX - r.left) / r.width - 0.5) * 8)
          rx(-((e.clientY - r.top) / r.height - 0.5) * 8)
        }
        const out = () => {
          rx(0)
          ry(0)
        }
        el.addEventListener('mousemove', move)
        el.addEventListener('mouseleave', out)
        return () => {
          el.removeEventListener('mousemove', move)
          el.removeEventListener('mouseleave', out)
        }
      })
      return () => offs.forEach((f) => f())
    })

    // ── Halo qui suit le curseur (contact) ──
    mm.add(POINTER, () => {
      const offs = $$('[data-spotlight]').map((el) => {
        const host = el.parentElement
        const move = (e) => {
          const r = el.getBoundingClientRect()
          el.style.setProperty('--sx', `${e.clientX - r.left}px`)
          el.style.setProperty('--sy', `${e.clientY - r.top}px`)
        }
        host.addEventListener('mousemove', move)
        return () => host.removeEventListener('mousemove', move)
      })
      return () => offs.forEach((f) => f())
    })

    // Les polices et images changent les hauteurs : on recalcule une fois tout chargé.
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    document.fonts?.ready.then(refresh)

    return () => {
      window.removeEventListener('load', refresh)
      mm.revert()
    }
  }, [])
}
