import { supabase } from './supabase'
import { validateProspectorInput } from './prospector'
import { createAdminApi } from './admin-api'

const api = createAdminApi({
  baseUrl: import.meta.env.VITE_OPERATIONS_API_URL,
  projectUrl: import.meta.env.VITE_SUPABASE_URL,
  getSession: () => supabase.auth.getSession(),
})
export const getAdminAccess = api.getAdminAccess
export const getOperations = api.getOperations
export function requestProspector(input) { return api.requestProspector(validateProspectorInput(input)) }
export const decideApproval = api.decideApproval
