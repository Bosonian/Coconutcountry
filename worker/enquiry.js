const labels={
 name:['Name','Name'],phone:['Phone','Telefon'],subject:['Subject','Betreff'],trip:['Trip','Reise'],travel:['Travel date','Reisedatum'],count:['Travellers','Personen'],call:['Preferred call date','Wunschtermin'],time:['Local time','Uhrzeit vor Ort'],zone:['Time zone','Zeitzone'],country:['Country','Land'],message:['Message','Nachricht']
}
export function enquiry(o){
 if(!o||!['contact','call','offer'].includes(o.source)||o.follow!==true||!['en','de'].includes(o.lang))return null
 const f={},direct=o.source==='contact'
 for(const k of Object.keys(labels)){
  const v=o[k]??''
  if(typeof v!=='string'||v.length>(k==='message'?1000:120)||v.includes('\0')||(k!=='message'&&/[\r\n]/.test(v)))return null
  f[k]=v.trim()
 }
 if(!f.name||direct&&(!f.subject||!f.message)||!direct&&!f.trip)return null
 if(f.count&&!/^([1-9]|[1-9][0-9]|100)$/.test(f.count))return null
 const today=new Date(Date.now()-43200000).toISOString().slice(0,10)
 for(const d of [f.call,f.travel])if(d&&(!/^20\d\d-\d\d-\d\d$/.test(d)||d<today||!Number.isFinite(Date.parse(d))||new Date(d).toISOString().slice(0,10)!==d))return null
 if(f.time&&!/^([01]\d|2[0-3]):[0-5]\d$/.test(f.time))return null
 if(o.method!==undefined){
  if(!['email','phone','whatsapp','video'].includes(o.method)||(['phone','whatsapp'].includes(o.method)&&(!/^[+0-9 ()-]{6,32}$/.test(f.phone)||f.phone.replace(/\D/g,'').length<6)))return null
  f.message=(o.lang==='de'?'Kontaktwunsch: ':'Reply via: ')+o.method+'\n'+f.message
 }
 const message=Object.keys(f).filter(k=>f[k]).map(k=>labels[k][+(o.lang==='de')]+': '+f[k]).join('\n')
 return {message,interest:direct?f.subject:f.trip,count:Number(f.count)||0,month:f.travel.slice(0,7)||null}
}
