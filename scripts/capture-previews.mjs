// Génère une capture pleine page de chaque projet en ligne dans public/projects/.
//
// Installation (une seule fois) :
//   npm install --save-dev playwright
//   npx playwright install chromium
// Lancement (tous les sites, ou seulement certains) :
//   node scripts/capture-previews.mjs
//   node scripts/capture-previews.mjs glamshop nahfik
//
// Ensuite, dans src/data/content.js, mets image: "/projects/<id>.jpg" sur chaque projet.

import { chromium } from 'playwright'
import { mkdir } from 'node:fs/promises'

const sites = [
  // path : page à capturer si l'accueil est un écran de connexion (ex. '/landing')
  { id: 'xaalis', url: 'https://xaalis-front.vercel.app/' },
  { id: 'maurigp', url: 'https://mauri-gp.vercel.app' },
  { id: 'glamshop', url: 'https://glamshop.vercel.app/' },
  { id: 'nahfik', url: 'https://nahfik.vercel.app/' },
]

const MAX_HEIGHT = 5000 // au-delà, l'image devient lourde pour peu de gain
const only = process.argv.slice(2)

await mkdir('public/projects', { recursive: true })
const browser = await chromium.launch()

for (const { id, url } of sites.filter((s) => !only.length || only.includes(s.id))) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } })
  try {
    // 1. On attend le chargement de la page, pas un réseau totalement calme
    //    (les sites avec une API sur Render ou une connexion permanente ne le sont jamais).
    await page.goto(url, { waitUntil: 'load', timeout: 90000 })
    await page.waitForLoadState('networkidle', { timeout: 20000 }).catch(() => {})
    // Laisse le temps à une API qui se réveille de renvoyer les données.
    await page.waitForTimeout(6000)

    // 2. Si la page défile dans un bloc intérieur (hauteur fixe + overflow),
    //    on « déplie » ce bloc pour que la capture contienne toute la page.
    await page.evaluate(() => {
      for (const el of [document.documentElement, document.body, document.getElementById('root')]) {
        if (!el) continue
        el.style.height = 'auto'
        el.style.maxHeight = 'none'
        el.style.overflow = 'visible'
      }
      for (const el of document.querySelectorAll('*')) {
        const cs = getComputedStyle(el)
        if (/(auto|scroll)/.test(cs.overflowY) && el.scrollHeight > el.clientHeight + 50) {
          el.style.height = 'auto'
          el.style.maxHeight = 'none'
          el.style.overflowY = 'visible'
        }
      }
    })

    // 3. Fait défiler pour charger les images et déclencher les animations d'apparition.
    await page.evaluate(async () => {
      const h = () => document.documentElement.scrollHeight
      for (let y = 0; y < h(); y += 500) {
        window.scrollTo(0, y)
        await new Promise((r) => setTimeout(r, 200))
      }
      window.scrollTo(0, 0)
    })
    await page.waitForTimeout(1500)

    const height = await page.evaluate(() => document.documentElement.scrollHeight)
    await page.screenshot({
      path: `public/projects/${id}.jpg`,
      type: 'jpeg',
      quality: 78,
      fullPage: true,
      clip: { x: 0, y: 0, width: 1280, height: Math.min(height, MAX_HEIGHT) },
    })
    console.log(`✓ ${id} (${Math.min(height, MAX_HEIGHT)} px)${height <= 820 ? '  ← page courte : écran de connexion ?' : ''}`)
  } catch (e) {
    console.error(`✗ ${id} : ${e.message.split('\n')[0]}`)
  } finally {
    await page.close()
  }
}

await browser.close()