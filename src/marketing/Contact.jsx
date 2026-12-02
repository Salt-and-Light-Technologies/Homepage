import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import useContactForm from '../hooks/useContactForm'
import { submitContact } from '../lib/submitContact'
import { email, services, solutions } from './content'
import { Button, Eyebrow, Hero, Icon } from './layout'

const fields = [
  { name: 'name', label: 'Full name', autoComplete: 'name', maxLength: 120, required: true },
  { name: 'company', label: 'Company or organization', autoComplete: 'organization', maxLength: 200 },
  { name: 'email', label: 'Email address', type: 'email', autoComplete: 'email', maxLength: 254, required: true },
  { name: 'phone', label: 'Phone number', type: 'tel', autoComplete: 'tel', maxLength: 200 },
]

const nextSteps = [
  ['We connect', 'We discuss your goals, current environment, and timing.'],
  ['We explore', 'We identify which services and options fit your needs.'],
  ['We propose next steps', 'We outline a practical way to move forward.'],
]
const options = [...services, ...solutions]

function InquiryForm() {
  const [params] = useSearchParams()
  const requestedSlug = params.get('interest')
  const [interest, setInterest] = useState('')
  const [publicSector, setPublicSector] = useState(false)

  useEffect(() => {
    setInterest(options.some(option => option.slug === requestedSlug) ? requestedSlug : '')
  }, [requestedSlug])

  const form = useContactForm({
    onSubmit(data) {
      const selected = options.find(option => option.slug === interest)
      const context = [selected && `Interested in: ${selected.title}`, publicSector && 'Government contracting inquiry'].filter(Boolean)
      return submitContact({ ...data, message: [...context, data.message.trim()].join('\n\n') })
    },
  })
  const status = useRef(null)
  const formElement = useRef(null)
  const previousErrors = useRef(form.errors)

  useEffect(() => {
    if (form.success) status.current?.focus()
  }, [form.success])

  useEffect(() => {
    const invalid = Object.keys(form.errors).find(key => form.errors[key] && !previousErrors.current[key])
    previousErrors.current = form.errors
    if (invalid) formElement.current?.elements.namedItem(invalid)?.focus()
  }, [form.errors])

  if (form.success) return <div className="sl-form" role="status" tabIndex={-1} ref={status}>
    <h2>Thanks for reaching out.</h2><p>Your inquiry was sent. We’ll reply to the email address you provided.</p>
    <button className="sl-button sl-button-secondary" type="button" onClick={() => { setInterest(''); setPublicSector(false); form.reset() }}>Send another inquiry</button>
  </div>

  return <form className="sl-form" method="post" ref={formElement} onSubmit={form.handleSubmit} aria-labelledby="sl-form-title" aria-busy={form.isSubmitting}>
    <h2 id="sl-form-title">Tell us about your project</h2>
    <p>Fields marked with an asterisk are required.</p>
    <div className="sl-fields">
      {fields.map(({ label, ...field }) => <label key={field.name}>
        <span>{label}{field.required ? ' *' : ''}</span>
        <input {...field} value={form.formData[field.name]} onChange={form.handleChange}
          aria-invalid={Boolean(form.errors[field.name])} aria-describedby={form.errors[field.name] ? `sl-error-${field.name}` : undefined} />
        {form.errors[field.name] && <span className="sl-error" id={`sl-error-${field.name}`}>{form.errors[field.name]}</span>}
      </label>)}
    </div>
    <label><span>Service or solution</span>
      <select value={interest} onChange={event => setInterest(event.target.value)}>
        <option value="">Select an area of interest</option>
        <optgroup label="Services">{services.map(item => <option key={item.slug} value={item.slug}>{item.title}</option>)}</optgroup>
        <optgroup label="Solutions">{solutions.map(item => <option key={item.slug} value={item.slug}>{item.title}</option>)}</optgroup>
      </select>
    </label>
    <label><span>What would you like to accomplish? *</span>
      <textarea name="message" required minLength={20} maxLength={2800} rows={5} value={form.formData.message} onChange={form.handleChange}
        aria-invalid={Boolean(form.errors.message)} aria-describedby={form.errors.message ? 'sl-error-message' : undefined} />
      {form.errors.message && <span className="sl-error" id="sl-error-message">{form.errors.message}</span>}
    </label>
    <label className="sl-checkbox"><input type="checkbox" checked={publicSector} onChange={event => setPublicSector(event.target.checked)} /><span>I’m interested in government contracting.</span></label>
    {form.submitError && <p className="sl-error" role="alert">{form.submitError}</p>}
    <button className="sl-button" type="submit" disabled={form.isSubmitting}>{form.isSubmitting ? 'Sending…' : 'Submit inquiry'}<Icon /></button>
  </form>
}

export default function Contact() {
  return <>
    <Hero label="Contact us" title={<>Let’s build <em>what’s next.</em></>} description="Tell us about your goals, challenges, or upcoming initiative." image="gateway-arch-dusk"><Button to="#inquiry">Start a conversation</Button></Hero>
    <section id="inquiry" className="sl-section sl-wrap sl-contact">
      <div><h2>Talk to our team</h2><p>Start with the problem you’re trying to solve. We’ll talk through what a project could look like.</p>
        <ul className="sl-contact-list">
          <li><Icon name="mail" /><div><h3>Email us</h3><a href={`mailto:${email}`}>{email}</a></div></li>
          <li><Icon name="pin" /><div><h3>Based in St. Louis, Missouri</h3><p>Serving businesses and public-sector organizations nationwide.</p></div></li>
        </ul>
      </div>
      <InquiryForm />
    </section>
    <section className="sl-section sl-band"><div className="sl-wrap">
      <Eyebrow>What happens next</Eyebrow><h2>A simple, focused process.</h2>
      <ol className="sl-grid sl-steps">{nextSteps.map(([title, description], index) => <li key={title} className="sl-card"><span className="sl-step-number" aria-hidden="true">0{index + 1}</span><h3>{title}</h3><p>{description}</p></li>)}</ol>
    </div></section>
  </>
}
