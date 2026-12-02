// Render uses a separate backend origin; same-origin Vercel remains supported.
export async function submitContact(data) {
  const res = await fetch(`${(import.meta.env.VITE_CONTACT_API_URL || '').replace(/\/$/, '')}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: data.name,
      email: data.email,
      phone: data.phone || undefined,
      company: data.company || undefined,
      budget: data.budget || undefined,
      timeline: data.timeline || undefined,
      message: data.message,
    }),
  })

  const body = await res.json().catch(() => ({}))
  if (!res.ok || body?.ok !== true) {
    throw new Error(body?.error ?? `Submission failed (${res.status})`)
  }
}
