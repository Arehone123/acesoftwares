// Generates public/sitemap.xml from the site's routes and data, so search engines can find every page.
// Runs automatically before `npm run dev` and `npm run build`. Keep the static list in step with src/App.jsx.
import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { apps } from '../src/data/apps.js'
import { workflows } from '../src/data/workflows.js'
import { solutions } from '../src/data/solutions.js'

const SITE = 'https://acesoftwares.tech'

const pages = [
  ['/', '1.0'],
  ['/workflows', '0.9'],
  ['/products', '0.9'],
  ['/ai-agents', '0.9'],
  ['/pricing', '0.8'],
  ['/integrations', '0.7'],
  ['/events', '0.7'],
  ['/stories', '0.7'],
  ['/contact', '0.7'],
  ...solutions.map((s) => [`/solutions/${s.id}`, '0.8']),
  ...apps.map((a) => [`/products/${a.id}`, '0.6']),
  ...workflows.map((w) => [`/workflows/${w.slug}`, '0.6']),
]

const urls = [...new Map(pages).entries()]
  .map(([path, priority]) => `  <url>\n    <loc>${SITE}${path}</loc>\n    <priority>${priority}</priority>\n  </url>`)
  .join('\n')

const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`

writeFileSync(fileURLToPath(new URL('../public/sitemap.xml', import.meta.url)), xml)
console.log(`sitemap.xml: ${pages.length} URLs`)
