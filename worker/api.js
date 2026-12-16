import {enquiry} from './enquiry.js'
import {boundedText} from './body.js'
import {custom,preference,memories,index,decisions,concerns,suggestions} from './taste.js'
import {guide,plan} from './guide.js'
const headers={'cache-control':'private, no-store','X-Content-Type-Options':'nosniff'}
const json=(status,result)=>Response.json({result},{status,headers})
function parse(o){
 if(!o||typeof o!=='object'||Array.isArray(o)||['option','from','fav','days','slow','count'].some(k=>o[k]!==undefined&&!['number','string'].includes(typeof o[k]))||!['en','de'].includes(o.lang)||!(o.option===undefined?['0','1','2','3']:['0','1','2','3','4','5','6','7','8']).includes(String(o.fav))||!['5','7','10','14'].includes(String(o.days))||!['0','1'].includes(String(o.slow))||!/^([1-9]|[12][0-9]|30)$/.test(o.count)||typeof o.month!=='string'||! /^(20\d\d-(0[1-9]|1[012]))?$/.test(o.month))return null
 const personalised=o.option!==undefined
 if(personalised&&(!/^[01]$/.test(o.option)||!/^\d$/.test(o.from)||!/^[0-8]$/.test(o.fav)||!memories(false)[+o.from]?.[1].includes(+o.fav)))return null
 const modern=o.avoid!==undefined||o.extra!==undefined
 if(modern&&(!personalised||![o.avoid,o.extra].every(x=>['number','string'].includes(typeof x))||! /^(0|[1-9]\d{0,2})$/.test(o.avoid)||+o.avoid>127||!/^(-1|[0-8])$/.test(o.extra)||index[o.extra]===index[o.fav]))return null
 const state={lang:o.lang,...modern?{avoid:+o.avoid,extra:+o.extra}:{},...personalised?{from:+o.from,option:+o.option}:{},fav:+o.fav,days:+o.days,count:+o.count,slow:String(o.slow)==='1',month:o.month}
 if(o.stays!==undefined&&o.stays!==''){
  if(!modern||!custom({...state,stays:o.stays}))return null
  state.stays=o.stays
 }
 return state
}
async function digest(s){return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s))),n=>n.toString(16).padStart(2,'0')).join('')}
export async function api(request,env){
 const u=new URL(request.url)
 if(u.pathname==='/api/guide.pdf' && request.method==='GET'){
  const state=parse(Object.fromEntries(u.searchParams))
  if(!state)return json(400,'invalid')
  return new Response(guide(state),{headers:{...headers,'Content-Type':'application/pdf','Content-Disposition':'attachment; filename="Kerala-'+state.lang+'.pdf"'}})
 }
 if(u.pathname==='/api/journey'){
  if(request.method!=='POST'||request.headers.get('origin')!==u.origin||request.headers.get('x-guide-request')!=='1')return json(403,'rejected')
  let event
  try{event=JSON.parse(await boundedText(request,100)).event}catch{return json(400,'invalid')}
  if(!['start','result','whatsapp'].includes(event))return json(400,'invalid')
  const now=Math.floor(Date.now()/1000),day=Math.floor(now/86400)
  const key=await digest('event:'+Math.floor(now/3600)+':'+(request.headers.get('cf-connecting-ip')||'shared'))
  const increment='INSERT INTO request_limits (key,hits,expires) VALUES (?,1,?) ON CONFLICT(key) DO UPDATE SET hits=hits+1 RETURNING hits'
  if((await env.DB.prepare(increment).bind(key,now+3600).first()).hits>120)return json(429,'limit')
  await env.DB.prepare(increment).bind('journey:'+event+':'+day,(day+90)*86400).first()
  await env.DB.prepare('DELETE FROM request_limits WHERE expires < ?').bind(now).run()
  return json(200,'counted')
 }
 const isEnquiry=u.pathname==='/api/enquiry'
 if((!isEnquiry&&u.pathname!=='/api/guide-request')||request.method!=='POST')return json(405,'unavailable')
 if(!request.headers.get('content-type')?.startsWith('application/json')||request.headers.get('origin')!==u.origin||request.headers.get('x-guide-request')!=='1')return json(403,'rejected')
 const raw=await boundedText(request,isEnquiry?10000:2048)
 if(raw===null)return json(413,'invalid')
 let o;try{o=JSON.parse(raw)}catch{return json(400,'invalid')}
 const state=isEnquiry?enquiry(o):parse(o)
 if(!state||(!isEnquiry&&o.quote!==undefined&&(typeof o.quote!=='boolean'||o.quote&&!o.follow))||typeof o.email!=='string'||o.email.length>254||!/^[a-zA-Z0-9._+%-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,63}$/.test(o.email)||o.website||typeof o.follow!=='boolean'||o.request!==true)return json(400,'invalid')
 if(!isEnquiry&&state.month&&state.month<new Date(Date.now()-12*3600*1000).toISOString().slice(0,7))return json(400,'month')
 const email=o.email.toLowerCase(),db=env.DB,now=Math.floor(Date.now()/1000),hour=Math.floor(now/3600)
 const ip=request.headers.get('cf-connecting-ip')
 async function limit(value,allowed){
 const id=await digest(hour+'|'+value)
 const res=await db.prepare('INSERT INTO request_limits (key,hits,expires) VALUES (?,1,?) ON CONFLICT(key) DO UPDATE SET hits=hits+1 RETURNING hits').bind(id,now+3600).first()
 return res.hits>allowed
 }
 if(await limit('network:'+(ip||'shared'),ip?25:200)||await limit('address:'+email,4))return json(429,'limit')
 await db.prepare('DELETE FROM request_limits WHERE expires < ?').bind(now).run()
 await db.prepare("DELETE FROM guide_requests WHERE created_at < datetime('now','-90 days')").run()
 if(isEnquiry){
  const id=await digest(JSON.stringify([email,o.lang,o.source,state.message,Math.floor(now/86400)]))
  await db.prepare(`INSERT INTO guide_requests(id,email,language,interest,trip_days,travel_month,travellers,pace,itinerary,guide_path,follow_up,consent_version,source,delivery,priority)
   VALUES(?,?,?,?,0,?,?,'',?,'',1,?,?,'none',?) ON CONFLICT(id) DO NOTHING`).bind(id,email,o.lang,state.interest,state.month,state.count,state.message,'reply-v1-'+o.lang,o.source,o.source==='contact'?'normal':'high').run()
  return Response.json({result:'received',reference:id.slice(0,10).toUpperCase()},{status:200,headers})
 }
 const {places,interests,stops,pace,t}=plan(state)
 const itinerary=stops.map(({id,n})=>places[id]+' ('+n+')').join(' / ')
 const params=new URLSearchParams({...state,slow:state.slow?'1':'0'})
 const path='/api/guide.pdf?'+params.toString()
 const id=await digest([email,o.quote?'quote:'+path:path,Math.floor(now/86400)].join('|'))
 const saved=await db.prepare(`INSERT INTO guide_requests(id,email,language,interest,trip_days,travel_month,travellers,pace,itinerary,guide_path,follow_up,consent_version,source,priority) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?) ON CONFLICT(id) DO NOTHING`).bind(id,email,state.lang,state.option===undefined?interests[state.fav]:preference(state,false),state.days,state.month||null,state.count,pace(),itinerary,path,+o.follow,(o.quote?'quote-v1-':'guide-team-v2-')+state.lang,o.quote?'quote':'guide',o.quote?'high':'normal').run()
 const reference=id.slice(0,10).toUpperCase()
 const receipt=(result,status=201)=>Response.json({result,reference},{status,headers})
 if(saved.meta.changes!==1)return receipt('recorded',200)
 if(env.RESEND_API_KEY&&env.GUIDE_FROM){
 try{
 const bytes=guide(state);let binary=''
 for(let i=0;i<bytes.length;i+=8192)binary+=String.fromCharCode(...bytes.subarray(i,i+8192))
 const send=()=>fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+env.RESEND_API_KEY,'Content-Type':'application/json','Idempotency-Key':id},signal:AbortSignal.timeout(5000),body:JSON.stringify({from:env.GUIDE_FROM,to:[email],reply_to:'info@coconutcountryholidays.com',subject:(o.quote?t('Quote request received','Angebotsanfrage erhalten'):t('Your Kerala travel guide','Ihr persönlicher Kerala-Reiseführer'))+' · '+reference,text:(o.quote?t('Our team received your quote request. We will check the itinerary and reply separately. ','Ihre Angebotsanfrage ist eingegangen. Wir prüfen die Route und melden uns separat. '):'')+t('Your three-page guide is attached. It is a suggested route, not a confirmed booking. Reply with any changes you would like.','Im Anhang finden Sie Ihren dreiseitigen Reiseführer. Die Route ist ein Vorschlag. Es wurde keine Buchung vorgenommen. Antworten Sie uns gerne mit Ihren Änderungswünschen.')+'\n\nCoconut Country Holidays\ninfo@coconutcountryholidays.com',attachments:[{filename:'Kerala-'+state.lang+'.pdf',content:btoa(binary)}]})})
 let r
 try{r=await send()}catch{}
 if(!r||r.status>=500||r.status===408)r=await send()
 if(r.ok){const result=await r.json();if(result.id){await db.prepare("UPDATE guide_requests SET delivery='accepted',delivery_id=?,updated_at=CURRENT_TIMESTAMP WHERE id=?").bind(result.id,id).run();return receipt('accepted')}}
 }catch{}
 }
 return receipt('queued')
}

export function deskBrief(path,de){
 if(!path?.startsWith('/api/guide.pdf?'))return null
 const s=parse(Object.fromEntries(new URLSearchParams(path.split('?')[1])))
 if(s?.avoid===undefined)return null
 return {preference:preference(s,de),choices:[(de?'Gewünschtes Tempo · ':'Requested pace · ')+(s.slow?(de?'Weniger Ortswechsel':'Fewer moves'):(de?'Mehr Stationen':'More stops')),...decisions(s,de)],avoid:concerns(s,de),advice:suggestions(s,de)}
}
