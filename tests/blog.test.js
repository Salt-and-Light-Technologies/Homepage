import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
const source=(await readFile(new URL('../src/lib/blog.js',import.meta.url),'utf8')).replace("import { supabase } from './supabase'", 'const supabase = globalThis.__blogTestClient')
async function adapter(result) {
  const query={delete:()=>query,eq:()=>query,select:()=>query,single:async()=>result}
  globalThis.__blogTestClient={from:()=>query}
  return import('data:text/javascript;base64,'+Buffer.from(source+'\n// '+Math.random()).toString('base64'))
}
test('delete requires a returned row; denied/zero-row deletes cannot remove the UI post', async () => {
  for (const result of [{error:new Error('Denied')},{data:null},{data:{id:'other'}}]) await assert.rejects((await adapter(result)).deletePost('post-id'))
  await (await adapter({data:{id:'post-id'}})).deletePost('post-id')
})
