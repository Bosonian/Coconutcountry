import {DatabaseSync} from 'node:sqlite'
import {api} from './worker/api.js'
import {guide,plan} from './worker/guide.js'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const db=new DatabaseSync(':memory:')
for(const f of ['0000_guides','0001_dashboard','0002_enquiries'])db.exec(readFileSync('drizzle/'+f+'.sql','utf8'))
const env={DB:{prepare:q=>({run:()=>db.prepare(q).run(),bind:(...args)=>({first:()=>db.prepare(q).get(...args),run:()=>({meta:db.prepare(q).run(...args)})})})}}
const post=async (patch={},origin='https://localhost')=>api(new Request('https://localhost/api/guide-request',{method:'POST',headers:{origin,'content-type':'application/json','x-guide-request':'1'},body:JSON.stringify({email:'guide-test@example.com',lang:'de',days:7,slow:0,count:2,fav:1,month:'',follow:false,request:true,...patch})}),env)
assert.equal((await post({},'https://example.org')).status,403)
assert.equal((await post({days:8})).status,400)
assert.equal((await post({days:[7]})).status,400)
assert.equal((await post({month:'2001-01'})).status,400)
assert.equal((await post({website:'€'.repeat(800)})).status,413)
for(const page of ['contact','plan','de/plan','de/contact']){
 const source=readFileSync('public/'+page+'/index.html','utf8')
 assert(source.includes('<form method="post" hidden>')&&source.includes('id="draftBackup"')&&source.includes('id="draftHelp"'))
}
assert.equal((await post({email:'bad'})).status,400)
assert.equal((await post({website:'spam'})).status,400)
assert.equal((await (await post()).json()).result,'queued')
assert.equal((await (await post()).json()).result,'recorded')
assert.equal((await (await post({follow:true,lang:'en'})).json()).result,'queued')
const rows=db.prepare('select * from guide_requests order by rowid').all()
assert.deepEqual(rows.map(r=>r.follow_up),[0,1])
for(const row of rows){
 const r=await api(new Request('https://localhost'+row.guide_path),env);assert.equal(r.headers.get('Content-Type'),'application/pdf');assert.ok((await r.arrayBuffer()).byteLength>50000)
}
assert.equal((await post()).status,200)
assert.equal((await post()).status,429)
env.RESEND_API_KEY='mock';env.GUIDE_FROM='test@example.com'
global.fetch=async (url,args)=>{const a=JSON.parse(args.body);assert(a.attachments[0].content.startsWith('JVBER'));return Response.json({id:'simulated'})}
assert.equal((await (await post({email:'mock@example.com'})).json()).result,'accepted')
let n=0
for(const lang of ['en','de'])for(const fav of [0,1,2,3])for(const days of [5,7,10,14])for(const slow of [false,true]){
const state={lang,fav,days,slow,month:'2027-12',count:3}
assert.equal(plan(state).stops.reduce((a,b)=>a+b.n,0),days-1)
assert.ok(guide(state).length>50000);n++}
console.log(n,'valid PDF combinations, request queue, consent, validation, throttling and simulated email passed.')
const {memories,style,index,stopsFor,preference}=await import('./worker/taste.js')
assert.equal(readFileSync('worker/taste.js','utf8'),readFileSync('public/taste.js','utf8'))
let routes=0
for(const lang of ['en','de'])for(const [from,[city,ids,reasons]] of memories(lang==='de').entries()){
assert.equal(ids.length,reasons.length)
for(const fav of ids)for(const option of [0,1]){
 const state={lang,fav,from,option,days:7,slow:false,count:2,month:''}
 assert.ok(!preference(state,false).includes('undefined'))
 for(const days of [5,7,10,14])for(const slow of [true,false]){
 const parts=stopsFor({...state,days,slow})
 assert.equal(parts.reduce((a,b)=>a+b.n,0),days-1)
 assert(parts.some(p=>p.id===index[fav]&&p.n>=1))
 routes++
 }
 if(from===0){
 const response=await api(new Request('https://localhost/api/guide.pdf?'+new URLSearchParams({...state,slow:0})),env)
 assert.equal(response.status,200)
 const raw=Buffer.from(await response.arrayBuffer()).toString('latin1')
 assert.ok(raw.includes(style(fav,lang==='de',option).choices[option]))
 assert.ok(!raw.includes('undefined'))
 }
}}
assert.equal((await post({email:'match@example.com',from:1,option:1,fav:0})).status,201)
assert(db.prepare("select interest from guide_requests where email='match@example.com'").get().interest.includes('Venice · Taking the slow boat · Kumarakom · A lakeside stay'))
console.log(routes,'personalised route combinations passed')
global.fetch=async()=>new Response('provider offline',{status:503})
assert.equal((await (await post({email:'offline@example.com',quote:true,follow:true})).json()).result,'queued')
assert.equal(db.prepare("select delivery from guide_requests where email='offline@example.com'").get().delivery,'queued')
console.log('Provider failure preserved quote for manual delivery')
const {decisions,concerns,suggestions}=await import('./worker/taste.js')
let tested=0
for(let fav=0;fav<9;fav++)for(let extra=-1;extra<9;extra++)if(index[fav]!==index[extra]){
 for(const days of [5,7,10,14])for(const slow of [true,false])for(let avoid=0;avoid<128;avoid++){
 const state={days,fav,extra,avoid,slow,from:0,option:0}
 const stops=stopsFor(state)
 assert(stops.some(p=>p.id===index[fav]))
 assert.equal(stops.reduce((a,b)=>a+b.n,0),days-1)
 assert.equal(stops.length,new Set(stops.map(x=>x.id)).size)
 if(avoid&1)assert(stops.every(p=>![1,2].includes(p.id)||p.id===index[fav]))
 if(avoid&2)assert(stops.length<=(days===5?1:2))
 if(avoid&8)assert(stops.every(p=>p.n>=2))
 tested++
 }
}
for(const lang of ['en','de']){
 const s={days:5,fav:0,extra:1,avoid:127,slow:1,from:1,option:0,lang,count:2,month:''}
 const response=await api(new Request('https://localhost/api/guide.pdf?'+new URLSearchParams(s)),env)
 assert.equal(response.status,200)
 const raw=Buffer.from(await response.arrayBuffer()).toString('latin1')
 for(const term of concerns(s,lang==='de'))assert(raw.includes(term))
 assert(!raw.includes('undefined'))
 assert.equal((await post({...s,avoid:128})).status,400)
 assert.equal((await post({...s,extra:0})).status,400)
}
console.log(tested,'route and avoidance combinations passed')
for(const lang of ['en','de']){
 const trip={lang,days:7,slow:0,count:2,fav:7,from:0,option:1,month:'',avoid:0,extra:-1,stays:'1:2,6:4'}
 const read=async s=>api(new Request('https://localhost/api/guide.pdf?'+new URLSearchParams(s)),env)
 for(const stays of ['6:2','0:6','6:3,6:3','1:0,6:6','6:4,9:2'])assert.equal((await read({...trip,stays})).status,400)
 const file=await read(trip);assert.equal(file.status,200)
 assert(Buffer.from(await file.arrayBuffer()).toString('latin1').includes(String.raw`Varkala \(4\)`))
 let attempts=0
 global.fetch=async()=>++attempts===1?new Response('',{status:503}):Response.json({id:'simulated'})
 const result=await post({...trip,email:'edited'+lang+'@example.com',quote:true,follow:true})
 const receipt=await result.json()
 assert.equal(receipt.result,'accepted')
 assert.equal(attempts,2)
 assert.match(receipt.reference,/^[0-9A-F]{10}$/)
}
const event=event=>api(new Request('https://localhost/api/journey',{method:'POST',headers:{origin:'https://localhost','x-guide-request':'1'},body:JSON.stringify({event})}),env)
assert.equal((await event('abc')).status,400)
assert.equal((await event('whatsapp')).status,200)
console.log('Edited itineraries, invalid stops, anonymous counters, mail retry and receipts passed')

const mapXML=readFileSync('public/sitemap.xml','utf8')
const urls=[...mapXML.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1])
const titles=new Set(),descriptions=new Set()
assert.equal(new Set(urls).size,32)
for(const url of urls){
 const {origin,pathname}=new URL(url)
 const src=readFileSync('public'+pathname+'index.html','utf8')
 assert(!/[\u0d00-\u0d7f]|lang="ml"/.test(src))
 assert.equal(src.match(/<h1[ >]/g)?.length,1)
 assert.equal(src.match(/rel="canonical"/g)?.length,1)
 assert(src.includes('rel="canonical" href="'+url+'"'))
 const en=pathname.replace(/^\/de\//,'/')
 for(const l of ['en','de','x-default']){
 const dest=origin+(l==='de'?'/de':'')+en
 assert(urls.includes(dest)&&src.includes('hreflang="'+l+'" href="'+dest+'"'))
 }
 titles.add(src.match(/<title>(.*?)<\/title>/)[1])
 descriptions.add(src.match(/name="description" content="([^"]+)"/)[1])
 const data=JSON.parse(src.match(/application\/ld\+json">([^<]+)</)[1])
 assert(data['@graph'].some(n=>n.url===url&&n.inLanguage))
 assert.equal(JSON.parse(src.match(/id="catalogue">([^<]+)</)[1]).length,6)
 if(en==='/offers/')assert.equal(src.match(/<article>/g).length,6)
 for(const [,href] of src.matchAll(/href="(\/[^"]*)"/g)){
 const p=href.split(/[?#]/)[0]
 if(p.endsWith('/'))assert(urls.includes(origin+p),p)
 }
}
assert.equal(titles.size,32);assert.equal(descriptions.size,32)
assert(readFileSync('public/robots.txt','utf8').includes(new URL(urls[0]).origin+'/sitemap.xml'))
console.log('32 pages passed canonical, hreflang, metadata, structured data and internal link checks')

// The hero, saved places, finder and PDF must all use the same destination IDs.
const {pictures,destinations}=await import('./worker/taste.js')
const {default:covers}=await import('./worker/landscapes.js')
const galleryCSS=readFileSync('public/journal.css','utf8')
for(const lang of ['en','de']){
 const homepage=readFileSync(lang==='de'?'public/de/index.html':'public/index.html','utf8')
 const hero=homepage.split('<section class="voyage"')[1].split('</section>')[0]
 assert(hero.includes(lang==='de'?'Wenn nicht jetzt, wann dann?':'If not now, then when?'))
 assert(!/PDF|email|E-Mail/i.test(hero))
 const cards=hero.split('<a class="leaf"').slice(1).map(s=>s.split('</a>')[0])
 assert.equal(cards.length,8)
 const seen=new Set()
 for(const card of cards){
  const k=Number(card.match(/data-key="(\d+)"/)[1])
  assert(card.includes('src="/'+pictures[k]+'.webp"'))
  assert(card.includes('<strong>'+destinations[k]+'</strong>'))
  assert(card.includes('aria-describedby="thought-'+k+'"') && card.includes('id="thought-'+k+'"') && card.includes('?</span>'))
  assert(galleryCSS.includes('[data-place="'+k+'"]'))
  seen.add(k)
  const pdf=guide({lang,days:7,fav:k,extra:-1,from:0,option:0,avoid:0,count:2,slow:0,month:''})
  assert(Buffer.from(pdf).includes(Buffer.from(covers[k],'base64')))
 }
 assert.equal(seen.size,8)
}
console.log('16 destination questions, themes, photographs and matching PDF covers passed')
