import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { resolve, join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]))
}

const dist = resolve('dist')
const temp = await mkdtemp(resolve('.prerender-'))

try {
  await build({ build: { ssr: 'src/marketing/prerender.jsx', outDir: temp, copyPublicDir: false } })
  const { marketingPages, origin, organization, pageHead, renderPage } = await import(pathToFileURL(join(temp, 'prerender.js')))
  const template = await readFile(join(dist, 'index.html'), 'utf8')
  if (!template.includes('<!-- page-head -->') || !template.includes('<div id="root"></div>')) {
    throw new Error('The HTML template is missing a prerender marker.')
  }

  await writeFile(join(dist, 'fallback.html'), template.replace('<!-- page-head -->', '<title>Salt and Light Technologies</title>'))
  for (const pathname of Object.keys(marketingPages)) {
    const head = pageHead(pathname)
    const tags = [
      `<title>${escapeHtml(head.title)}</title>`,
      `<meta name="description" content="${escapeHtml(head.description)}" />`,
      `<link rel="canonical" href="${head.url}" />`,
      '<meta property="og:type" content="website" />',
      `<meta property="og:title" content="${escapeHtml(head.title)}" />`,
      `<meta property="og:description" content="${escapeHtml(head.description)}" />`,
      `<meta property="og:url" content="${head.url}" />`,
      `<meta property="og:image" content="${head.image}" />`,
    ]
    if (pathname === '/') tags.push(`<script type="application/ld+json">${JSON.stringify(organization).replace(/</g, '\\u003c')}</script>`)
    const directory = join(dist, pathname)
    await mkdir(directory, { recursive: true })
    const html = template
      .replace('<!-- page-head -->', () => tags.join('\n    '))
      .replace('<div id="root"></div>', () => `<div id="root" data-page="${pathname}">${renderPage(pathname)}</div>`)
    await writeFile(join(directory, 'index.html'), html)
    if (pathname !== '/') await writeFile(join(dist, `${pathname}.html`), html)
  }

  const urls = Object.keys(marketingPages).map(path => `  <url><loc>${origin}${path}</loc></url>`)
  await writeFile(join(dist, 'sitemap.xml'), ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...urls, '</urlset>', ''].join('\n'))
  await writeFile(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /admin/\nSitemap: ${origin}/sitemap.xml\n`)
} finally {
  await rm(temp, { recursive: true, force: true })
}
