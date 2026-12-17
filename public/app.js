const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const paths={heart:'M20.8 4.7a5.6 5.6 0 0 0-7.9 0l-.9.9-.9-.9a5.6 5.6 0 0 0-7.9 7.9L12 21l8.8-8.4a5.6 5.6 0 0 0 0-7.9Z',menu:'M2 6h20M2 12h20M2 18h20',left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',close:'M5 5l14 14m0-14L5 19',pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',sun:'M1 17h22M5 21h14M6 17a6 6 0 0 1 12 0M12 3v4M2 8l3 3M22 8l-3 3M6 4l1 2M18 4l-1 2',tour:'M2 20 9 5l5 10 3-6 6 11ZM6 12l3 1 3-1',leaf:'M12 20C3 20 2 14 2 9c6 0 10 5 10 11Zm0 0c9 0 10-6 10-11-6 0-10 5-10 11ZM7 10q0-4 5-8 5 4 5 8',map:'M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3ZM9 2v17M15 5v17'}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[k]+'"/></svg>'
all('i').forEach(e=>e.innerHTML=icon(e.dataset.i))
const offers=JSON.parse($('#catalogue').textContent)
const de=document.documentElement.lang==='de',t=(a,b)=>de?b:a,root=de?'/de/':'/'
const params=new URLSearchParams(location.search)
all('.languages a').forEach(a=>a.href+=location.search+location.hash)
window.addEventListener('pageshow',pinSync)
document.addEventListener('click',e=>{
 if(e.target.closest('.languages a')&&$('#quiz')&&location.hash==='#finder'){
 try{sessionStorage.setItem('keralaOffset',String(Math.max(0,Math.round(-$('#quiz').getBoundingClientRect().top))))}catch{}
 }
})
const filters=de?['Alle','Rundreisen','Ayurveda','Planung']:['All offers','Tours','Ayurveda','Planning']
const pinNames=['Kumarakom','Munnar','Fort Kochi',t('Marari · Ayurveda','Marari · Ayurveda'),'Thekkady','Marari','Alappuzha','Varkala','Kovalam']
const pinPaths=['kumarakom','munnar','fort-kochi','marari','thekkady','marari','houseboat','varkala','kovalam']
function localRead(k,empty){try{return JSON.parse(localStorage.getItem(k))??empty}catch{return empty}}
function localPut(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}}
const stored=localRead('keralaPins',[])
const pins=new Set(Array.isArray(stored)?stored.filter(n=>Number.isInteger(n)&&pinNames[n]):[])
function savedRoute(){const r=localRead('keralaTrip',null);return typeof r==='string'&&/^[a-z0-9=&%:,.-]{1,350}$/i.test(r)?r:''}
function pinSync(){
 all('[data-pin]').forEach(b=>b.setAttribute('aria-pressed',String(pins.has(+b.dataset.pin))))
 const count=saved.size+pins.size+Number(!!savedRoute())
 for(const badge of all('#saved b,#dockSaved b')){badge.hidden=!count;badge.textContent=count}
}
function collection(){
 const route=savedRoute()
 return '<div class="myPlaces">'+(route?'<div><a href="'+root+'?'+route+'#finder">'+t('Open saved itinerary','Gespeicherte Route öffnen')+'</a><button data-forget aria-label="'+t('Remove route','Route entfernen')+'">'+icon('close')+'</button></div>':'')+
 [...pins].map(n=>'<div><a href="'+root+pinPaths[n]+'/">'+pinNames[n]+'</a><button data-pin="'+n+'" aria-label="'+t('Remove ','Entfernen · ')+pinNames[n]+'">'+icon('close')+'</button></div>').join('')+
 (pins.size?'<a class="pill" href="'+root+'?collection=1#finder">'+t('Create my itinerary','Meine Route erstellen')+'</a>':'')+
 '<a class="link" href="'+root+'#places">'+t('Browse destinations','Reiseziele ansehen')+' →</a></div>'
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-pin]')
 if(b){const id=+b.dataset.pin;pins.has(id)?pins.delete(id):pins.add(id);localPut('keralaPins',[...pins]);pinSync();if(dialog.open)list()}
 if(e.target.closest('[data-collection]'))list()
 if(e.target.closest('[data-forget]')){localPut('keralaTrip',null);pinSync();list()}
 if(e.target.closest('.myPlaces a'))dialog.close()
})
$('#toTop').onclick=()=>{window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});$('header .wordmark').focus({preventScroll:true})}
function topVisibility(){$('#toTop').hidden=scrollY<innerHeight*.8}
window.addEventListener('scroll',topVisibility,{passive:true});topVisibility()
function measureEvent(event){
 if(navigator.globalPrivacyControl||navigator.doNotTrack==='1')return
 fetch('/api/journey',{method:'POST',keepalive:true,headers:{'content-type':'application/json','x-guide-request':'1'},body:JSON.stringify({event})}).catch(()=>{})
}
document.addEventListener('click',e=>{if(e.target.closest('a[href*="wa.me"]')&&!(document.body.classList.contains('hasResult')&&e.target.closest('.match,.quick')))measureEvent('whatsapp')})


let saved=new Set(),slide=0
try{saved=new Set(JSON.parse(localStorage.keralaSaved||'[]').filter(i=>offers[i]))}catch{}
function carousel(n){
slide=(n+3)%3;$('.hero').dataset.scene=[6,1,7][slide];all('.scene').forEach((e,i)=>e.classList.toggle('active',i===slide))
$('#loc').textContent=(de?['Backwaters von Alleppey','Teegärten von Munnar','Strand von Varkala']:['Alleppey Backwaters','Munnar Tea Gardens','Varkala Beach'])[slide]
if($('.coordinate'))$('.coordinate').textContent=['9.49° N  76.33° E','10.09° N  77.06° E','8.74° N  76.70° E'][slide]
$('#dots').innerHTML=[0,1,2].map(i=>'<span class="'+(i===slide?'on':'')+'"></span>').join('')
}
if($('#dots')){
 const hero=$('.hero'),images=all('.scene'),controls=$('.controls'),motion=matchMedia('(prefers-reduced-motion: reduce)')
 const togglePlay=document.createElement('button')
 togglePlay.id='rotation'
 togglePlay.type='button'
 controls.insertBefore(togglePlay,$('#next'))
 hero.classList.add('cinema')
 let paused=motion.matches,hover=false,inView=true,timer,cleanup
 function schedule(){
  clearTimeout(timer)
  const running=!paused&&!hover&&inView&&!document.hidden
  hero.classList.toggle('running',running)
  const label=paused?t('Play slideshow','Diashow starten'):t('Pause slideshow','Diashow pausieren')
  togglePlay.title=label
  togglePlay.setAttribute('aria-label',label)
  togglePlay.innerHTML='<svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" stroke="none">'+(paused?'<path d="M5 3L16 10L5 17Z"/>':'<path d="M5 4H8V16H5ZM12 4H15V16H12Z"/>')+'</svg>'
  $('#loc').setAttribute('aria-live',paused?'polite':'off')
  if(running)timer=setTimeout(()=>move(1),8000)
 }
 function move(direction){
  const next=(slide+direction+images.length)%images.length
  if(images[next].complete&&images[next].naturalWidth){
   clearTimeout(cleanup)
   images.forEach((img,i)=>img.classList.toggle('outgoing',i===slide))
   carousel(next)
   cleanup=setTimeout(()=>images.forEach(img=>img.classList.remove('outgoing')),2000)
  }
  schedule()
 }
 carousel(0)
 $('#prev').onclick=()=>{paused=true;move(-1)}
 $('#next').onclick=()=>{paused=true;move(1)}
 togglePlay.onclick=()=>{paused=!paused;hover=false;schedule()}
 hero.addEventListener('focusin',e=>{
  if(e.target.matches(':focus-visible')&&e.target!==togglePlay){paused=true;schedule()}
 })
 for(const region of [hero]){
  region.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hover=true;schedule()}})
  region.addEventListener('pointerleave',()=>{if(hover){hover=false;schedule()}})
 }
 hero.addEventListener('pointerdown',e=>{if(!togglePlay.contains(e.target)){paused=true;schedule()}})
 motion.addEventListener('change',()=>{if(motion.matches)paused=true;schedule()})
 document.addEventListener('visibilitychange',schedule)
 if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{
  inView=entry.isIntersecting;schedule()
 }).observe(hero)
 schedule()
}
if($('#filters'))$('#filters').innerHTML=filters.map((f,i)=>`<button>${i?'<i>'+icon(['','tour','leaf','map'][i])+'</i>':''}${f}</button>`).join('')
all('#filters button').forEach((b,i)=>b.onclick=()=>render(i))
function sync(){
pinSync()
all('.save').forEach(b=>{let i=+b.dataset.id;b.setAttribute('aria-pressed',saved.has(i));b.setAttribute('aria-label',(saved.has(i)?t('Unsave ','Entfernen – '):t('Save ','Speichern – '))+offers[i][4])})
try{localStorage.keralaSaved=JSON.stringify([...saved])}catch{}
}
function toggle(i){saved.has(i)?saved.delete(i):saved.add(i);sync()}
function render(f){
all('#filters button').forEach((b,i)=>b.setAttribute('aria-pressed',i===f))
$('#grid').innerHTML=offers.map(([poster,img,cat,tag,title,desc,price,unit],i)=>f&&cat!==f?'':`<article data-id="${i}"><figure><img src="/${img}.webp" alt=""><span class="tag">${tag}</span></figure><button class="save" data-id="${i}">${icon('heart')}</button><h3><button>${title}</button></h3><p>${desc}</p><div class="row"><span><strong>${price}</strong> ${unit}</span><button class="link">${t("View details","Details ansehen")}</button></div></article>`).join('')
all('article').forEach(a=>a.onclick=e=>e.target.closest('.save')?toggle(+a.dataset.id):details(+a.dataset.id));sync()
}
if($("#grid"))render(0);else sync()
const dialog=$('dialog')
function show(html){$('#body').innerHTML=html;if(!dialog.open)dialog.showModal();dialog.scrollTop=0;$('#close').focus({preventScroll:true})}
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog&& !dialog.getBoundingClientRect().toJSON) return;if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}}
function details(i,back=false){
const [poster,img,cat,tag,title,desc,price,unit,note,items]=offers[i]
show(`<img alt="" src="/${img}.webp"><div class="detail">${back?'<button class="link" id="back">'+t("Back to saved offers","Zurück zur Merkliste")+'</button>':''}<h2 id="title">${title}</h2><p>${desc}</p><strong>${price} ${unit}</strong><br>${note}<ul>${items.map(t=>'<li>'+t+'</li>').join('')}</ul><a class="link" target="_blank" rel="noopener" href="/${poster}.webp">${t("Open original offer","Originalangebot auf Englisch")}</a>${t("Confirm rates and availability with Coconut Country Holidays.","Bitte lassen Sie sich Preise und Verfügbarkeit von Coconut Country Holidays bestätigen.")}<div class="row"><a class="pill" target="_blank" rel="noopener" href="https://wa.me/916282554747?text=${encodeURIComponent(de?'Guten Tag, ich interessiere mich für '+title+' ('+price+' '+unit+'). Können Sie mir Preise und Verfügbarkeit bestätigen?':'Hello, I’m interested in '+title+' ('+price+' '+unit+'). Could you confirm availability and pricing?')}">${t("Enquire on WhatsApp","Per WhatsApp anfragen")}</a><a class="pill gold" href="${root}plan/?offer=${i}">${t("Request a call","Rückruf anfragen")}</a></div></div>`)
if(back)$('#back').onclick=list
}
function list(){
show('<div class="detail"><h2 id="title">'+t("My Kerala collection","Meine Kerala-Sammlung")+'</h2>'+collection()+(saved.size?[...saved].map(i=>`<div class="item"><img alt="" src="/${offers[i][1]}.webp"><button data-open="${i}">${offers[i][4]}<br>${offers[i][6]} ${offers[i][7]}</button><button data-remove="${i}" aria-label="${t("Remove","Entfernen –")} ${offers[i][4]}">${icon('close')}</button></div>`).join(''):'<p>'+t("Tap the heart on any offer to save it here on this device.","Tippen Sie auf das Herz, um ein Angebot auf diesem Gerät zu speichern.")+'</p><a class="pill" href="'+root+'offers/" id="browse">'+t("Browse offers","Zu den Angeboten")+'</a>')+'</div>')
all('[data-open]').forEach(b=>b.onclick=()=>details(+b.dataset.open,true));all('[data-remove]').forEach(b=>b.onclick=()=>{toggle(+b.dataset.remove);list()});if($('#browse'))$('#browse').onclick=()=>dialog.close()
}
$('#saved').onclick=$('#dockSaved').onclick=list
$('#more').onclick=()=>{show($('#moreLinks').innerHTML);if(document.body.classList.contains('hasResult'))all('.moreLinks a').filter(a=>/\/(plan|contact)\/$/.test(a.pathname)).forEach(a=>a.href+='?route=1')}
document.addEventListener('click',e=>{
 const external=e.target.closest('a[href*="wa.me"],a[href^="mailto:"]')
 if(!external||!external.closest('.match,.quick')||!document.body.classList.contains('hasResult'))return
 e.preventDefault()
 const wa=external.href.includes('wa.me')
 show('<div class="detail"><h2 id="title">'+(wa?'WhatsApp':'E-Mail')+'</h2><p>'+t('Your itinerary will open as a draft. Our team only receives it if you send it. For a tracked enquiry, use the form instead.','Ihre Route öffnet sich als Entwurf. Erst beim Senden erreicht sie unser Team. Für eine Anfrage mit Referenznummer nutzen Sie das Formular.')+'</p><a id="openDraft" class="pill" rel="noopener" target="_blank">'+t('Open draft','Entwurf öffnen')+'</a><a class="link" style="min-height:48px" href="'+root+'plan/?route=1&via='+(wa?'whatsapp':'email')+'">'+t('Use the enquiry form','Zum Anfrageformular')+'</a></div>')
 $('#openDraft').href=external.href
})
const compact=matchMedia('(max-width: 960px)')
compact.addEventListener('change',()=>{if(!compact.matches&&dialog.open&&dialog.querySelector('.moreLinks'))dialog.close()})
if($('#quiz')&&'IntersectionObserver' in window){
 const quiz=$('#quiz')
 let visible=false
 const updateDock=()=>document.body.classList.toggle('answering',visible&&!!quiz.querySelector('.quizTop'))
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;updateDock()},{rootMargin:'-65px 0px -'+Math.min(265,Math.round(innerHeight*.36))+'px 0px'}).observe(quiz)
 new MutationObserver(updateDock).observe(quiz,{childList:true})
}
const pics=all('.photo'),groups=all('#galleryFilters button')
function filterPics(k){
groups.forEach((b,j)=>b.setAttribute('aria-pressed',j===k))
pics.forEach(p=>p.hidden=!!k&&Number(p.dataset.group)!==k)
}
groups.forEach((b,j)=>b.onclick=()=>filterPics(j))
let activePhoto
function viewPhoto(i){
const visible=pics.filter(p=>!p.hidden)
activePhoto=(i+visible.length)%visible.length
const img=visible[activePhoto].querySelector('img')
dialog.classList.add('light')
show(`<img src="${img.src}" alt=""><div class="caption"><button aria-label="${t('Previous','Zurück')}">${icon('left')}</button><span id="title">${img.alt}</span><button aria-label="${t('Next','Weiter')}">${icon('right')}</button></div>`)
all('.caption button').forEach((b,j)=>b.onclick=()=>viewPhoto(activePhoto+(j?1:-1)))
}
pics.forEach(p=>p.onclick=()=>viewPhoto(pics.filter(x=>!x.hidden).indexOf(p)))
dialog.addEventListener('close',()=>dialog.classList.remove('light'))
dialog.onkeydown=e=>{if(dialog.classList.contains('light')&&['ArrowLeft','ArrowRight'].includes(e.key))viewPhoto(activePhoto+(e.key==='ArrowLeft'?-1:1))}
const form=$('.contact form')
if(form){
const d=new Date()
all('input[type=date]').forEach(a=>a.min=new Date(+d-d.getTimezoneOffset()*60000).toISOString().slice(0,10))
if(form.querySelector('select')){
 const method=document.createElement('label')
 method.className='wide'
 method.innerHTML=t('How should we reply?','Wie dürfen wir antworten?')+'<select name="method">'+['Email','WhatsApp',t('Telephone','Telefon'),t('Video call','Videoanruf')].map((x,i)=>'<option value="'+i+'">'+x+'</option>').join('')+'</select>'
 form.querySelector('input[type=email]').closest('label').after(method)
 const phone=form.querySelector('input[type=tel]'),pick=method.querySelector('select')
 const update=()=>{
 const need=['1','2'].includes(pick.value)
 phone.required=need;phone.closest('label').hidden=!need
 if(!need)phone.value=''
 for(const x of [form.querySelector('input[type=time]'),form.querySelectorAll('input[type=date]')[1]]){x.closest('label').hidden=+pick.value<2;if(+pick.value<2)x.value=''}
 form.querySelector('[value=desk]').textContent=+pick.value<2?t('Send enquiry','Anfrage senden'):t('Request a call','Gespräch anfragen')
 }
 if(params.get('via')==='whatsapp')pick.value='1'
 else if(params.has('offer'))pick.value='2'
 phone.oninput=()=>phone.setCustomValidity(needPhone()&&phone.value.replace(/\D/g,'').length<6?t('Enter a phone number with country code.','Bitte geben Sie Ihre Telefonnummer mit Ländervorwahl ein.'):'')
 function needPhone(){return phone.required}
 phone.pattern='[+0-9 \\(\\)\\-]{6,32}'
 pick.onchange=()=>{update();phone.oninput()};update()
}

if(params.has('offer')&&/^[0-5]$/.test(params.get('offer')))$('textarea').value=t('I am interested in ','Ich interessiere mich für ')+offers[params.get('offer')][4]+'.'
if(params.has('trip'))form.querySelector('select:not([name=method])').selectedIndex=/^[0-3]$/.test(params.get('trip'))?Number(params.get('trip'))+1:0
if(params.has('route')){
 try{const brief=JSON.parse(sessionStorage.getItem('journeyHandoff'))[de?'de':'en']
 if(brief){$('textarea').value=[$('textarea').value,brief.summary].filter(Boolean).join('\n').slice(0,1000);if(form.querySelector('[type=number]'))form.querySelector('[type=number]').value=brief.count}
 }catch{}
}
form.onsubmit=async e=>{
e.preventDefault()
if(!e.submitter||e.submitter.value==='desk'){
 const status=$('#receipt'),button=form.querySelector('[value=desk]')
 if(button.disabled)return
 const read=(a,b)=>form.elements.namedItem(t(a,b))?.value.trim()||''
 const planning=!!form.querySelector('select'),offer=planning&&/^[0-5]$/.test(params.get('offer')||'')
 const data={lang:de?'de':'en',source:planning?(offer?'offer':'call'):'contact',name:read('Name','Name'),email:read('Email','E-Mail'),phone:read('Phone','Telefon'),subject:read('Subject','Betreff'),message:read('Message','Nachricht'),trip:offer?offers[params.get('offer')][4]+' / '+read('Trip','Reise'):read('Trip','Reise'),travel:read('Travel date','Reisedatum'),count:read('Travellers','Personen'),call:read('Preferred call date','Wunschtermin'),time:read('Local time','Uhrzeit vor Ort'),country:read('Country','Land'),zone:planning?Intl.DateTimeFormat().resolvedOptions().timeZone:'',website:read('website','website'),request:true,follow:true}
 if(planning){const m=form.elements.method;data.method=['email','whatsapp','phone','video'][m.selectedIndex]}
 const controls=[...form.elements]
 controls.forEach(x=>x.disabled=true)
 status.textContent=t('Sending…','Wird gesendet …')
 try{
 const res=await fetch('/api/enquiry',{method:'POST',headers:{'Content-Type':'application/json','X-Guide-Request':'1'},signal:AbortSignal.timeout?.(16000),body:JSON.stringify(data)})
 if(!res.ok){
 if([400,429].includes(res.status)){status.textContent=res.status===429?t('Please try again later or contact us directly.','Bitte versuchen Sie es später oder kontaktieren Sie uns direkt.'):t('Check your name, email, message and dates.','Bitte prüfen Sie Name, E-Mail, Nachricht und Termine.');return}
 throw Error()
 }
 const reply=await res.json()
 if(reply.result!=='received'||!/^[A-F0-9]{10}$/.test(reply.reference))throw Error()
 form.replaceChildren(status);status.className='wide'
 status.textContent=t('Thank you. Our team has received your enquiry. We’ll reply using the contact details you provided. Your reference is ','Vielen Dank. Ihre Anfrage ist bei uns eingegangen. Wir melden uns über die angegebenen Kontaktdaten. Ihre Referenznummer lautet ')+reply.reference+'.'
 status.focus()
 }catch{status.textContent=t('We could not confirm receipt. Retry or use the email or WhatsApp option below.','Eingang unbestätigt. Bitte erneut versuchen oder unten E-Mail oder WhatsApp wählen.')}
 finally{controls.forEach(x=>x.disabled=false)}
 return
}
const heading=$('select')?t('Request for a planning call','Anfrage für ein Planungsgespräch'):t('Travel enquiry','Reiseanfrage')
const msg=heading+(form.elements.method?' · '+form.elements.method.selectedOptions[0].text:'')+'\n\n'+[...new FormData(form)].filter(([k,v])=>k!=='website'&&k!=='method'&&v.trim()).map(([k,v])=>k+': '+v.trim()).join('\n')+($('select')?'\n'+t('Time zone','Zeitzone')+': '+Intl.DateTimeFormat().resolvedOptions().timeZone:'')
$('#draftBackup textarea').value=msg
$('#draftBackup').hidden=false
if(e.submitter?.value==='wa')window.open('https://wa.me/916282554747?text='+encodeURIComponent(msg),'_blank','noopener')
else location.href='mailto:info@coconutcountryholidays.com?subject='+encodeURIComponent(heading)+'&body='+encodeURIComponent(msg)
}
form.oninput=()=>{$('#draftBackup').hidden=true;$('#draftBackup textarea').value=''}
$('#draftHelp').hidden=true
form.hidden=false
}

if($('.voyage')){
 const stage=$('.voyage'),fan=$('.fan'),cards=all('.leaf'),views=all('.vista'),ticks=all('.ticks span')
 const word=stage.querySelector('.journeyTitle em')
 const motion=matchMedia('(prefers-reduced-motion: reduce)'),play=$('#autoplay'),heart=$('.keepView')
 let current=0,stopped=motion.matches,onScreen=true,held=false,timer,down,swipeUntil=0,settled=0,layer=0
 function schedule(){
  clearTimeout(timer)
  const running=onScreen&&!document.hidden&&!stopped&&!held
  stage.classList.toggle('playing',running)
  const label=stopped?t('Play slideshow','Diashow starten'):t('Pause slideshow','Diashow pausieren')
  play.setAttribute('aria-label',label)
  play.title=label
  play.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+(stopped?'M7 4L20 12 7 20Z':'M6 5H10V19H6ZM14 5H18V19H14Z')+'"/></svg>'
  $('.spoken').setAttribute('aria-live',stopped?'polite':'off')
  if(running)timer=setTimeout(()=>shift(1,false),8000)
 }
 function shift(delta,manual=true){
  if(manual)stopped=true
  const size=cards.length, next=(current+delta+size)%size
  const photo=cards[next].querySelector('img')
  if(!photo.naturalWidth){
   if(!manual&&photo.complete&&Math.abs(delta)<size-1){shift(delta+1,false);return}
   if(manual&&!photo.complete)photo.decode().then(()=>{if((current+delta+size)%size===next)shift(delta)}).catch(()=>{})
   schedule();return
  }
  const transfer=cards[current]===document.activeElement
  current=next
  settled=performance.now()+(motion.matches?0:880)
  layer=1-layer
  // Both exposures share the slideshow clock and reuse the decoded card.
  const key=Number(cards[current].dataset.key)
  stage.dataset.place=key
  word.style.setProperty(layer?'--second':'--first','url("'+photo.src+'")')
  word.style.setProperty(layer?'--second-y':'--first-y',['49%','46%','51%','','58%','62%','63%','48%','44%'][key])
  word.classList.toggle('alternate',!!layer)
  views[layer].src=photo.src
  views[layer].classList.add('selected')
  views[1-layer].classList.remove('selected')
  cards.forEach((card,j)=>{
   const pos=(j-current+size+3)%size-3
   card.dataset.offset=pos
   card.tabIndex=pos?-1:0
   card.setAttribute('aria-hidden',String(!!pos))

   ticks[j].classList.toggle('lit',!pos)
  })
  heart.dataset.pin=key
  heart.setAttribute('aria-label',t('Save ','Merken · ')+pinNames[key])
  pinSync()
  $('.number').textContent=String(current+1).padStart(2,'0')
  schedule()
  $('.spoken').textContent=pinNames[key]+' · '+cards[current].querySelector('.leafTitle span').textContent
  if(transfer)cards[current].focus({preventScroll:true})
 }
 $('#rewind').onclick=()=>shift(-1)
 $('#advance').onclick=()=>shift(1)
 play.onclick=()=>{stopped=!stopped;held=false;schedule()}
 fan.addEventListener('click',e=>{
  if(performance.now()<swipeUntil){e.preventDefault();e.stopPropagation();return}
  const link=e.target.closest('.leaf')
  if(link&&e.detail&&performance.now()<settled&&!+link.dataset.offset){e.preventDefault();return}
  if(link&&+link.dataset.offset){e.preventDefault();shift(+link.dataset.offset)}
 },true)
 fan.ondragstart=e=>e.preventDefault()
 fan.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0||heart.contains(e.target))return
  down={id:e.pointerId,x:e.clientX,y:e.clientY}
  e.target.setPointerCapture(e.pointerId)
 })
 fan.addEventListener('pointercancel',()=>down=null)
 fan.addEventListener('pointerup',e=>{
  if(!down||down.id!==e.pointerId)return
  const x=e.clientX-down.x,y=e.clientY-down.y
  down=null
  if(Math.abs(x)>32&&Math.abs(x)>Math.abs(y)*1.25){
   swipeUntil=performance.now()+350;shift(x<0?1:-1)
  }
 })
 $('.reel').addEventListener('keydown',e=>{
  if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();shift(e.key==='ArrowRight'?1:-1)}
 })
 stage.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible')){stopped=true;schedule()}})
 stage.addEventListener('pointerdown',e=>{if(!play.contains(e.target)){stopped=true;schedule()}})
 for(const el of [$('.voyage .reel'),$('.discover')]){
  el.onpointerenter=e=>{if(e.pointerType==='mouse'){held=true;schedule()}}
  el.onpointerleave=()=>{if(held){held=false;schedule()}}
 }
 motion.addEventListener('change',()=>{if(motion.matches)stopped=true;schedule()})
 document.addEventListener('visibilitychange',schedule)
 if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{
  onScreen=entry.isIntersecting;schedule()
 }).observe(stage)
 schedule()
}
