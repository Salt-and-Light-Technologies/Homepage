import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { clientLogos, company, email, marketingPages, nav, origin, tagline, testimonials } from './content'

const icons = {
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  search: 'M21 21l-5-5M18 11a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z',
  layers: 'm12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5',
  compass: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM15.5 8.5l-2 5-5 2 2-5 5-2Z',
  code: 'm8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18',
  cart: 'M2 4h3l3 12h11l3-9H6m4 13h.01m8 0h.01',
  cloud: 'M7 18a4 4 0 1 1 .3-8A5.5 5.5 0 0 1 18 11a3.5 3.5 0 0 1-.5 7Z',
  shield: 'M12 22s7-3 7-10V5l-7-3-7 3v7c0 7 7 10 7 10Zm-3-10 2 2 4-4',
  chart: 'M3 3v18h18M7 16l5-5 4 2 5-7m-5 0h5v5',
  people: 'M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m16 0v-2a4 4 0 0 0-3-4m-3-7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm3-4a4 4 0 0 1 0 8',
  building: 'M2 21h20M4 8l8-5 8 5H4Zm2 3v7m6-7v7m6-7v7',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
  pin: 'M19 10c0 5-7 11-7 11s-7-6-7-11a7 7 0 1 1 14 0Zm-5 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
}

export function Icon({ name = 'arrow' }) {
  return <svg className="sl-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icons[name]} /></svg>
}

export function Logo() {
  return <Link to="/" className="sl-brand"><img src="/rebrand/logo.png" width="176" height="88" alt={company} /></Link>
}

export function Button({ to = '/contact', children, secondary = false }) {
  const className = `sl-button${secondary ? ' sl-button-secondary' : ''}`
  const content = <>{children}<Icon /></>
  return to.startsWith('#') ? <a href={to} className={className}>{content}</a> : <Link to={to} className={className}>{content}</Link>
}

function Header() {
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])

  function onKeyDown(event) {
    if (event.key === 'Escape' && open) {
      setOpen(false)
      toggle.current?.focus()
    }
  }

  return <header className="sl-header" onKeyDown={onKeyDown}>
    <div className="sl-wrap sl-header-inner">
      <Logo />
      <button type="button" className="sl-menu-toggle" ref={toggle} aria-expanded={open} aria-controls="sl-nav" onClick={() => setOpen(!open)}>{open ? 'Close menu' : 'Menu'}<span aria-hidden="true">{open ? '×' : '☰'}</span></button>
      <nav className={open ? 'sl-nav is-open' : 'sl-nav'} id="sl-nav" aria-label="Main navigation">
        {nav.map(([label, path]) => <NavLink key={path} to={path} onClick={() => setOpen(false)}>{label}</NavLink>)}
        <NavLink to="/contact" className="sl-button" onClick={() => setOpen(false)}>Let’s Talk <Icon /></NavLink>
      </nav>
    </div>
  </header>
}

function Footer() {
  return <footer className="sl-footer"><div className="sl-wrap">
    <div className="sl-footer-grid">
      <div><Logo /><p>{tagline}</p><p>St. Louis, Missouri · Serving clients nationwide</p></div>
      <nav aria-label="Footer navigation"><h2>Explore</h2>{nav.map(([label, path]) => <Link key={path} to={path}>{label}</Link>)}</nav>
      <div><h2>Get in touch</h2><Link to="/contact">Start a conversation</Link><a href={`mailto:${email}`}>{email}</a><Link to="/solutions/government-digital-modernization">Government contracting</Link></div>
    </div>
    <div className="sl-footer-bottom"><small>© {company}</small><Link to="/privacy">Privacy</Link><Link to="/terms">Terms</Link></div>
  </div></footer>
}

const refreshedHeroes = new Set(['government', 'solutions', 'security', 'cloud-modernization', 'applications', 'inventory'])

function heroSource(image) {
  return `/rebrand/${refreshedHeroes.has(image) ? 'hero/' : ''}${image}.jpg`
}

export function pageHead(pathname) {
  const page = marketingPages[pathname]
  return {
    title: page ? `${page.title} | ${company}` : `Page not found | ${company}`,
    description: page?.description || 'Find technology services and solutions from Salt and Light Technologies.',
    url: page ? `${origin}${pathname}` : null,
    image: page ? `${origin}${heroSource(page.image)}` : null,
  }
}

function usePageHead(pathname) {
  useEffect(() => {
    const head = pageHead(pathname)
    const previousTitle = document.title
    document.title = head.title
    const fields = [
      ['name', 'description', head.description],
      ['name', 'robots', head.url ? null : 'noindex'],
      ['property', 'og:title', head.title],
      ['property', 'og:description', head.description],
      ['property', 'og:url', head.url],
      ['property', 'og:image', head.image],
    ]
    const previous = fields.map(([attribute, key, value]) => {
      const existing = document.head.querySelector(`meta[${attribute}="${key}"]`)
      const oldValue = existing?.content
      if (!value) {
        existing?.remove()
        return () => { if (existing) document.head.append(existing) }
      }
      const tag = existing || document.createElement('meta')
      tag.setAttribute(attribute, key)
      tag.content = value
      if (!existing) document.head.append(tag)
      return () => { if (existing) existing.content = oldValue; else tag.remove() }
    })
    const existingCanonical = document.head.querySelector('link[rel="canonical"]')
    const oldHref = existingCanonical?.href
    const canonical = existingCanonical || document.createElement('link')
    canonical.rel = 'canonical'
    if (head.url) {
      canonical.href = head.url
      if (!existingCanonical) document.head.append(canonical)
    } else canonical.remove()
    return () => {
      if (previousTitle) document.title = previousTitle
      previous.forEach(restore => restore())
      if (existingCanonical) {
        existingCanonical.href = oldHref
        if (!existingCanonical.isConnected) document.head.append(existingCanonical)
      } else canonical.remove()
    }
  }, [pathname])
}

export function SiteLayout({ children }) {
  const { pathname, hash } = useLocation()
  const pagePath = pathname.toLowerCase().replace(/\/+$/, '') || '/'
  const previousPath = useRef(pathname)
  const main = useRef(null)
  usePageHead(pagePath)

  useEffect(() => {
    if (pathname !== previousPath.current && !hash) {
      main.current?.focus({ preventScroll: true })
    }
    previousPath.current = pathname
  }, [pathname, hash])

  return <div className="sl-site">
    <a className="sl-skip" href="#main-content">Skip to content</a>
    <Header />
    <main id="main-content" tabIndex={-1} ref={main}>{children}</main>
    <Footer />
  </div>
}

export function Eyebrow({ children }) {
  return <p className="sl-eyebrow">{children}</p>
}

export function Hero({ label, title, description, image, back, children, home = false, art = false }) {
  const skyline = image === 'gateway-arch-dusk'
  const refreshed = refreshedHeroes.has(image)
  const highResolution = skyline || refreshed
  const mobileSource = refreshed ? `/rebrand/hero/${image}-mobile.jpg` : skyline && '/rebrand/gateway-arch-mobile.jpg'
  const className = ['sl-hero', home && 'sl-hero-home', skyline && 'sl-hero-skyline', art && 'sl-hero-art', refreshed && 'sl-hero-hires'].filter(Boolean).join(' ')

  return <section className={className}>
    <picture className="sl-hero-media" data-subject={refreshed ? image : undefined}>
      {mobileSource && <source media="(max-width: 46rem)" srcSet={mobileSource} />}
      <img src={heroSource(image)} alt="" width={highResolution ? 1536 : 1000} height={highResolution ? 1024 : 600} fetchPriority="high" />
    </picture>
    <div className="sl-wrap sl-hero-inner">
      {back && <Link to={back[1]} className="sl-back">← {back[0]}</Link>}
      <Eyebrow>{label}</Eyebrow>
      <h1>{title}</h1>
      <p className="sl-lead">{description}</p>
      {children && <div className="sl-actions">{children}</div>}
    </div>
  </section>
}

export function CTA({ title = 'Let’s build what’s next.', description = 'Tell us what you’re working on and we’ll talk through where to start.', id, to = '/contact', label = 'Start a conversation' }) {
  return <section id={id} className="sl-cta"><div className="sl-wrap">
    <h2>{title}</h2><p>{description}</p><Button to={to}>{label}</Button>
  </div></section>
}

export function ClientLogos() {
  if (!clientLogos.length) return null
  return <section className="sl-section sl-wrap">
    <h2 id="sl-client-heading">Clients we work with</h2>
    <div className="sl-logo-scroll" tabIndex={0} role="region" aria-labelledby="sl-client-heading">
      <ul>{clientLogos.map(({ name, src }) => <li key={name}><img src={src} alt={name} width="160" height="72" loading="lazy" /></li>)}</ul>
    </div>
  </section>
}

export function Testimonials() {
  if (!testimonials.length) return null
  return <section className="sl-section sl-wrap">
    <h2>What clients say</h2>
    <div className="sl-grid">{testimonials.map(({ quote, attribution }) => <figure key={quote} className="sl-card"><blockquote>{quote}</blockquote><figcaption>{attribution}</figcaption></figure>)}</div>
  </section>
}
