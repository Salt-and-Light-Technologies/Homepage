import { Suspense } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server.js'
import { company, marketingPages, origin } from './content'
import { pageHead } from './layout'
import Marketing from './Marketing'

export { marketingPages, origin, pageHead }

export function renderPage(pathname) {
  return renderToString(<StaticRouter location={pathname}><Suspense><Marketing /></Suspense></StaticRouter>)
}

export const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: company,
  url: origin,
  logo: `${origin}/rebrand/logo.png`,
  location: { '@type': 'Place', name: 'St. Louis, Missouri' },
  areaServed: { '@type': 'Country', name: 'United States' },
}
