import test from 'node:test'
import assert from 'node:assert/strict'
import { createAdminApi } from '../src/lib/admin-api.js'
const projectUrl = 'https://nnkibguknflcdrredzcp.supabase.co'
const session = async () => ({data:{session:{access_token:'verified-token'}}})
function api(fetchImpl, options = {}) { return createAdminApi({baseUrl:'http://localhost:3001',projectUrl,getSession:session,fetchImpl,...options}) }
test('requires explicit true and same project for the UI gate', async () => {
  for (const allowed of [true,false,null,'true']) {
    assert.equal(await api(async () => Response.json({allowed,supabaseUrl:projectUrl})).getAdminAccess(), allowed === true)
  }
  await assert.rejects(api(async () => Response.json({allowed:true,supabaseUrl:'https://different.supabase.co'})).getAdminAccess(), /projects differ/)
})
test('fails closed for missing session/config, HTTP errors, and malformed responses', async () => {
  let calls=0
  const transport = async () => { calls++; return Response.json({error:'Denied'},{status:403}) }
  await assert.rejects(api(transport,{getSession:async()=>({data:{session:null}})}).getOperations(), /Sign in/)
  await assert.rejects(api(transport,{baseUrl:''}).getOperations(), /not configured/)
  await assert.rejects(api(transport,{baseUrl:'http://untrusted.example'}).getOperations(), /HTTPS/)
  assert.equal(calls,0)
  await assert.rejects(api(transport).getOperations(), /Denied/)
  await assert.rejects(api(async()=>new Response('not json')).getOperations(), /Invalid backend/)
})
test('sends only a bearer session token and bounded payload to the backend', async () => {
  const calls=[]
  const client=api(async (url,options)=>{calls.push([url,options]); return Response.json({id:'request-id'})})
  assert.equal(await client.requestProspector({industry:'Retail',location:'Chicago',limit:10}), 'request-id')
  assert.equal(calls[0][0], 'http://localhost:3001/api/admin/prospector')
  assert.equal(calls[0][1].headers.Authorization,'Bearer verified-token')
  assert.deepEqual(JSON.parse(calls[0][1].body),{industry:'Retail',location:'Chicago',limit:10})
  assert.throws(()=>client.decideApproval('id','send_email'), /Invalid/)
  assert.equal(calls.length,1)
})
