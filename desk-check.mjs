import {dashboard} from './worker/dashboard.js'
import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const db=new DatabaseSync(':memory:')
for(const f of ['0000_guides','0001_dashboard','0002_enquiries'])db.exec(readFileSync('drizzle/'+f+'.sql','utf8'))
const env={DB:{prepare:q=>({run:()=>db.prepare(q).run(),first:()=>db.prepare(q).get(),bind:(...args)=>({all:()=>({results:db.prepare(q).all(...args)}),first:()=>db.prepare(q).get(...args),run:()=>({meta:db.prepare(q).run(...args)})})})}}
env.DB.batch=statements=>{
 db.exec('BEGIN')
 try{const results=statements.map(x=>x.run());db.exec('COMMIT');return results}
 catch(e){db.exec('ROLLBACK');throw e}
}
for(let i=0;i<3;i++)db.prepare("INSERT INTO guide_requests(id,email,language,interest,trip_days,travellers,pace,itinerary,guide_path,follow_up,consent_version) values (?,'test@example.org','de','Tee',7,2,'slow','Munnar','/api/guide.pdf',?,'v1')").run(String(i).repeat(64),i===0?0:1)
const origin='https://example.org'
const auth={'oai-authenticated-user-id':'test-owner','oai-authenticated-user-email':'info@coconutcountryholidays.com'}
const run=(path='/api/mani',headers=auth,data=null)=>dashboard(new Request(origin+path,{headers:{'content-type':'application/json','x-desk':'save',origin,...headers},...data?{method:'POST',body:JSON.stringify(data)}:{}}),env,'ok')
assert.equal((await run('/api/mani',{})).status,401)
assert.equal((await run('/mani',{'oai-authenticated-user-id':'someone','oai-authenticated-user-email':'other@example.org'})).status,403)
assert.equal((await run('/mani')).status,200)
assert.equal((await run('/api/mani',{...auth,'oai-authenticated-user-id':'changed'})).status,403)
assert.equal((await (await run()).json()).rows.length,3)
const payload={id:'0'.repeat(64),revision:0,stage:'new',due:'2027-01-03',priority:'high',amount:null,notes:'Check dates',contact:false,withdraw:false,delivered:true}
const save=(p={},h={})=>run('/api/mani',{...auth,...h},{...payload,...p}).then(r=>r.status)
assert.equal(await save(),400)
assert.equal(await save({due:null,contact:true}),400)
assert.equal(await save({due:null}),200)
payload.id='1'.repeat(64)
assert.equal(await save({},{origin:'https://example.net'}),403)
assert.equal(await save({due:'2026-02-31'}),400)
assert.equal(await save({stage:'quoted',contact:true}),200)
assert.equal(await save(),409)
assert.equal(await save({stage:'booked',revision:1,amount:95000,due:null}),200)
const row=db.prepare('select * from guide_requests where id=?').get(payload.id)
assert(row.contacted_at&&row.booked_at&&row.amount===95000&&row.delivery==='sent')
const withdrawal={withdraw:true,stage:'booked',revision:2,amount:95000,due:null}
assert.equal(await save({...withdrawal,revision:1}),409)
assert.equal(await save({...withdrawal,withdraw:false,contact:true}),400)
db.exec("CREATE TRIGGER simulate_error BEFORE UPDATE ON guide_requests WHEN OLD.id LIKE '22%' BEGIN SELECT RAISE(ABORT,'test failure'); END")
await assert.rejects(save(withdrawal),/test failure/)
assert.equal(db.prepare('select count(*) n from guide_requests where withdrawn_at is not null').get().n,0)
db.exec('DROP TRIGGER simulate_error')
assert.equal(await save({withdraw:true,stage:'booked',revision:2,amount:95000,due:null}),200)
assert.equal(await save({id:'2'.repeat(64),revision:1,contact:true}),400)
assert.equal(db.prepare('select count(*) n from guide_requests where withdrawn_at is not null').get().n,2)
console.log('Access, consent, priority, scheduling, stale edits, conversion, withdrawal checks passed')
const {api}=await import('./worker/api.js')
const intake=(data,endpoint='enquiry')=>api(new Request(origin+'/api/'+endpoint,{method:'POST',headers:{origin,'content-type':'application/json','x-guide-request':'1'},body:JSON.stringify({request:true,follow:true,website:'',...data})}),env)
for(const lang of ['en','de']){
 for(const source of ['contact','call','offer','quote']){
 const email=lang+source+'@example.com'
 const form={lang,email,source,name:'Ada',message:'Test <text>',trip:'Kochi',subject:'Question',call:'2030-01-19',travel:'2030-03-19',count:'4',time:'13:45',zone:'Europe/Berlin'}
 const quote={lang,email,quote:true,days:7,slow:0,count:2,fav:0,from:1,option:0,month:''}
 const submit=patch=>source==='quote'?intake({...quote,...patch},'guide-request'):intake({...form,...patch})
 assert.equal((await submit({follow:false})).status,400)
 if(source!=='quote')assert.equal((await submit({call:'2030-02-31'})).status,400)
 const response=await submit()
 assert(response.ok)
 const body=await response.json()
 const again=await (await submit()).json()
 const leads=(await (await run()).json()).rows.filter(row=>row.email===email)
 assert.equal(leads.length,1)
 const lead=leads[0]
 assert.equal(lead.source,source)
 assert.equal(lead.priority,source==='contact'?'normal':'high')
 if(source==='quote'){
 assert.equal(lead.delivery,'queued')
 assert.equal(again.result,'recorded')
 assert.equal((await api(new Request(origin+lead.guide_path),env)).headers.get('Content-Type'),'application/pdf')
 }else{
 assert.equal(lead.delivery,'none')
 assert.equal(body.reference,lead.id.slice(0,10).toUpperCase())
 assert.deepEqual(body,again)
 assert(lead.itinerary.includes('Ada')&&lead.itinerary.includes('Europe/Berlin'))
 }
 const update={id:lead.id,delivered:false,due:null}
 assert.equal(await save({...update,stage:'contacted',contact:true}),200)
 assert.equal(await save({...update,revision:1,stage:'quoted'}),200)
 assert.equal(await save({...update,revision:2,stage:'booked',amount:120000}),200)
 assert.equal(await save({...update,revision:3,stage:'booked',amount:120000,withdraw:true}),200)
 assert.equal(await save({...update,revision:4,stage:'contacted'}),400)
 }
}
console.log('8 bilingual enquiry-to-booking flows, duplicate suppression and withdrawal passed')
const custom={lang:'de',days:7,slow:0,count:2,fav:0,from:1,option:0,month:'',avoid:35,extra:1,email:'memory@example.com',quote:true}
assert.equal((await intake(custom,'guide-request')).status,201)
for(const lang of ['en','de']){
 const r=(await (await run('/api/mani?lang='+lang)).json()).rows.find(x=>x.email===custom.email)
 assert.equal(r.brief.avoid.length,3)
 assert(r.brief.preference.includes(lang==='de'?'Venedig':'Venice'))
 assert(r.brief.choices.join(' ').includes('Munnar'))
 assert(r.brief.avoid.includes(lang==='de'?'Frühe Abfahrten':'Early starts'))
 assert(!r.itinerary.includes('Munnar'))
 assert.equal((await api(new Request(origin+r.guide_path),env)).status,200)
}
console.log('Bilingual planning brief and matching guide passed')
