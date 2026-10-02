import { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabase'
import AdminDashboard from './AdminDashboard'
import { getAdminAccess } from '../../lib/admin'

export default function AdminPage() {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const [access, setAccess] = useState(null)

  useEffect(() => {
    let active = true
    let revision = 0
    async function checkSession(s) {
      const current = ++revision
      setLoading(true)
      setAccess(null)
      setError('')
      setSession(s)
      try {
        const allowed = s ? await getAdminAccess() : false
        if (active && current === revision) setAccess(allowed)
      } catch {
        if (active && current === revision) setError('Unable to verify admin access. Check the backend, Supabase project compatibility, and Phase 1 setup, then reload.')
      } finally {
        if (active && current === revision) setLoading(false)
      }
    }
    supabase.auth.getSession().then(({ data, error }) => {
      if (!active || revision) return
      if (error) { setError(error.message); setLoading(false) }
      else checkSession(data.session)
    }).catch(() => { if (active) { setError('Unable to load session.'); setLoading(false) } })
    // Defer database calls until the auth callback has released its internal lock.
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, s) => {
      if (active) { setAccess(null); setLoading(true); setTimeout(() => { if (active) checkSession(s) }, 0) }
    })
    return () => { active = false; revision++; subscription.unsubscribe() }
  }, [])

  async function handleLogin(e) {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      const { error: err } = await supabase.auth.signInWithPassword({ email, password })
      if (err) setError(err.message)
    } catch { setError('Unable to sign in. Please try again.') }
    finally { setSubmitting(false) }
  }

  async function handleLogout() {
    const { error: err } = await supabase.auth.signOut()
    if (err) setError(err.message)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0B0B0B] flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-[#facd12]/30 border-t-[#facd12] rounded-full animate-spin" />
      </div>
    )
  }

  if (session && access === true) return <AdminDashboard onLogout={handleLogout} />
  if (session) return (
    <div className="min-h-screen bg-[#0B0B0B] text-white flex items-center justify-center p-6">
      <div className="max-w-md space-y-5">
        <h1 className="text-2xl font-bold">Admin access required</h1>
        <p role="alert" className="text-zinc-400">{error || 'Your account is signed in but is not on the administrator allowlist. Ask the project owner to grant access.'}</p>
        <button onClick={() => window.location.reload()} className="text-[#facd12] mr-4">Retry</button><button onClick={handleLogout} className="text-[#facd12]">Sign out</button>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-white flex items-center justify-center px-6">
      <div className="w-full max-w-sm">
        {/* Logo + label */}
        <div className="flex flex-col items-center gap-3 mb-10">
          <img src="/CompanyLogoFlatYellowClear.png" alt="Salt and Light Technologies" className="h-8 w-auto" />
          <span className="text-[11px] font-semibold text-zinc-600 uppercase tracking-widest">Owner Access</span>
        </div>

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <div>
            <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} required
                   className="w-full bg-[#111] border border-zinc-800 rounded-lg px-4 py-3 text-sm text-white outline-none focus:border-[#facd12] focus:ring-1 focus:ring-[#facd12]/30 transition-all" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} required
                   className="w-full bg-[#111] border border-zinc-800 rounded-lg px-4 py-3 text-sm text-white outline-none focus:border-[#facd12] focus:ring-1 focus:ring-[#facd12]/30 transition-all" />
          </div>
          {error && <p className="text-xs text-red-400">{error}</p>}
          <button type="submit" disabled={submitting}
                  className="mt-2 w-full py-3.5 rounded-xl font-semibold text-sm text-[#0B0B0B] bg-[#facd12] hover:brightness-110 disabled:opacity-50 transition-all">
            {submitting ? 'Signing in…' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  )
}
