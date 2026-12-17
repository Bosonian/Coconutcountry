import {deskBrief} from './api.js'
import {boundedText} from './body.js'
const common={'cache-control':'private, no-store, max-age=0','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','X-Frame-Options':'DENY'}
const json=(data,status=200)=>Response.json(data,{headers:common,status})
const fail=(code)=>json({error:code},code)
const html=(text,status=200)=>new Response(text,{status,headers:{...common,'Content-Type':'text/html;charset=UTF-8','Content-Security-Policy':"default-src 'self'; frame-ancestors 'none'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; object-src 'none'; base-uri 'none'; form-action 'self'"}})
const signout='/signout-with-chatgpt?return_to=%2Fmani'
function login(wrong,de){
return html(`<!doctype html><html lang="${de?"de":"en"}"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${de?"Interner Zugang":"Private access"} · Coconut Country Holidays</title><link rel="stylesheet" href="/style.css"><style>body{min-height:100dvh;display:grid;place-items:center;padding:30px;background:linear-gradient(90deg,#10271ffa,#10271f90),url(/13.webp) center/cover;color:#f5e8ce}main{width:min(530px,100%)}h1{font:600 clamp(32px,6.6vw,72px)/1.04 DM,sans-serif;letter-spacing:-.05em;color:#ffe1a8;margin:38px 0 18px;overflow-wrap:anywhere}.pill{margin-top:24px;width:fit-content;color:#10271f;background:#f3cb8b;white-space:normal}p{max-width:380px}</style><main><img src="/9.png" width="200" alt="Coconut Country Holidays"><a href="${de?'/mani':'/mani?lang=de'}">${de?'English':'Deutsch'}</a><h1>${de?'Internes Dashboard':'Private dashboard'}</h1><p>${de?(wrong?'Kein Zugriff. Bitte melden Sie sich mit dem hinterlegten Konto an.':'Melden Sie sich mit dem ChatGPT-Konto des Reisebüros an, um Anfragen und Buchungen zu verwalten.'):wrong?'This account does not have access. Sign out and use the registered travel desk account.':'Sign in with the travel desk’s ChatGPT account to manage enquiries and bookings.'}</p><a class="pill gold" href="${(wrong?signout:'/signin-with-chatgpt?return_to=%2Fmani')+(de?'%3Flang%3Dde':'')}" target="_top">${de?(wrong?'Abmelden':'Mit ChatGPT anmelden'):wrong?'Sign out':'Sign in with ChatGPT'}</a></main></html>`,wrong?403:200)
}
export async function dashboard(req,env,screen){
 const url=new URL(req.url),de=url.searchParams.get('lang')==='de',page=['/mani','/mani/'].includes(url.pathname),db=env.DB
 const uid=req.headers.get('oai-authenticated-user-id'),email=req.headers.get('oai-authenticated-user-email')?.trim().toLowerCase()
 if(!uid||!email)return page?login(false,de):fail(401)
 if(email!=='info@coconutcountryholidays.com')return page?login(true,de):fail(403)
 if(page&&req.method==='GET')await db.prepare('INSERT OR IGNORE INTO dashboard_identity(slot,account_id) VALUES(1,?)').bind(uid).run()
 const owner=await db.prepare('SELECT account_id FROM dashboard_identity WHERE slot=1').first()
 if(owner?.account_id!==uid)return page?login(true,de):fail(403)
 if(page)return html(screen)
 if(url.pathname!=='/api/mani')return fail(404)
 if(req.method==='GET'){
  const offset=Number(url.searchParams.get('offset')||0)
  if(!Number.isSafeInteger(offset)||offset<0)return fail(400)
  const {results}=await db.prepare(`SELECT id,source,created_at,email,language,interest,trip_days,travel_month,travellers,pace,itinerary,guide_path,follow_up,consent_version,delivery,stage,priority,due,notes,amount,booked_at,contacted_at,withdrawn_at,revision FROM guide_requests WHERE created_at>=datetime('now','-90 days') ORDER BY created_at DESC,id LIMIT 100 OFFSET ?`).bind(offset).all()
  let events=[]
  if(!offset)events=(await db.prepare("SELECT substr(key,9,instr(substr(key,9),':')-1) AS event,sum(hits) AS total FROM request_limits WHERE key LIKE 'journey:%' AND expires>? GROUP BY event").bind(Math.floor(Date.now()/1000)).all()).results
  return json({events,rows:results.map(r=>({...r,brief:deskBrief(r.guide_path,de)}))})
 }
 if(req.method!=='POST')return fail(405)
 if(req.headers.get('origin')!==url.origin||req.headers.get('x-desk')!=='save'||req.headers.get('content-type')!=='application/json')return fail(403)
 const body=await boundedText(req,18000)
 if(body===null)return fail(413)
 let data;try{data=JSON.parse(body)}catch{return fail(400)}
 if(!data||typeof data.id!=='string'||!/^[a-f0-9]{64}$/.test(data.id)||!Number.isSafeInteger(data.revision))return fail(400)
 const {id,revision,stage,priority,due,notes,amount,contact,delivered,withdraw}=data
 const old=await db.prepare("SELECT * FROM guide_requests WHERE id=? AND created_at>=datetime('now','-90 days')").bind(id).first()
 if(!old)return fail(404)
 if(revision!==old.revision)return fail(409)
 if(!['new','contacted','quoted','booked','lost'].includes(stage)||!['high','normal','low'].includes(priority)||typeof notes!=='string'||notes.length>3000||[contact,delivered,withdraw].some(v=>typeof v!=='boolean'))return fail(400)
 if(due!==null&&(typeof due!=='string'||!/^20\d\d-\d\d-\d\d$/.test(due)||!Number.isFinite(Date.parse(due))||new Date(due).toISOString().slice(0,10)!==due))return fail(400)
 if(amount!==null&&(!Number.isSafeInteger(amount)||amount<0||amount>1e10||stage!=='booked'))return fail(400)
 if((!old.follow_up||old.withdrawn_at||withdraw)&&(contact||due||stage!==old.stage&&['contacted','quoted'].includes(stage)))return fail(400)
 if((due||contact)&&['booked','lost'].includes(stage))return fail(400)
 const now=new Date().toISOString()
 const update=db.prepare(`UPDATE guide_requests SET stage=?,priority=?,due=?,notes=?,amount=?,contacted_at=?,booked_at=?,delivery=?,withdrawn_at=?,updated_at=?,revision=revision+1 WHERE id=? AND revision=?`).bind(stage,priority,due,notes.trim(),amount,contact?now:old.contacted_at,stage==='booked'?(old.booked_at||now):null,delivered&&old.delivery==='queued'?'sent':old.delivery,withdraw?(old.withdrawn_at||now):old.withdrawn_at,now,id,revision)
 // The second statement runs only if this exact version was withdrawn.
 // D1 rolls back both writes on failure. A stale revision must not affect siblings.
 const [result]=withdraw?await db.batch([update,db.prepare(`UPDATE guide_requests
 SET withdrawn_at=?,due=NULL,revision=revision+1
 WHERE email=? AND withdrawn_at IS NULL AND follow_up=1
 AND EXISTS (SELECT 1 FROM guide_requests WHERE id=? AND revision=? AND updated_at=? AND withdrawn_at=?)`).bind(now,old.email,id,revision+1,now,now)]):[await update.run()]
 if(!result.meta.changes)return fail(409)
 return json({saved:true})
}
