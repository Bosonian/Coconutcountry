import {custom,memories,style,index,destinations,pictures,preference,stopsFor,boundaries,decisions,concerns,suggestions} from './taste.js?v=24'
(()=>{
const box=$('#quiz'),key='keralaRouteV2'
const defaultChat=$('#chat').href
const initial={step:5,avoid:0,extra:-1,from:0,option:0,fav:0,days:7,slow:false,count:2,month:''}
let state={...initial}
try{const old=JSON.parse(sessionStorage.getItem(key));if(old&&[0,1,2,3,4,5,6,7].includes(old.step)&&[0,1].includes(old.option)&&Number.isInteger(old.from)&&memories(de)[old.from]?.[1].includes(old.fav)&&typeof old.slow==="boolean"&&[5,7,10,14].includes(old.days)&&Number.isInteger(old.count)&&old.count>=1&&old.count<=30&&typeof old.month==='string'&&/^(20\d{2}-(0[1-9]|1[012]))?$/.test(old.month))state={...initial,...old,step:old.step===0&&!old.from&&old.avoid===undefined?5:old.step,avoid:Number.isInteger(old.avoid)&&old.avoid>=0&&old.avoid<128?old.avoid:0,extra:Number.isInteger(old.extra)&&old.extra>=0&&old.extra<9&&index[old.extra]!==index[old.fav]?old.extra:-1}}catch{}
const landscape=t(['Old town & food','Tea country','Forest walks','Lakeside stays','Quiet beaches','Backwater canals','Clifftop coast','Lighthouse bay'],['Altstadt und Küche','Teeberge','Waldwege','Wohnen am See','Ruhige Strände','Kanäle der Backwaters','Steilküste','Leuchtturmbucht'])
const places=['Fort Kochi','Munnar','Thekkady','Kumarakom','Marari','Alappuzha','Varkala','Kovalam']
const notes=t(['Watch the Chinese fishing nets rise off the waterfront. Leave the evening free for a walk and a local dinner.','Take the winding road into tea country. Ask about a visit to the Tea Museum on the Nallathanni estate.','Make time for a boat ride on Periyar Lake. We can check departure times for you.','Look for birds along Vembanad Lake. Ask about spending a night on a houseboat.','Walk past fishing boats in the morning and leave the afternoon open for the beach.'],['Beobachten Sie die chinesischen Fischernetze am Ufer. Lassen Sie den Abend bei einem Spaziergang und einem lokalen Gericht ausklingen.','Über Serpentinen geht es in die Teeregion. Fragen Sie nach einem Besuch im Teemuseum auf dem Nallathanni-Anwesen.','Planen Sie eine Bootsfahrt auf dem Periyar-See ein. Wir prüfen die Abfahrtszeiten für Sie.','Beobachten Sie Vögel am Vembanad-See. Fragen Sie nach einer Nacht auf dem Hausboot.','Spazieren Sie morgens an den Fischerbooten vorbei und halten Sie sich den Nachmittag für den Strand frei.'])

notes.push(...t(['Leave time for a ferry crossing and tea at a canal landing.','Watch the light change from the cliff path. Check beach access before taking the steps.','Follow the bay towards the lighthouse in the cool of the morning.'],['Planen Sie Zeit für die Fähre und einen Tee am Kanal ein.','Genießen Sie das Abendlicht auf dem Klippenweg und prüfen Sie den Strandzugang.','Folgen Sie morgens der Bucht in Richtung Leuchtturm.']))
const nights=n=>n+' '+t(n===1?'night':'nights',n===1?'Nacht':'Nächte')
const days=n=>n+' '+t('days','Tage')
const pace=()=>state.avoid&11?t('Fewer moves','Weniger Ortswechsel'):state.slow?t('Fewer moves','Weniger Ortswechsel'):t('More stops','Mehr Stationen')
const month=()=>state.month?new Date(state.month+'-01T12:00:00').toLocaleDateString(de?'de-DE':'en-GB',{month:'long',year:'numeric'}):t('Flexible','Flexibel')
const party=()=>state.count+' '+t(state.count===1?'traveller':'travellers',state.count===1?'Person':'Personen')
function routeKey(){
 return new URLSearchParams({fav:state.fav,from:state.from,option:state.option,days:state.days,count:state.count,slow:+state.slow,avoid:state.avoid,extra:state.extra,stays:state.stays||'',month:state.month}).toString()
}
function restoreTrip(){
 if(params.has('place')&&/^[0-8]$/.test(params.get('place'))){
  state={...initial,step:4,fav:Number(params.get('place'))}
 }else if(params.has('collection')&&pins.size){
  const [fav,...other]=pins
  const ids=[...new Set([...pins].map(n=>index[n]))].slice(0,5).sort((a,b)=>a-b)
  state={...initial,fav,step:3,days:ids.length>=4?10:7}
  const stays=ids.map(id=>({id,n:1}))
  for(let n=0;n<state.days-1-stays.length;n++)stays[n%stays.length].n++
  state.stays=encodeStops(stays);measureEvent('result')
 }else if(params.has('fav')){
  const r={...initial,month:params.get('month')||'',step:3,slow:params.get('slow')==='1',stays:params.get('stays')||''}
  for(const k of ['fav','from','option','days','count','avoid','extra'])r[k]=Number(params.get(k))
  if(![5,7,10,14].includes(r.days)||!Number.isInteger(r.count)||r.count<1||r.count>30||!Number.isInteger(r.from)||!memories(de)[r.from]?.[1].includes(r.fav)||![0,1].includes(r.option)||!Number.isInteger(r.extra)||r.extra< -1||r.extra>8||index[r.extra]===index[r.fav]||!Number.isInteger(r.avoid)||r.avoid<0||r.avoid>127||! /^(20\d\d-(0[1-9]|1[012]))?$/.test(r.month)||(r.stays&&!custom(r)))return
  state=r
 }else return
 history.replaceState(null,'',root+'#finder')
}
function encodeStops(list){return list.map(p=>p.id+':'+p.n).join(',')}
function editTrip(){
 let draft=route()
 function redraw(){
 show(`<div class="detail editing"><h2 id="title">${t('Edit your route','Route bearbeiten')}</h2><p>${t('Keep your first choice or change it in the journal. Up to five stops.','Ihr erster Wunsch bleibt. Sie können ihn im Reisetagebuch ändern. Bis zu fünf Stationen.')}</p>
 ${draft.map(({id,n},i)=>`<div class="editRow"><label>${t('Stop','Station')} ${i+1}<select data-stop="${i}" ${id===index[state.fav]?'disabled':''}>${places.map((p,j)=>`<option value="${j}" ${id===j?'selected':draft.some(v=>v.id===j)?'disabled':''}>${p}</option>`).join('')}</select></label><label>${t('Nights','Nächte')}<input type="number" min="1" max="13" data-night="${i}" value="${n}"></label>${id!==index[state.fav]?'<button data-drop="'+i+'" aria-label="'+t('Remove ','Entfernen · ')+places[id]+'">'+icon('close')+'</button>':''}</div>`).join('')}
 <button class="link" id="addStop" ${draft.length===5?'disabled':''}>+ ${t('Add a stop','Station ergänzen')}</button><p role="status" id="nightTotal"></p><button class="pill" id="applyTrip">${t('Update route','Route übernehmen')}</button></div>`)
 function total(){
 const left=state.days-1-draft.reduce((a,b)=>a+b.n,0)
 $('#nightTotal').textContent=t('Nights left to allocate: ','Noch zu verteilende Nächte: ')+left+' / '+(state.days-1)
 }
 all('[data-night]').forEach(x=>x.oninput=()=>{draft[+x.dataset.night].n=Number(x.value);total()})
 all('[data-stop]').forEach(x=>x.onchange=()=>{draft[+x.dataset.stop].id=+x.value;redraw()})
 all('[data-drop]').forEach(x=>x.onclick=()=>{draft.splice(+x.dataset.drop,1);redraw()})
 $('#addStop').onclick=()=>{draft.push({id:places.findIndex((p,i)=>!draft.some(v=>v.id===i)),n:1});redraw()}
 $('#applyTrip').onclick=()=>{
 const stays=encodeStops(draft)
 if(!custom({...state,stays})){total();$('#nightTotal').textContent+=t(' · Keep at least one night per stop, match the trip length and respect your travel limits.',' · Mindestens eine Nacht je Ort. Bitte Reisedauer und Ihre Einschränkungen beachten.');return}
 state.stays=stays;state.extra=-1;dialog.close();render()
 }
 total()
 }
 redraw()
}
function actions(){
 return `<div class="tripActions"><button data-store>${icon('heart')}${t('Save route','Merken')}</button><button class="pill" data-quote>${t('Request a quote','Angebot anfragen')}</button></div>`
}
function toolsForTrip(){
 const remaining=[...pins].filter(k=>!route().some(x=>x.id===index[k]))
 return `<div class="adjust"><button data-edit>${t('Edit stops & nights','Orte & Nächte ändern')}</button><button data-length>${t('Duration & pace','Dauer & Tempo')}</button><button data-share>${t('Share route','Route teilen')}</button><button data-change>${t('Change destination','Ziel ändern')}</button></div><div id="saveNote" role="status"></div>
 ${remaining.length?'<p>'+t('Still in your collection: ','Noch in Ihrer Sammlung: ')+remaining.map(k=>pinNames[k]).join(', ')+'</p>':''}
 ${state.avoid&1&&[1,2].includes(index[state.fav])?'<button class="link" data-flat>'+t('Compare a lowland route via Kumarakom','Alternative im Tiefland mit Kumarakom ansehen')+'</button>':''}
 ${state.compare?'<button class="link" data-original>'+t('Return to the hills','Zurück zur Bergroute')+'</button>':''}`
}
function personalBrief(){
 return [preference(state,de),days(state.days),party(),month(),pace(),route().map(s=>places[s.id]+' '+nights(s.n)).join(' → '),concerns(state,de).length?t('Avoid: ','Vermeiden: ')+concerns(state,de).join(', '):'',...decisions(state,de)].filter(Boolean).join('\n')
}


if(!custom(state))delete state.stays
restoreTrip()
function route(){return stopsFor(state)}
function map(r){
const coords=[[130,63],[385,57],[395,180],[242,144],[128,129],[170,190],[197,243],[240,296]]
const path=r.map(({id})=>coords[id].join(',')).join(' ')
return `<svg class="map" viewBox="0 0 500 320" aria-hidden="true"><defs><pattern id="sea" width="38" height="19" patternUnits="userSpaceOnUse"><path d="M0 10q5 4 11 0t11 0" fill="none" stroke="#93bcb4"/></pattern><g id="hill"><path d="m0 22 17-22 16 22m-24-11 7 3 6-7m0 0 9-6 14 21"/></g><g id="palm"><path d="M0 0Q-7-17 1-30M-14-23Q-10-37 1-30Q9-35 15-23M-11-40Q-2-41 1-30Q4-44 13-38M1-30Q-8-28-6-20M1-30Q7-30 6-21"/></g></defs>
<rect width="500" height="320" fill="#e9ecd7"/><path id="coast" fill="#bcdbd2" d="M0 0H82Q90 26 113 69T128 105L143 166Q147 215 160 255T185 320H0Z"/><use href="#coast" style="fill:url(#sea)"/>
<path stroke="#b1d6cc" stroke-width="8" d="M137 98Q164 116 156 143T176 193Q195 220 181 253M181 215L209 220M165 172Q238 152 255 192T366 217"/>
<g stroke="#829e74" stroke-width="1.5"><use href="#hill" x="275" y="15"/><use href="#hill" x="305" y="24"/><use href="#hill" x="419" y="118"/><use href="#hill" x="386" y="126"/><use href="#hill" x="348" y="264"/><use href="#palm" x="122" y="187"/><use href="#palm" x="113" y="191" transform="translate(22 39) scale(.8)"/><use href="#palm" x="245" y="305"/></g>
<image href="/compass.svg" x="48" y="185" width="54" height="54"/>
<defs><mask id="ink"><polyline class="inkLine" fill="none" stroke="white" points="${path}" stroke-width="9" pathLength="1" stroke-dasharray="1"/></mask></defs>
<polyline mask="url(#ink)" points="${path}" fill="none" stroke="#ae522c" stroke-dasharray="5 6" stroke-width="2.6"/>
${r.map(({id},k)=>{const [x,y]=coords[id];return `<g transform="translate(${x} ${y})"><circle r="11" fill="#114c3b"/><text text-anchor="middle" fill="white" y="5" font-size="14">${k+1}</text><text x="${id>=5?68:id===4?-19:id===1?-4:0}" y="${id>=5?6:id===2?30:-19}" text-anchor="middle" font-size="18" font-weight="600" fill="#163f36">${places[id]}</text></g>`}).join('')}</svg>`
}
function matchOffer(){return state.fav===3&&!state.option?1:state.days===7&&route().map(s=>s.id).join(',')==='0,1,2,3'&&!(state.fav===0&&state.option)?0:2}
function guidePanel(){
 const query=lang=>'lang='+lang+'&'+routeKey()
 const download=lang=>`<a class="pill" download="Kerala-${lang}.pdf" href="/api/guide.pdf?${query(lang)}">${lang==='de'?'Deutsch':'English'} · PDF</a>`
 return `<section id="guidePanel" class="guidePanel"><div><small>${t('Take your route with you','Ihre Route zum Mitnehmen')}</small><h3>${t('Your personal travel guide','Ihr persönlicher Reiseführer')}</h3><p>${t('Three pages with your itinerary, local ideas for each stop and questions for our team. Download either language now, without an email address.','Drei Seiten mit Ihrer Route, Ideen für jede Station und Fragen an unser Team. Laden Sie beide Sprachversionen direkt und ohne E-Mail-Adresse herunter.')}</p><div class="send">${download(de?'de':'en')}${download(de?'en':'de')}</div><img src="/sketch.webp" alt=""></div>
 <form method="post" id="requestGuide"><h3>${t('Your guide and quote','Reiseführer und Angebot')}</h3>
 <label>${t('Email address','E-Mail-Adresse')}<input name="email" type="email" required maxlength="254" autocomplete="email" placeholder="name@example.com"></label>
 <label>${t('Guide language','Sprache des Reiseführers')}<select name="lang"><option value="en">English</option><option value="de" ${de?'selected':''}>Deutsch</option></select></label>
 <input type="text" name="website" hidden autocomplete="off" tabindex="-1">
 <label class="opt"><input type="checkbox" name="quote"><span>${t('Please email me a personalised quote for this itinerary.','Bitte senden Sie mir ein persönliches Angebot für diese Route.')}</span></label>
 <label class="opt"><input type="checkbox" name="follow"><span>${t('The Coconut Country Holidays team may also email me about planning this trip. Optional.','Das Team von Coconut Country Holidays darf mich auch per E-Mail zur Planung dieser Reise kontaktieren. Freiwillig.')}</span></label>
 <p class="fine">${t('Your PDF will download when we receive your request. Our team handles email delivery manually until automatic delivery is available. Our team prepares quotes separately.','Nach Eingang der Anfrage startet der PDF-Download. Bis zum automatischen Versand versendet unser Team den Reiseführer manuell. Angebote erstellen wir separat.')}</p>
 <details><summary>${t('How we use your details','So verwenden wir Ihre Angaben')}</summary><p class="fine">${t('The site owner stores your email, route preferences and follow-up choice in a private database to fulfil your request. Coconut Country Holidays may use these details to send your guide and, only if you opt in, discuss this trip. Records are cleared on the next request after 90 days. To withdraw permission or ask for deletion, email','Der Websitebetreiber speichert Ihre E-Mail-Adresse, Reisedaten und Kontaktwahl zur Bearbeitung Ihrer Anfrage in einer privaten Datenbank. Coconut Country Holidays darf diese Angaben für den Versand des Reiseführers und nur mit Ihrer Einwilligung für die Reiseberatung verwenden. Nach 90 Tagen werden die Daten bei der nächsten Anfrage gelöscht. Für Widerruf oder Löschung schreiben Sie an')} <a class="link" href="mailto:info@coconutcountryholidays.com">info@coconutcountryholidays.com</a></p></details>
 <button class="pill gold" type="submit">${t('Request my guide','Reiseführer anfordern')}</button><div role="status" aria-live="polite"></div></form></section>`
}
async function requestGuide(e){
 e.preventDefault()
 const form=e.currentTarget,button=form.querySelector('button'),status=form.querySelector('[role=status]'),data=new FormData(form)
 if(button.disabled)return
 form.elements.quote.disabled=true;form.elements.follow.disabled=true;form.elements.lang.disabled=true;form.elements.email.readOnly=true
 button.disabled=true
 status.textContent=t('Saving your request…','Anfrage wird gespeichert …')
 try{
 const res=await fetch('/api/guide-request',{method:'POST',signal:AbortSignal.timeout?.(16000),headers:{'Content-Type':'application/json','X-Guide-Request':'1'},body:JSON.stringify({lang:data.get('lang'),email:data.get('email').trim(),website:data.get('website'),quote:data.has('quote'),follow:data.has('quote')||data.has('follow'),request:true,stays:state.stays||undefined,days:state.days,count:state.count,month:state.month,fav:state.fav,from:state.from,option:state.option,avoid:state.avoid,extra:state.extra,slow:+state.slow})})
 const {result,reference}=await res.json()
 if(!res.ok){
 status.textContent=result==='month'?t('Go back and choose a current or future month.','Bitte gehen Sie zurück und wählen Sie den aktuellen oder einen späteren Monat.'):res.status===429?t('Please try again later or download the PDF now.','Bitte versuchen Sie es später erneut oder laden Sie das PDF direkt herunter.'):res.status===400?t('Please check your email address.','Bitte prüfen Sie Ihre E-Mail-Adresse.'):t('We could not confirm your request. Both PDF links are available.','Wir konnten Ihre Anfrage nicht bestätigen. Beide PDF-Links stehen zur Verfügung.')
 for(const el of form.elements){el.disabled=false;el.readOnly=false};return
 }
 if(!['queued','accepted','recorded'].includes(result))throw Error()
 const pdf=$('#guidePanel a[download="Kerala-'+data.get('lang')+'.pdf"]')
 form.replaceChildren(status)
 if(data.has('quote'))all('[data-quote]').forEach(x=>x.hidden=true)
 if(pdf)pdf.click()
 status.textContent=result==='accepted'?t('Your guide was accepted for delivery. Please check your inbox and spam folder.','Der Versand wurde angenommen. Bitte prüfen Sie Ihr Postfach und den Spam-Ordner.'):result==='recorded'?t('This guide was already requested today. Your earlier contact choice is unchanged.','Dieser Reiseführer wurde heute bereits angefordert. Ihre frühere Kontaktwahl bleibt unverändert.'):t('Request saved for manual delivery. No email has been sent yet. You can download your guide now.','Ihre Anfrage wurde für den manuellen Versand gespeichert. Es wurde noch keine E-Mail verschickt. Sie können das PDF sofort herunterladen.')
 if(data.has('quote'))status.textContent=t('Your quote request is with our team. ','Ihre Angebotsanfrage ist eingegangen. ')+status.textContent
 if(reference)status.textContent+=t(' Reference: ',' Referenz: ')+reference
 status.tabIndex=-1;status.focus()
 }catch{for(const el of form.elements){el.disabled=false;el.readOnly=false};status.textContent=t('Unable to confirm your request. Try again or download the PDF.','Anfrage nicht bestätigt. Bitte erneut versuchen oder das PDF herunterladen.')}
}

const prompts=memories(de)
function entrance(){
 return `<div class="opening"><div><h2>${t('What draws you to Kerala?','Was zieht Sie nach Kerala?')}</h2><p>${t('Tell us what you still think about from a past trip, or what you’d love to try next. We’ll find a place in Kerala that fits.','Welche Reise ist Ihnen in Erinnerung geblieben? Was möchten Sie als Nächstes erleben? Wir finden den passenden Ort in Kerala für Sie.')}</p>
 <div class="paths"><button data-memory><strong>${t('A place I loved','Ein Ort, den ich geliebt habe')}</strong><span>${t('Start with a favourite trip and the moment that stayed with you.','Beginnen Sie mit einer Reise und einem besonderen Moment.')}</span></button>
 <button data-taste><strong>${t('The way I like to travel','So reise ich gern')}</strong><span>${t('Choose what you’d like to make time for in Kerala.','Wählen Sie, wofür Sie sich in Kerala Zeit nehmen möchten.')}</span></button>
 <a href="${root}plan/"><strong>${t('I already have a plan','Ich habe schon einen Plan')}</strong><span>${t('Share your dates and ideas directly with our team.','Besprechen Sie Ihre Ideen und Termine direkt mit uns.')}</span></a></div></div>
 <img src="/kochilanes.webp" alt="${t('A sunlit lane in Fort Kochi','Sonnige Gasse in Fort Kochi')}"></div>`
}
function placesStep(){
 return `<h2>${t('Where would you go back to?','Wohin würden Sie gern zurückkehren?')}</h2><p>${t('Pick a place that reminds you of a holiday you loved.','Wählen Sie einen Ort, der Sie an eine schöne Reise erinnert.')}</p><div class="opts">${prompts.slice(1).map(([name],i)=>`<button data-place="${i+1}">${name}</button>`).join('')}</div>
 <button class="link" data-taste>${t('Somewhere else? Start with what you enjoyed.','Ein anderer Ort? Erzählen Sie, was Ihnen gefallen hat.')}</button>`
}
function scene(){
 const [where,ids,reasons]=prompts[state.from]
 return `<div class="momentTop"><div><h2>${state.from?t('What do you miss about ','Was vermissen Sie an ')+where+'?':t('What would you make time for?','Wofür möchten Sie sich Zeit nehmen?')}</h2><p>${t('Pick your first priority. You can add a second one later.','Was ist Ihnen am wichtigsten? Einen zweiten Wunsch können Sie später ergänzen.')}</p></div></div>
 <div class="interests">${ids.map((f,j)=>`<button data-choice="${f}"><img src="/${pictures[f]}.webp" alt=""><span>${reasons[j]}</span><small class="local">${destinations[f]}</small></button>`).join('')}</div>`
}
function limits(){
 return `<h2>${t('What would you rather avoid?','Worauf würden Sie lieber verzichten?')}</h2><p>${t('Choose as many as you like. We’ll adjust the route and flag anything that still needs a conversation.','Wählen Sie alles aus, was zutrifft. Wir passen die Route an und zeigen, was noch zu klären ist.')}</p><div class="limits">${boundaries(de).map((v,i)=>`<label><input type="checkbox" data-limit="${i}" ${state.avoid&(1<<i)?'checked':''}>${v}</label>`).join('')}</div><button class="pill" data-dates>${t('Continue to travel dates','Weiter zur Reisezeit')}</button>`
}
function reveal(){
 const {fav,from}=state,[where,ids,reasons]=prompts[from],profile=style(fav,de)
 return `<div class="portrait"><img src="/${pictures[fav]}.webp" alt=""><div><small>${t('A place to start','Ein erster Vorschlag')}</small><h2>${destinations[fav]}</h2><span class="local">${landscape[index[fav]]}</span><p class="recall">${where} · ${reasons[ids.indexOf(fav)]}</p><p>${profile.why}</p>
 <strong>${t('Which experience should we plan for you?','Was dürfen wir für Sie einplanen?')}</strong><div class="twoways">${profile.choices.map((choice,j)=>`<button data-option="${j}">${choice}</button>`).join('')}</div></div></div>`
}
function brief(){
 const {fav,option}=state,profile=style(fav,de,option)
 const where=memories(de)[state.from]
 const context=where[0]+' · '+where[2][where[1].indexOf(fav)]
 return `<div class="brief"><img src="/${pictures[fav]}.webp" alt=""><div><small>${t('Your Kerala travel journal','Ihr Kerala-Reisetagebuch')}</small><h3>${destinations[fav]} · ${profile.choices[option]}</h3><p>${context}</p><p>${decisions(state,de).join(' ')}</p>${state.avoid?`<details open><summary>${t('What you’d rather avoid','Was Sie vermeiden möchten')}</summary><ul>${suggestions(state,de).map((v,i)=>'<li><b>'+concerns(state,de)[i]+'</b> · '+v+'</li>').join('')}</ul></details>`:''}<button class="link" data-revisit>${t('Change this experience','Erlebnis ändern')}</button></div></div>`
}

function persist(){try{sessionStorage.setItem(key,JSON.stringify(state))}catch{}}
function render(move=true){
persist()
const {step,fav,days:d,slow,count}=state
box.dataset.place=[5,6,0].includes(step)?'':fav
const invitation=$('.voyage .discover span')
if(invitation)invitation.textContent=step===5?t('Let’s begin','Los geht’s'):step===3?t('View my route','Meine Route ansehen'):t('Continue planning','Weiterplanen')
let html=step!==5?`<div class="quizTop"><button class="link" data-back>${t('Back','Zurück')}</button><span>${step===6||step===0||step===4?'Find My Kerala':destinations[fav]}</span><button class="link" data-reset>${t('Restart','Neu starten')}</button></div>`:''
if(step===5)html=entrance()
if(step!==5)html+='<div class="milestones">'+t(['Memories','Preferences','Your route'],['Erinnerungen','Wünsche','Ihre Route']).map((v,i)=>'<span '+(i===(step===3?2:[0,6].includes(step)?0:1)?'aria-current="step"':'')+'>'+v+'</span>').join('')+'</div>'
if(step===6)html+=placesStep()
if(step===0)html+=scene()
if(step===7)html+=limits()
if(step===4)html+=reveal()
if(step===1||step===2)html+='<p class="choiceNote">'+style(fav,de).choices[state.option]+'</p>'
if(step===1)html+=`<h3>${t('How long do you have?','Wie viel Zeit haben Sie?')}</h3><div class="opts">${[5,7,10,14].map(n=>`<button data-days="${n}" aria-pressed="${n===d}">${days(n)}</button>`).join('')}</div><h3>${t('How do you like to travel?','Welches Reisetempo passt zu Ihnen?')}</h3><div class="opts">${t(['More stops','Fewer moves'],['Mehr Stationen','Weniger Ortswechsel']).map((v,i)=>`<button data-pace="${i}" aria-pressed="${!!i===slow}">${v}</button>`).join('')}</div><label class="second">${t('What else would you love to include? (optional)','Was wünschen Sie sich außerdem? (optional)')}<select id="extra"><option value="-1">${t('Keep the focus on my first choice','Bei meinem ersten Wunsch bleiben')}</option>${prompts[0][1].map((id,j)=>index[id]===index[fav]?'':`<option value="${id}" ${id===state.extra?'selected':''}>${prompts[0][2][j]}</option>`).join('')}</select></label><button class="pill" data-next>${t('What to avoid','Was ich vermeiden möchte')}</button>`
if(step===2){
const now=new Date(),min=now.getFullYear()+'-'+String(now.getMonth()+1).padStart(2,'0')
html+=`<h3>${t('Who’s coming along?','Mit wie vielen Personen reisen Sie?')}</h3><form id="timing"><label>${t('Travellers, including you','Reisende, Sie eingeschlossen')}<input type="number" min="1" max="30" required value="${count}"></label><label>${t('Travel month (optional)','Reisemonat (optional)')}<input type="month" min="${min}" max="2099-12" pattern="20[0-9]{2}-(0[1-9]|1[0-2])" placeholder="2027-04" value="${state.month}"></label><button class="pill">${t('Show my route','Meine Route anzeigen')}</button></form>`
}
if(step===3){
const r=route(), offer=matchOffer(), o=offers[offer],summary=[days(d),party(),month(),pace()].join(' · ')
const info=t('We’ll check transfers, availability and prices for your dates.','Wir prüfen Transfers, Verfügbarkeit und Preise für Ihre Reisedaten.')
const copy=t('Hello Coconut Country Holidays team, please send me a personalised quote for this Kerala trip.','Liebes Team von Coconut Country Holidays, bitte senden Sie mir ein persönliches Angebot für diese Kerala-Reise.')+'\n'+summary+'\n'+preference(state,de)+'\n'+decisions(state,de).join(' ')+'\n'+suggestions(state,de).join(' ')+'\n'+style(fav,de,state.option).ask+'\n'+r.map(({id,n})=>places[id]+' · '+nights(n)).join('\n')+'\n'+t('Offer of interest: ','Passendes Angebot: ')+o[4]

html+=actions()+brief()+toolsForTrip()+`<div class="result"><section><small>${summary}</small><h3>${t('Your Kerala route','Ihre Kerala-Route')}</h3>${map(r)}<p class="fine">${t('Sketch map · Not to scale','Kartenskizze · Nicht maßstabsgetreu')}</p></section><section>${r.map(({id,n},k)=>`<div class="stop"><b>${k+1}</b><div><strong>${places[id]} · ${nights(n)}</strong><span class="local">${landscape[id]}</span><p>${id===index[fav]?t('Ask us: ','Frage an uns: ')+style(fav,de,state.option).ask:notes[id]}</p></div></div>`).join('')}</section></div>
<div class="match"><div><small>${t('An offer to explore','Passendes Angebot')}</small><button class="link" data-offer>${o[4]}</button><p>${count===2?o[6]+' '+o[7]:t('Ask about pricing for your group.','Preis für Ihre Gruppe auf Anfrage.')}</p></div><div><h3>${t('Plan the details with us','Mit uns die Details planen')}</h3><p>${info} ${t('Review your route before sending.','Prüfen Sie vor dem Senden Ihre Route.')}</p><div class="send"><a class="link" href="https://wa.me/916282554747?text=${encodeURIComponent(copy)}" target="_blank" rel="noopener">WhatsApp</a><a class="link" href="mailto:info@coconutcountryholidays.com?subject=${encodeURIComponent(t('My Kerala route','Meine Kerala-Route'))}&body=${encodeURIComponent(copy)}">${t('Email our team','E-Mail an uns')}</a><a class="link" href="#guidePanel">${t('Free PDF guide','Reiseführer als PDF')}</a></div></div></div>`
}
document.body.classList.toggle('hasResult',step===3)
if(step!==3){
 $('#chat').href=defaultChat
 all('a[href$="?route=1"]').forEach(a=>a.href=a.pathname)
 try{sessionStorage.removeItem('journeyHandoff')}catch{}
}
all('.languages a').forEach(a=>a.href=(a.lang==='en'?'/':'/de/')+(step!==5?'#finder':''))
box.innerHTML=html+(step===3?guidePanel():'')
if(step===1)$('#extra').onchange=e=>{delete state.stays;state.extra=+e.target.value;persist()}
if(step===7)all('[data-limit]').forEach(el=>el.onchange=()=>{delete state.stays;state.avoid^=1<<Number(el.dataset.limit);persist()})
if(step===3){
 const f=$('#requestGuide'),q=f.elements.quote,follow=f.elements.follow
 f.onsubmit=requestGuide
 $('#chat').href=$('.match a[href*="wa.me"]').href
 const handoff={}
 for(const german of [false,true]){
 const code=german?'de':'en'
 handoff[code]={count,summary:[preference(state,german),d+(german?' Tage':' days'),count+(german?' Personen':' travellers'),state.month,(state.slow||state.avoid&11)?(german?'Weniger Ortswechsel':'Fewer moves'):(german?'Mehr Stationen':'More stops'),route().map(s=>places[s.id]+' ('+s.n+')').join(' → '),concerns(state,german).length?(german?'Vermeiden: ':'Avoid: ')+concerns(state,german).join(', '):'',...decisions(state,german)].filter(Boolean).join('\n')}
 }
 try{sessionStorage.setItem('journeyHandoff',JSON.stringify(handoff))}catch{}
 all('a[href="'+root+'plan/"],a[href="'+root+'contact/"]').forEach(a=>{if(!box.contains(a))a.href+='?route=1'})
 q.onchange=()=>{
 follow.closest('label').hidden=q.checked
 f.querySelector('button').textContent=q.checked?t('Request quote and guide','Angebot und Reiseführer anfordern'):t('Request my guide','Reiseführer anfordern')
 }
 $('[data-quote]').onclick=()=>{
 if(!q.isConnected){render(false);$('[data-quote]').click();return}
 const checkbox=$('#requestGuide input[name=quote]')
 checkbox.checked=true;checkbox.onchange()
 $('#requestGuide input[name=email]').focus({preventScroll:true})
 $('#requestGuide').scrollIntoView({block:'center'})
 }
}
if(move){box.focus({preventScroll:true});box.scrollIntoView({block:'start'})}
if(step===2)$('#timing').onsubmit=e=>{e.preventDefault();state.count=Number($('#timing input').value);const input=$('#timing input[type=month]')
if(input.value&&(input.value<input.min||input.value>input.max)){
 input.setCustomValidity(t('Choose a current or future month through December 2099.','Wählen Sie einen Monat ab jetzt bis Dezember 2099.'));input.oninput=()=>input.setCustomValidity('');input.reportValidity();return
}
state.month=input.value;measureEvent('result');state.step=3;render()}
}
box.onclick=e=>{
const b=e.target.closest('button');if(!b)return
const a=b.dataset
if('memory'in a)state.step=6
else if('taste'in a){state.from=0;state.step=0}
else if('place'in a){state.from=+a.place;state.fav=prompts[state.from][1][0];state.step=0}
else if('dates'in a)state.step=2
else if('choice'in a){state.fav=+a.choice;state.extra=-1;state.step=4;state.option=0}
else if('option'in a){state.option=+a.option;state.step=1}
else if('revisit'in a)state.step=4
else if('days'in a)state.days=+a.days
else if('pace'in a)state.slow=!!+a.pace
else if('next'in a)state.step=7
else if('back'in a)state.step=[state.from?6:5,4,7,2,0,5,5,1][state.step]
else if('reset'in a)state={...initial}
else if('offer'in a){
details(matchOffer())
$('#body a[href*="plan/"]').href+='&route=1'
$('#body a[href*="wa.me"]').href=$('.match a[href*="wa.me"]').href
return
}
else if('store'in a){
 const done=localPut('keralaTrip',routeKey());pinSync()
 b.textContent=done?t('Saved ✓','Gemerkt ✓'):t('Storage blocked','Speicher gesperrt')
 return
}
else if('share'in a){
 const link=location.origin+root+'?'+routeKey()+'#finder'
 show('<div class="detail"><h2 id="title">'+t('Share your route','Route teilen')+'</h2><p>'+t('Anyone with this link can see your choices, dates and group size. No contact details are included.','Wer den Link hat, sieht Wünsche, Reisezeit und Gruppengröße. Kontaktdaten sind nicht enthalten.')+'</p><input readonly aria-label="Link"><button class="pill" id="copyRoute">'+t('Copy link','Link kopieren')+'</button></div>')
 $('#body input').value=link
 $('#copyRoute').onclick=async()=>{try{await navigator.clipboard.writeText(link);$('#copyRoute').textContent=t('Copied','Kopiert')}catch{$('#body input').select()}}
 return
}
else if('edit'in a)return editTrip()
else if('length'in a)state.step=1
else if('change'in a){state.from=0;state.step=0}
else if('flat'in a){state={...state,compare:{...state},from:0,fav:0,option:1,extra:-1,stays:''}}
else if('original'in a&&state.compare)state=state.compare
else if(b.id==='print')return window.print()
else return
if('choice'in a||'days'in a||'pace'in a||'place'in a||'taste'in a){delete state.stays;delete state.compare}
if('memory'in a||'taste'in a){measureEvent('start');delete state.compare}
if('reset'in a||'change'in a)delete state.compare
if('days'in a||'pace'in a){
 const k='days'in a?'days':'pace'
 all('[data-'+k+']').forEach(el=>el.setAttribute('aria-pressed',String(el===b)));persist();return
}
render()
}
render(false)
if(location.hash==='#finder')requestAnimationFrame(()=>{
 box.scrollIntoView({block:'start'})
 try{
 const top=Number(sessionStorage.getItem('keralaOffset'));sessionStorage.removeItem('keralaOffset')
 if(top>0)window.scrollBy(0,Math.min(top,box.offsetHeight-90)+95)
 }catch{}
})
})()
