/**
 * Último passo do build: um HTML completo por rota, com o <head> da rota e o corpo já
 * renderizado (Google e prévia do WhatsApp leem sem JavaScript). Também grava 404.html,
 * robots.txt e sitemap.xml. Padrão do case erycson-medeiros.
 */
import { readFileSync, writeFileSync, mkdirSync, rmSync, readdirSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(raiz, 'dist')
const distSsr = join(raiz, 'dist-ssr')

/** Domínio final (o site substitui o WordPress em drkelleralves.com.br). SITE_URL troca sem mexer aqui. */
const BASE_URL = (process.env.SITE_URL ?? 'https://drkelleralves.com.br').replace(/\/$/, '')
/** Imagem de prévia: até o domínio apontar para a Vercel, use OG_BASE_URL com o endereço *.vercel.app. */
const OG_BASE_URL = (process.env.OG_BASE_URL ?? BASE_URL).replace(/\/$/, '')

const { render, jsonLd, PAGINAS, NAO_ENCONTRADA } = await import(pathToFileURL(resolve(distSsr, 'entry-server.js')).href)
const base = readFileSync(join(dist, 'index.html'), 'utf8')

const VAZIO = '<div id="root"></div>'
if (!base.includes(VAZIO)) throw new Error(`${VAZIO} não encontrado em dist/index.html`)

// Fontes principais em preload, para o título não trocar de fonte com a página visível.
const assets = readdirSync(join(dist, 'assets'))
const preload = [/^newsreader-latin-opsz-normal-.*\.woff2$/, /^geist-latin-wght-normal-.*\.woff2$/]
  .map((re) => assets.find((f) => re.test(f)))
  .filter(Boolean)
  .map((f) => `<link rel="preload" as="font" type="font/woff2" href="/assets/${f}" crossorigin />`)
  .join('\n    ')

const escapar = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')
const urlDa = (rota) => (rota === '/' ? `${BASE_URL}/` : `${BASE_URL}${rota}`)

function head(p, naoEncontrada = false) {
  const indexar = p.indexar !== false
  const og = `${OG_BASE_URL}/img/og.jpg`
  const m = [
    `<title>${escapar(p.titulo)}</title>`,
    `<meta name="description" content="${escapar(p.descricao)}" />`,
    indexar
      ? '<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />'
      : '<meta name="robots" content="noindex, follow" />',
  ]
  if (indexar) m.push(`<link rel="canonical" href="${urlDa(p.rota)}" />`)
  m.push(
    '<meta property="og:type" content="website" />',
    '<meta property="og:locale" content="pt_BR" />',
    '<meta property="og:site_name" content="Dr. Keller Alves" />',
    `<meta property="og:title" content="${escapar(p.titulo)}" />`,
    `<meta property="og:description" content="${escapar(p.descricao)}" />`,
    `<meta property="og:image" content="${og}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta name="twitter:card" content="summary_large_image" />',
  )
  if (!naoEncontrada) m.push(`<meta property="og:url" content="${urlDa(p.rota)}" />`)
  if (indexar) m.push(`<script type="application/ld+json">${jsonLd(p.rota, BASE_URL)}</script>`)
  return m.join('\n    ')
}

function montar(p, naoEncontrada = false) {
  return base
    .replace(/<title>[\s\S]*?<\/title>\s*/, '')
    .replace(/<meta\s+name="description"[^>]*>\s*/, '')
    .replace('</head>', `  ${preload}\n    ${head(p, naoEncontrada)}\n  </head>`)
    .replace(VAZIO, `<div id="root">${render(naoEncontrada ? '/404-nao-existe' : p.rota)}</div>`)
}

for (const p of PAGINAS) {
  const arquivo = p.rota === '/' ? join(dist, 'index.html') : join(dist, `${p.rota.slice(1)}.html`)
  mkdirSync(dirname(arquivo), { recursive: true })
  writeFileSync(arquivo, montar(p))
  console.log(`gerado: ${arquivo.slice(raiz.length + 1)}`)
}
writeFileSync(join(dist, '404.html'), montar(NAO_ENCONTRADA, true))

writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${BASE_URL}/sitemap.xml\n`)
const hoje = new Date().toISOString().slice(0, 10)
const urls = PAGINAS.filter((p) => p.indexar !== false)
  .map((p) => `  <url><loc>${urlDa(p.rota)}</loc><lastmod>${hoje}</lastmod></url>`)
  .join('\n')
writeFileSync(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
)
console.log('gerado: 404.html, robots.txt, sitemap.xml')

rmSync(distSsr, { recursive: true, force: true })
