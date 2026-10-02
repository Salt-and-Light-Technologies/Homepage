import { useEffect, useState } from 'react'
import { NavLink, Route, Routes } from 'react-router-dom'
import { decideApproval, getOperations, requestProspector } from '../../lib/admin'
import BlogManager from './BlogManager'

const sections = [['', 'Dashboard'], ['agents', 'Agents'], ['leads', 'Leads'], ['companies', 'Companies'], ['approvals', 'Approvals'], ['activity', 'Activity'], ['blog', 'Blog'], ['settings', 'Settings']]
const button = 'rounded-lg px-4 py-2 bg-[#facd12] text-black text-sm font-semibold disabled:opacity-40'
const field = 'w-full rounded-lg bg-zinc-900 border border-zinc-700 p-3 text-white'
function Panel({ title, children }) {
  return <section className="rounded-xl border border-zinc-800 bg-[#111] p-5 mb-5"><h2 className="font-semibold mb-4">{title}</h2>{children}</section>
}
function Records({ rows, render, empty }) {
  return rows.length ? <ul className="space-y-3">{rows.map(row => <li className="border-b border-zinc-800 pb-3 break-words" key={row.id}>{render(row)}</li>)}</ul> : <p className="text-zinc-400 text-sm">{empty}</p>
}
function Prospector({ data, mutate, busy }) {
  const [industry, setIndustry] = useState('')
  const [location, setLocation] = useState('')
  const [limit, setLimit] = useState(10)
  return <>
    <Panel title="Prospector Agent">
      <p className="text-zinc-400 mb-5">Save a research request for human review. Phase 1 does not research companies, execute agents, or send email. Approval records the decision only.</p>
      <form className="space-y-4 max-w-lg" onSubmit={e => { e.preventDefault(); mutate(() => requestProspector({ industry, location, limit })) }}>
        <label className="block">Industry<input required maxLength={120} className={field} value={industry} onChange={e => setIndustry(e.target.value)} /></label>
        <label className="block">Location<input required maxLength={120} className={field} value={location} onChange={e => setLocation(e.target.value)} /></label>
        <label className="block">Maximum leads<input required type="number" min="1" max="50" step="1" className={field} value={limit} onChange={e => setLimit(e.target.value === '' ? '' : Number(e.target.value))} /></label>
        <button disabled={busy} className={button}>{busy ? 'Saving…' : 'Request review'}</button>
      </form>
    </Panel>
    <Panel title="Agent registry"><Records rows={data.agents} empty="No agents configured." render={a => <><strong>{a.name}</strong><p className="text-sm text-zinc-400">{a.description} · {a.status}</p></>} /></Panel>
    <Panel title="Recent requests"><Records rows={data.runs} empty="No research requests yet." render={r => <><span>{r.input.industry} · {r.input.location}</span><p className="text-sm text-zinc-400">{r.status} · {new Date(r.created_at).toLocaleString()}</p></>} /></Panel>
  </>
}
export default function AdminDashboard({ onLogout }) {
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState(false)
  const [loading, setLoading] = useState(true)
  async function refresh() {
    setLoading(true); setError('')
    try { setData(await getOperations()) }
    catch (err) { setData(null); setError('Operations could not load. Apply the Phase 1 migration and verify access. ' + err.message) }
    finally { setLoading(false) }
  }
  useEffect(() => { refresh() }, [])
  async function mutate(action) {
    setBusy(true); setError(''); setNotice('')
    try { await action(); setNotice('Saved. No agent execution or email was triggered.'); await refresh() }
    catch (err) { setError(err.message) }
    finally { setBusy(false) }
  }
  const pending = data?.approvals.filter(a => a.status === 'pending') ?? []
  const content = loading ? <p role="status">Loading operations…</p> : !data ? <p className="text-zinc-400">Operations are unavailable. Blog management remains accessible from the navigation.</p> : <Routes>
    <Route index element={<>
      <h1 className="text-3xl font-bold mb-6">Operations dashboard</h1>
      <div className="grid sm:grid-cols-3 gap-4 mb-6">{[['Agents', data.agents.length], ['Pending reviews (latest 100)', pending.length], ['Recent requests (latest 30)', data.runs.length]].map(([label, value]) => <Panel key={label} title={label}><p className="text-3xl text-[#facd12]">{value}</p></Panel>)}</div>
      <Panel title="Phase 1 · Human review"><p className="text-zinc-400">Prospector requests and approval decisions are stored with an activity trail. Research execution, campaigns, website auditing, and outreach are future phases.</p></Panel>
    </>} />
    <Route path="agents" element={<Prospector data={data} mutate={mutate} busy={busy} />} />
    <Route path="leads" element={<Panel title="Leads"><Records rows={data.leads} empty="No leads yet. Research execution will populate this in a future phase." render={r => <>{r.name}<p className="text-zinc-400 text-sm">{r.status}</p></>} /></Panel>} />
    <Route path="companies" element={<Panel title="Companies"><Records rows={data.companies} empty="No companies yet." render={r => <>{r.name}<p className="text-zinc-400 text-sm">{r.website || 'Website not provided'}</p></>} /></Panel>} />
    <Route path="approvals" element={<Panel title="Approvals"><p className="text-zinc-400 mb-4">Decisions do not execute requests or authorize email sending.</p><Records rows={data.approvals} empty="No requests to review." render={a => <><p className="font-medium">{a.summary}</p><p className="text-sm text-zinc-400 mb-3">{a.status}</p>{a.status === 'pending' && <div className="flex gap-3"><button className={button} disabled={busy} onClick={() => mutate(() => decideApproval(a.id, 'approved'))}>Approve</button><button className="px-4 py-2 border border-zinc-600 rounded-lg disabled:opacity-40" disabled={busy} onClick={() => mutate(() => decideApproval(a.id, 'rejected'))}>Reject</button></div>}</>} /></Panel>} />
    <Route path="activity" element={<Panel title="Activity · Latest 50 events"><Records rows={data.activity} empty="No activity recorded yet." render={r => <><p>{r.action} · {r.entity_type}</p><p className="text-sm text-zinc-400">{new Date(r.created_at).toLocaleString()} · {r.actor_id || 'Database owner / system'} · {r.entity_id}</p></>} /></Panel>} />
    <Route path="settings" element={<Panel title="Settings"><p className="text-zinc-400">Admin membership is managed by the project owner in Supabase. Agent execution and outbound email are disabled in Phase 1.</p></Panel>} />
    <Route path="*" element={<p>Choose a section from the navigation.</p>} />
  </Routes>
  return <div className="min-h-screen bg-[#0B0B0B] text-white md:flex">
    <aside className="md:w-60 shrink-0 border-b md:border-r border-zinc-800 p-5">
      <img src="/CompanyLogoFlatYellowClear.png" alt="Salt and Light Technologies" className="h-7 mb-5" />
      <p className="text-xs uppercase tracking-widest text-zinc-400 mb-4">Private operations</p>
      <nav aria-label="Admin navigation" className="flex flex-wrap md:flex-col gap-2">{sections.map(([path, label]) => <NavLink key={path} end to={'/admin' + (path ? '/' + path : '')} className={({ isActive }) => 'px-3 py-2 rounded-lg text-sm ' + (isActive ? 'bg-[#facd12]/10 text-[#facd12]' : 'text-zinc-400 hover:text-white')}>{label}</NavLink>)}</nav>
      <button onClick={onLogout} className="mt-6 text-sm text-zinc-400">Sign out</button>
    </aside>
    <main className="flex-1 min-w-0 p-5 md:p-10 max-w-6xl">
      <div className="flex justify-between gap-4 mb-6"><p className="text-sm text-zinc-400">AI operations · Phase 1</p><button disabled={busy || loading} onClick={refresh} className="text-sm text-[#facd12] disabled:opacity-40">Refresh</button></div>
      {error && <p role="alert" className="p-4 mb-4 rounded-lg border border-red-900 text-red-300">{error}</p>}
      {notice && <p role="status" className="p-4 mb-4 text-green-300">{notice}</p>}
      <Routes><Route path="blog" element={<BlogManager />} /><Route path="*" element={content} /></Routes>
    </main>
  </div>
}
