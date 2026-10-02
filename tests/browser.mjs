if (!process.env.PLAYWRIGHT_MODULE) throw new Error('Set PLAYWRIGHT_MODULE to a temporary Playwright module file URL.')
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE)
import assert from 'node:assert/strict'

const project = 'https://nnkibguknflcdrredzcp.supabase.co'
const user = { id:'11111111-1111-4111-8111-111111111111', aud:'authenticated', role:'authenticated', email:'admin@example.invalid' }
const token = [Buffer.from(JSON.stringify({alg:'HS256',typ:'JWT'})).toString('base64url'),Buffer.from(JSON.stringify({sub:user.id,role:'authenticated',aud:'authenticated',exp:Math.floor(Date.now()/1000)+3600,iss:project+'/auth/v1'})).toString('base64url'),'test-signature'].join('.')
const session = {access_token:token,refresh_token:'test-refresh',expires_at:Math.floor(Date.now()/1000)+3600,expires_in:3600,token_type:'bearer',user}
const browser = await chromium.launch({executablePath:process.env.CHROME_EXECUTABLE || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless:true})
const context=await browser.newContext({viewport:{width:390,height:844}})
const page=await context.newPage()
const errors=[]
page.on('pageerror',err=>errors.push(err.message))
let allowed=true, outage=false, deletingFails=true
let posts=[{id:'33333333-3333-4333-8333-333333333333',title:'Existing full post',slug:'existing-post',excerpt:'Summary only',thumbnail_url:null,published_at:'2026-10-01T12:00:00Z',content:'<p>Original full body must survive editing.</p>'}]
let operations={agents:[{id:'agent-id',name:'Prospector',description:'Human review only',status:'scaffold'}],runs:[],approvals:[],activity:[],companies:[],leads:[]}
let savedPayload,requestPayload
await context.route('**/*',async route=>{
  const req=route.request(); const url=new URL(req.url())
  const send=(status,body)=>route.fulfill({status,contentType:'application/json',headers:{'Access-Control-Allow-Origin':'*'},body:JSON.stringify(body)})
  if(url.origin===project) {
    if(url.pathname.startsWith('/auth/')) return send(200,url.pathname.endsWith('/user')?user:session)
    if(url.pathname==='/rest/v1/posts') {
      if(req.method()==='GET') return send(200,url.searchParams.has('slug')?posts[0]:posts.map(({content,...summary})=>summary))
      if(req.method()==='PATCH') { savedPayload=req.postDataJSON(); posts[0]={...posts[0],...savedPayload}; return send(200,posts[0]) }
      if(req.method()==='POST') {const post={id:'new-post',...req.postDataJSON()[0]};posts.push(post);return send(201,post)}
      if(req.method()==='DELETE') {if(deletingFails) return send(403,{message:'Delete denied'}); const id=posts[0].id; posts=[]; return send(200,{id})}
    }
    if(url.pathname.startsWith('/storage/')) return send(200,{Key:'blog-images/test.png'})
    throw new Error('Unmocked Supabase request: '+req.url())
  }
  if(url.hostname==='localhost'&&url.port==='3001') {
    if(outage) return send(503,{error:'Backend unavailable'})
    if(!allowed) return send(403,{error:'Your account is not on the administrator allowlist.'})
    if(url.pathname.endsWith('/access')) return send(200,{allowed:true,supabaseUrl:project})
    if(url.pathname.endsWith('/operations')) return send(200,operations)
    if(url.pathname.endsWith('/prospector')) {
      requestPayload=req.postDataJSON()
      operations.runs.push({id:'run-id',input:requestPayload,status:'pending_review',created_at:'2026-10-01T12:00:00Z'})
      operations.approvals.push({id:'approval-id',summary:'Retail in Chicago',status:'pending'})
      return send(201,{id:'run-id'})
    }
    if(url.pathname.endsWith('/approval')) { operations.approvals[0].status=req.postDataJSON().decision; return send(200,{status:'approved',executionEnabled:false}) }
    throw new Error('Unmocked backend request')
  }
  // Restrict the browser to local dev assets. No external API, analytics, or messages.
  if(url.hostname==='127.0.0.1'&&url.port==='5173') return route.continue()
  return route.abort()
})
try {
  await page.goto('http://127.0.0.1:5173/admin/agents')
  await page.getByRole('button',{name:'Sign In',exact:true}).waitFor()
  console.log('PASS: signed-out direct admin route shows login')
  await page.locator('input[type=email]').fill('admin@example.invalid')
  await page.locator('input[type=password]').fill('test-password')
  await page.getByRole('button',{name:'Sign In',exact:true}).click()
  await page.getByRole('button',{name:'Request review'}).waitFor()
  await page.getByLabel('Industry', {exact:true}).fill(' Retail ')
  await page.getByLabel('Location', {exact:true}).fill(' Chicago ')
  await page.getByLabel('Maximum leads').fill('10')
  await page.getByRole('button',{name:'Request review'}).click()
  await page.getByText('pending_review',{exact:false}).waitFor()
  assert.deepEqual(requestPayload,{industry:'Retail',location:'Chicago',limit:10})
  console.log('PASS: mobile authenticated Prospector form saves trimmed request')
  await page.getByRole('link',{name:'Approvals',exact:true}).click()
  await page.getByRole('button',{name:'Approve',exact:true}).click()
  await page.getByText('approved',{exact:true}).waitFor()
  assert.equal(await page.getByRole('button',{name:'Approve',exact:true}).count(),0)
  console.log('PASS: approval records decision and removes decision buttons')
  for(const [label,empty] of [['Leads','No leads yet.'],['Companies','No companies yet.'],['Activity','No activity recorded yet.'],['Settings','Admin membership is managed']]) {
    await page.getByRole('link',{name:label,exact:true}).click()
    await page.getByText(empty,{exact:false}).waitFor()
  }
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth),true)
  console.log('PASS: all mobile operations routes, empty states, and no horizontal overflow')
  await page.goto('http://127.0.0.1:5173/admin/blog')
  await page.getByText('Existing full post',{exact:true}).waitFor()
  await page.getByRole('button',{name:'Edit',exact:true}).click()
  await page.getByText('Original full body must survive editing.',{exact:true}).waitFor()
  await page.getByPlaceholder('A short summary of the post…').fill('Changed summary')
  await page.locator('input[type=file]').first().setInputFiles({name:'test.png',mimeType:'image/png',buffer:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jQT8AAAAASUVORK5CYII=','base64')})
  await page.getByRole('button',{name:'↑ Upload image',exact:true}).waitFor()
  await page.getByRole('button',{name:'Update',exact:true}).click()
  await page.getByText('Existing full post',{exact:true}).waitFor()
  assert.match(savedPayload.content,/Original full body must survive editing/)
  assert.ok(savedPayload.thumbnail_url?.includes('/storage/v1/object/public/blog-images/'))
  console.log('PASS: summary-only list opens full content and saves it intact')
  page.on('dialog',dialog=>dialog.accept())
  await page.getByRole('button',{name:'Delete',exact:true}).click()
  await page.getByText('Delete denied',{exact:false}).waitFor()
  assert.equal(await page.getByText('Existing full post',{exact:true}).count(),1)
  deletingFails=false
  await page.getByRole('button',{name:'Delete',exact:true}).click()
  await page.getByText('No posts yet.',{exact:true}).waitFor()
  console.log('PASS: failed delete retains post; successful delete removes it')
  await page.getByRole('button',{name:'New Post',exact:true}).click()
  await page.getByPlaceholder('Post title',{exact:true}).fill('New test post')
  await page.locator('.tiptap-editor').fill('New test content')
  await page.getByRole('button',{name:'Publish',exact:true}).click()
  await page.getByText('New test post',{exact:true}).waitFor()
  console.log('PASS: blog creation retains rich-text content')
  outage=true
  await page.getByRole('link',{name:'Agents',exact:true}).click()
  await page.getByRole('button',{name:'Refresh',exact:true}).click()
  await page.getByRole('alert').filter({hasText:'Backend unavailable'}).waitFor()
  await page.getByRole('link',{name:'Blog',exact:true}).click()
  await page.getByText('New test post',{exact:true}).waitFor()
  console.log('PASS: backend outage clears operations data and blog remains accessible')
  outage=false;allowed=false
  await page.reload()
  await page.getByRole('heading',{name:'Admin access required'}).waitFor()
  assert.equal(await page.getByRole('navigation',{name:'Admin navigation'}).count(),0)
  console.log('PASS: non-admin/revoked membership blocks admin shell')
  allowed=true;outage=true
  await page.reload()
  await page.getByRole('heading',{name:'Admin access required'}).waitFor()
  console.log('PASS: access verification outage fails closed')
  outage=false
  await page.setViewportSize({width:1440,height:1000})
  await page.goto('http://127.0.0.1:5173/admin')
  await page.getByRole('heading',{name:'Operations dashboard'}).waitFor()
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth),true)
  console.log('PASS: desktop dashboard layout')
  for(const path of ['/','/work','/blog','/contact','/privacy','/terms']) {
    await page.goto('http://127.0.0.1:5173'+path)
    assert.ok((await page.locator('body').innerText()).trim().length>10)
  }
  console.log('PASS: public route rendering smoke checks')
  assert.deepEqual(errors,[])
  console.log('PASS: no uncaught browser errors')
} finally { await browser.close() }
