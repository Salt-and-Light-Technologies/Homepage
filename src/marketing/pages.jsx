import { Link, useParams } from 'react-router-dom'
import { email, process, services, solutions, tagline } from './content'
import { Button, ClientLogos, CTA, Eyebrow, Hero, Icon, Testimonials } from './layout'

const government = solutions.find(item => item.image === 'government')
const governmentPath = `/solutions/${government.slug}`
const featuredSolutions = solutions.filter(item => item.featured)
const solutionsByGoal = solutions.filter(item => !item.featured)

function Art({ image, className = '' }) {
  return <img className={className} src={`/rebrand/${image}.jpg`} width="1000" height="570" loading="lazy" decoding="async" alt="" />
}

function Steps({ items = process }) {
  return <ol className="sl-grid sl-steps">{items.map(([name, detail, icon]) => <li key={name} className="sl-card">
    <Icon name={icon} /><h3>{name}</h3><p>{detail}</p>
  </li>)}</ol>
}

function AbstractStack() {
  return <div className="sl-stack" aria-hidden="true">
    {['cloud', 'code', 'shield', 'layers'].map(icon => <div className="sl-stack-layer" key={icon}><Icon name={icon} /></div>)}
  </div>
}

function ServiceList() {
  return <ul className="sl-service-list">{services.map(({ slug, title, icon }) => <li key={slug}>
    <Link to={`/services/${slug}`}><Icon name={icon} /><span>{title}</span><Icon /></Link>
  </li>)}</ul>
}

function FeatureCards({ items }) {
  return <ul className="sl-grid sl-feature-cards">{items.map(item => <li key={item.slug}>
    <Link className="sl-feature" to={`/solutions/${item.slug}`}>
      <Art image={item.cardImage ?? item.image} />
      <div><h3>{item.title}</h3><p>{item.description}</p><span>Explore solution <Icon /></span></div>
    </Link>
  </li>)}</ul>
}

export function Home() {
  return <>
    <Hero home label="IT consulting & technology solutions" title={<>Technology that moves your business <em>forward.</em></>} description="Full-service IT consulting based in St. Louis, serving organizations nationwide." image="gateway-arch-dusk">
      <Button>Let’s Talk</Button><Button secondary to="#how-we-help">See how we help</Button>
    </Hero>

    <section id="how-we-help" className="sl-statement sl-wrap">
      <Eyebrow>The bigger picture</Eyebrow>
      <h2>More than IT.<br /><em>A strategic partner.</em></h2>
      <p>Plan, build, and support the technology your organization relies on.</p>
    </section>
    <section className="sl-section sl-arc sl-home-process">
      <div className="sl-wrap sl-centered">
        <Eyebrow>How we work</Eyebrow><h2>A clear path forward.</h2><Steps />
      </div>
    </section>
    <section id="services" className="sl-section sl-home-capabilities">
      <div className="sl-wrap sl-capabilities">
        <div><Eyebrow>Our capabilities</Eyebrow><h2>Strategic solutions across your technology stack.</h2><Button secondary to="/services">Explore all services</Button></div>
        <AbstractStack />
        <ServiceList />
      </div>
    </section>
    <section className="sl-section sl-wrap">
      <div className="sl-section-heading"><div><Eyebrow>Featured solutions</Eyebrow><h2>Start with the challenge.</h2></div><Button secondary to="/solutions">View all solutions</Button></div>
      <FeatureCards items={featuredSolutions} />
    </section>
    <ClientLogos /><Testimonials />
    <CTA id="contact" description={tagline} />
  </>
}

export function Services() {
  return <>
    <Hero art label="Our services" title={<>End-to-end IT consulting and <em>technology solutions.</em></>} description="From strategy and procurement through implementation and ongoing support, we help you make technology work for your organization." image="services">
      <Button>Start a conversation</Button><Button secondary to="#service-directory">Explore services</Button>
    </Hero>
    <section id="service-directory" className="sl-section sl-wrap sl-directory" aria-labelledby="sl-services-heading">
      <div className="sl-section-heading"><h2 id="sl-services-heading">Explore our services</h2></div>
      <ul className="sl-grid sl-service-cards">{services.map(item => <li key={item.slug}>
        <Link className="sl-card sl-service-card" to={`/services/${item.slug}`}>
          <div className="sl-card-art"><Art image={item.image} /><Icon name={item.icon} /></div>
          <div className="sl-card-copy"><h3>{item.title}</h3><p>{item.description}</p><span>Explore service <Icon /></span></div>
        </Link>
      </li>)}</ul>
    </section>
    <CTA title="Let’s build the right solution together." />
  </>
}

export function Solutions() {
  return <>
    <Hero art label="Solutions" title={<>Technology solutions for <em>real business challenges.</em></>} description="Improve how you operate, serve customers, and deliver essential services with technology built around the work itself." image="solutions">
      <Button to="#solution-directory">Explore solutions</Button>
    </Hero>
    <section id="solution-directory" className="sl-section sl-wrap sl-directory">
      <h2>Explore by business goal</h2>
      <ul className="sl-solution-directory">{solutionsByGoal.map(item => <li key={item.slug}><Link className="sl-card" to={`/solutions/${item.slug}`}><Icon name={item.icon} /><span>{item.title}</span><Icon /></Link></li>)}</ul>
    </section>
    <section className="sl-section sl-band"><div className="sl-wrap">
      <Eyebrow>Featured solutions</Eyebrow><h2>Solving real business challenges.</h2><FeatureCards items={featuredSolutions} />
    </div></section>
    <CTA />
  </>
}

export function Detail({ type }) {
  const { slug } = useParams()
  const isService = type === 'services'
  const entry = (isService ? services : solutions).find(item => item.slug === slug.toLowerCase())
  if (!entry) return <NotFound />
  const titleParts = entry.title.split(' ')
  const accent = titleParts.pop()
  const title = <>{titleParts.join(' ')} {titleParts.length ? <em>{accent}</em> : accent}</>
  const related = isService ? solutions.filter(item => entry.related.includes(item.slug)) : services.filter(item => item.related.includes(entry.slug))

  const projectPath = `/contact?interest=${entry.slug}`

  return <>
    <Hero art={isService || Boolean(entry.examples)} label={isService ? 'IT services' : 'Technology solutions'} title={title} description={entry.description} image={entry.image} back={[isService ? 'All services' : 'All solutions', `/${type}`]}>
      <Button to={projectPath}>{entry === government ? 'Discuss your initiative' : 'Discuss your project'}</Button>
    </Hero>
    {entry.industries && <section aria-label="Capabilities at a glance" className="sl-capability-rail">
      <ul className="sl-wrap">{entry.capabilities.map(([name]) => <li key={name}><Icon name={entry.icon} />{name}</li>)}</ul>
    </section>}
    <section className="sl-section sl-band">
      <div className="sl-wrap sl-split sl-overview"><h2>{isService ? 'Service' : 'Solution'} <em>overview</em></h2><p>{entry.overview}</p></div>
    </section>
    {entry.examples && <section className="sl-section sl-story-section sl-arc">
      <div className="sl-wrap sl-centered"><Eyebrow>Our approach</Eyebrow><h2>From idea to <em>impact.</em></h2><Steps /></div>
    </section>}
    <section className="sl-section sl-wrap">
      <Eyebrow>{isService ? 'What we deliver' : 'Key capabilities'}</Eyebrow><h2>How we can help</h2>
      <ul className="sl-grid sl-detail-cards">{entry.capabilities.map(([title, description]) => <li className="sl-card" key={title}><Icon name={entry.icon} /><h3>{title}</h3><p>{description}</p></li>)}</ul>
      {entry.examples && <ul className="sl-grid sl-example-cards">{entry.examples.map(([image, label]) => <li key={image} className="sl-card"><Art image={image} /><h3>{label}</h3></li>)}</ul>}
    </section>
    <section className="sl-section sl-band">
      <div className="sl-wrap sl-split sl-overview"><div><Eyebrow>What we work toward</Eyebrow><h2>The <em>outcome</em></h2></div><p>{entry.outcomes}</p></div>
    </section>
    {entry.industries && <section className="sl-section sl-wrap"><h2>Where it fits</h2><ul className="sl-tag-list">{entry.industries.map(industry => <li key={industry}>{industry}</li>)}</ul></section>}
    {isService && !entry.examples && <section className="sl-section sl-wrap sl-centered"><Eyebrow>Our approach</Eyebrow><h2>From discovery to delivery.</h2><Steps /></section>}
    {related.length > 0 && <section className="sl-section sl-wrap">
      <h2>{isService ? 'Related solutions' : 'Related services'}</h2>
      <ul className="sl-related">{related.map(item => <li key={item.slug}><Link to={`/${isService ? 'solutions' : 'services'}/${item.slug}`}>{item.title} <Icon /></Link></li>)}</ul>
    </section>}
    <CTA to={projectPath} />
  </>
}

export function About() {
  return <>
    <Hero label="About us" title={<>Purpose-driven <em>technology consulting.</em></>} description="We help organizations plan, build, and support the technology they depend on." image="gateway-arch-dusk">
      <Button secondary to="#our-story">Our story</Button>
    </Hero>
    <section id="our-story" className="sl-section sl-wrap sl-split sl-story">
      <Art image="office" /><div><Eyebrow>Our story</Eyebrow><h2>Built in St. Louis.<br /><em>Working nationwide.</em></h2>
      <p>Salt and Light Technologies started with a focus on building software. As the needs around that work grew, so did our scope: strategy, procurement, infrastructure, security, data, and ongoing support.</p>
      <p>Today we bring those disciplines together as a full-service IT consulting firm for businesses, educational institutions, and public-sector organizations.</p></div>
    </section>
    <section className="sl-section sl-band"><div className="sl-wrap sl-split sl-overview">
      <div><Eyebrow>Our mission</Eyebrow><h2>Help organizations do better work with technology.</h2></div>
      <p>We connect technology decisions to the work people do every day, from the systems a team uses internally to the digital services an organization provides to the public.</p>
    </div></section>
    <section className="sl-section sl-wrap sl-centered sl-values">
      <Eyebrow>Our values</Eyebrow><h2>The principles that guide us.</h2>
      <Steps items={ [['Partnership', 'Work alongside the people who will use and support the solution.', 'people'], ['Integrity', 'Communicate tradeoffs clearly and follow through on commitments.', 'shield'], ['Practical innovation', 'Use new tools where they solve a problem and can be supported.', 'compass']] } />
    </section>
    <CTA description={tagline} />
  </>
}

export function Industries() {
  const sectors = [
    ['Small & mid-sized businesses', 'Set priorities, improve day-to-day operations, and build a technology plan your team can sustain.', 'chart'],
    ['Enterprise organizations', 'Modernize complex systems and connect teams across established environments.', 'layers'],
    ['Education', 'Support the systems and digital services students, staff, and administrators rely on.', 'people'],
  ]
  return <>
    <Hero label="Industries" title={<>Technology for the work <em>you do.</em></>} description="We work with businesses, institutions, and government organizations to solve problems in the context of their operations." image="government"><Button>Talk to our team</Button></Hero>
    <section className="sl-section sl-wrap"><h2>Who we work with</h2><Steps items={sectors} /></section>
    <section className="sl-section sl-band"><div className="sl-wrap sl-split sl-story">
      <Art image="government" /><div><Eyebrow>Government contracting</Eyebrow><h2>Public-sector modernization</h2><p>{government.overview}</p><Button secondary to={governmentPath}>Explore government solutions</Button></div>
    </div></section>
    <CTA />
  </>
}

export function NotFound() {
  return <section className="sl-section sl-wrap"><Eyebrow>Page not found</Eyebrow><h1>Let’s get you back on track.</h1><p>Explore our IT consulting services or return to the homepage.</p><div className="sl-actions"><Button to="/">Go to homepage</Button><Button secondary to="/services">Explore services</Button></div></section>
}
