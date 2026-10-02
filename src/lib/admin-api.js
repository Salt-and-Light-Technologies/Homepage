export function createAdminApi({ baseUrl, projectUrl, getSession, fetchImpl = globalThis.fetch }) {
  async function request(path, body) {
    if (!baseUrl) throw new Error('Operations backend URL is not configured.')
    const url = new URL(baseUrl)
    if (url.protocol !== 'https:' && !(url.protocol === 'http:' && ['localhost', '127.0.0.1'].includes(url.hostname))) throw new Error('Operations backend must use HTTPS.')
    const { data, error } = await getSession()
    if (error || !data?.session?.access_token) throw new Error('Sign in to continue.')
    const response = await fetchImpl(baseUrl.replace(/\/$/, '') + '/api/admin/' + path, {
      method: body === undefined ? 'GET' : 'POST',
      headers: { Authorization: 'Bearer ' + data.session.access_token, ...(body === undefined ? {} : { 'Content-Type': 'application/json' }) },
      ...(body === undefined ? {} : { body: JSON.stringify(body) }),
      signal: AbortSignal.timeout(15000),
      cache: 'no-store',
    })
    const result = await response.json().catch(() => null)
    if (!response.ok) throw new Error(result?.error || 'Operations backend is unavailable.')
    if (!result) throw new Error('Invalid backend response.')
    return result
  }
  return {
    async getAdminAccess() {
      const result = await request('access')
      if (result.supabaseUrl !== projectUrl?.replace(/\/$/, '')) throw new Error('Blog/Auth and operations projects differ. Complete project compatibility setup first.')
      return result.allowed === true
    },
    getOperations: () => request('operations'),
    async requestProspector(input) { return (await request('prospector', input)).id },
    decideApproval(id, decision) {
      if (!['approved', 'rejected'].includes(decision)) throw new Error('Invalid approval decision.')
      return request('approval', { id, decision })
    },
  }
}
