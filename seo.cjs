const fs=require('node:fs')
const origin=new URL(process.env.SITE_ORIGIN||'https://coconut-country-holidays-kerala.flyingshadow.chatgpt.site').origin
if(!origin.startsWith('https://'))throw Error('Use an HTTPS site origin')
const brand='Coconut Country Holidays'
const escape=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
const pages=[
 ['Private Kerala Tours & Custom Itineraries','Kerala Rundreisen individuell planen','Build a private Kerala itinerary around your interests. Choose tea hills, backwaters or the coast, download a free PDF and ask our team for a quote.','Planen Sie Ihre private Kerala-Rundreise mit Teebergen, Backwaters und Strand. Erstellen Sie Ihre Route, laden Sie das PDF herunter und fragen Sie ein Angebot an.'],
 ['Meet Mani & Our Kerala Travel Team','Mani und unser Reiseteam für Kerala','Meet Mani, founder of Coconut Country Holidays, and see how our team turns your travel memories into a private journey through Kerala.','Lernen Sie unseren Gründer Mani kennen und erfahren Sie, wie unser Team aus Ihren Reiseerinnerungen eine individuelle Kerala-Reise entwickelt.'],
 ['Private Kerala & South India Itineraries','Private Rundreisen durch Kerala und Südindien','Compare private trips through Kerala and Tamil Nadu, Ayurveda stays and the Golden Triangle. Choose a starting route and adapt it with our team.','Vergleichen Sie Reisen durch Kerala und Tamil Nadu, Ayurveda-Aufenthalte und das Goldene Dreieck. Passen Sie Ihre Wunschroute mit uns an.'],
 ['Kerala Tour Packages & Ayurveda Offers','Kerala-Reiseangebote und Ayurveda','Compare Kerala tour prices, seven-day itineraries, private tours and Ayurveda stays. Review what each offer includes and request a quote for your dates.','Vergleichen Sie Preise und Leistungen für eine Woche in Kerala, private Rundreisen und Ayurveda-Aufenthalte. Fragen Sie Ihren Wunschtermin an.'],
 ['Kerala & India Travel Photos','Reisebilder aus Kerala und Indien','Explore tea gardens, houseboats, coastal villages and cultural performances in our India photo gallery. Filter by landscape, water or culture.','Entdecken Sie Teegärten, Hausboote, Küstenorte und Kultur in unserer Indien-Fotogalerie. Filtern Sie nach Natur, Wasser oder Kultur.'],
 ['Kerala Travel Guide | 8 Places to Visit','Kerala-Reiseführer für acht Reiseziele','Compare eight destinations in Kerala, from Fort Kochi to Munnar and the backwaters. Save a favourite or start a personal route from a travel story.','Entdecken Sie acht Reiseziele in Kerala, von Fort Kochi über Munnar bis zu den Backwaters. Merken Sie sich Lieblingsorte für Ihre eigene Route.'],
 ['Contact Our Kerala Travel Team','Kontakt zum Kerala-Reiseteam','Contact Coconut Country Holidays about a Kerala trip. Send a question, email our team or call +91 62825 54747 to discuss your plans.','Fragen zu einer Kerala-Reise? Schreiben Sie Coconut Country Holidays eine Nachricht oder erreichen Sie unser Team unter +91 62825 54747.'],
 ['Request a Private Kerala Tour Quote','Angebot für Ihre Kerala-Reise anfragen','Tell us your travel dates, group size and interests. Request a tailor-made Kerala quote and choose a reply by email, WhatsApp, phone or video call.','Teilen Sie uns Reisezeit, Personenzahl und Wünsche mit. Fordern Sie ein individuelles Angebot per E-Mail, WhatsApp, Telefon oder Videoanruf an.'],
 ['Munnar Tea Gardens & Scenic Walks','Munnar – Teeplantagen und Wanderungen','Plan time in Munnar for a tea garden walk or a scenic drive. Compare both options and see how the hill country fits into a private Kerala tour.','Planen Sie einen Spaziergang durch die Teegärten von Munnar oder eine Panoramafahrt. So passen die Westghats in Ihre Kerala-Rundreise.'],
 ['Alappuzha (Alleppey) Houseboats & Canals','Alappuzha (Alleppey) – Hausboot und Kanäle','Compare an overnight houseboat stay in Alleppey with a smaller canoe trip through Alappuzha’s canals. Plan your time on the Kerala backwaters.','Vergleichen Sie eine Hausbootnacht in Alleppey mit einer Kanufahrt durch die Kanäle von Alappuzha. Planen Sie Ihre Zeit in den Backwaters.'],
 ['Varkala Beach & Cliff Walks','Varkala – Strand und Klippenwege','Choose a cliff walk at sunset or a morning on Varkala Beach. See what to consider about steps and access before adding the coast to your route.','Planen Sie einen Strandmorgen oder einen Abend auf dem Klippenweg in Varkala. Erfahren Sie, worauf es beim Zugang zum Strand ankommt.'],
 ['Kovalam Beach & Lighthouse Bay','Kovalam – Strand und Leuchtturm','Plan a walk towards the lighthouse or a quiet stay on Kovalam’s bay. Compare nearby coastal towns and choose your Kerala beach stop.','Planen Sie einen Spaziergang zum Leuchtturm oder einen ruhigen Aufenthalt in der Bucht von Kovalam. Vergleichen Sie die Küstenorte Keralas.'],
 ['Marari Beach & Slow Coastal Stays','Marari Beach – Strand und Erholung','Make time for Marari Beach on your Kerala itinerary. Compare a quiet coastal stay with a visit to the nearby backwaters and save your favourite.','Planen Sie Zeit am Strand von Marari ein und kombinieren Sie entspannte Tage am Meer mit einer Bootsfahrt in den Backwaters.'],
 ['Kumarakom Backwaters & Lake Stays','Kumarakom – Backwaters und Vembanad-See','Stay by Lake Vembanad in Kumarakom or sleep on a houseboat. Compare a day cruise and overnight trip before planning your Kerala backwaters stay.','Wohnen Sie in Kumarakom am Vembanad-See oder auf einem Hausboot? Vergleichen Sie eine Tagesfahrt mit einer Nacht auf dem Wasser.'],
 ['Fort Kochi Food Walks & Old Streets','Fort Kochi – Altstadt und kulinarische Rundgänge','Explore Fort Kochi on foot, from the fishing nets to shaded streets and tea stops. Choose a guided food walk or a free afternoon in the old town.','Entdecken Sie Fort Kochi zu Fuß, von den Fischernetzen bis zu den Altstadtgassen. Wählen Sie eine kulinarische Führung oder freie Zeit.'],
 ['Thekkady & Periyar Forest Walks','Thekkady – Waldwanderungen in Periyar','Plan a forest morning in Periyar near Thekkady. Check walking distances, permits and start times with our team before adding it to your route.','Planen Sie einen Waldspaziergang in Periyar bei Thekkady. Wir klären Gehstrecken, Genehmigungen und Startzeiten für Ihre Route.']
]
const labels=[
 ['Tea country','Teeberge'],['Backwater canals','Kanäle der Backwaters'],['Clifftop coast','Steilküste'],['Lighthouse bay','Leuchtturmbucht'],['Quiet beaches','Ruhige Strände'],['Lakeside stays','Wohnen am See'],['Old town & food','Altstadt und Küche'],['Forest walks','Waldwege']
]
const pair=[
 [15,'If the view is what brings you to the hills, ask for a drive with stops. If you would rather follow a forest trail, compare Thekkady before scheduling two hill transfers.','Für weite Ausblicke empfiehlt sich eine Fahrt mit Fotostopps. Wer lieber durch den Wald geht, kann Thekkady als Alternative wählen und sich eine zweite Bergfahrt sparen.'],
 [13,'For a narrow canal, ask about a small boat. For a day on the water without moving your luggage, consider a lakeside room in Kumarakom and a return cruise.','Für enge Kanäle eignet sich ein kleines Boot. Wer das Gepäck im Zimmer lassen möchte, kann in Kumarakom am See wohnen und eine Tagesfahrt unternehmen.'],
 [11,'Before choosing a cliff stay, ask how many steps lead to the beach. If the walk to the water matters more than the view from above, compare rooms by the bay in Kovalam.','Fragen Sie vor der Buchung nach den Stufen zum Strand. Ist der kurze Weg zum Wasser wichtiger als der Blick von oben, vergleichen Sie Unterkünfte in der Bucht von Kovalam.'],
 [10,'For a stroll beside the water, look for a room close to the bay. If you prefer watching the sea from above, compare the cliff path in Varkala.','Für Spaziergänge direkt am Wasser lohnt sich ein Zimmer an der Bucht. Wenn Sie lieber von oben aufs Meer schauen, vergleichen Sie den Klippenweg in Varkala.'],
 [9,'A day on the canals can fit between two beach nights. Ask us to check the return transfer before deciding whether to stay overnight on a houseboat.','Zwischen zwei Strandnächten ist ein Tag auf den Kanälen möglich. Wir prüfen die Rückfahrt, bevor Sie sich für eine Hausbootnacht entscheiden.'],
 [9,'If you want a smaller boat and a closer look at village canals, compare Alappuzha. Tell us whether you want a quiet room ashore or a change of scene overnight.','Für eine Fahrt im kleinen Boot durch Dorfkanäle lohnt sich ein Blick auf Alappuzha. Möchten Sie an Land schlafen oder eine Nacht an Bord verbringen?'],
 [8,'If you arrive late, keep the first evening free. Take the food walk the next day and leave the winding drive to Munnar for a separate morning.','Bei später Ankunft lassen Sie den ersten Abend frei. Planen Sie die kulinarische Führung am nächsten Tag und die kurvenreiche Fahrt nach Munnar an einem eigenen Vormittag.'],
 [8,'Tell us how far you want to walk and whether an early start works. If forest permits or timings do not suit you, a scenic drive in Munnar is another way to explore the hills.','Wie weit möchten Sie gehen und passt ein früher Start? Wenn Genehmigungen oder Zeiten nicht passen, bietet sich eine Panoramafahrt in Munnar an.']
]
const absolute=(path,lang)=>origin+(lang==='de'?'/de/':'/')+path
const langs=['en','de','x-default']
function optimise(html,{i,lang,path,articles,url,names,offers}){
 const de=lang==='de',t=(en,ger)=>de?ger:en
 const title=pages[i][+de]+' | '+brand,description=pages[i][2+Number(de)]
 const canonical=absolute(path,lang),image=origin+html.match(/class="(?:scene active|vista selected)" src="([^"]+)/)[1]
 const home=absolute('',lang),org=origin+'/#agency',site=origin+'/#site'
 const crumbs=[[home,t('Home','Startseite')]]
 if(i>=8)crumbs.push([absolute('blog/',lang),t('Kerala travel guide','Kerala-Reiseführer')])
 if(i)crumbs.push([canonical,i>=8?articles[i-8][1]:pages[i][+de]])
 const page={'@type':i===6?'ContactPage':i===1?'AboutPage':[2,3,4,5].includes(i)?'CollectionPage':'WebPage','@id':canonical+'#page',url:canonical,name:title,description,inLanguage:lang,isPartOf:{'@id':site},publisher:{'@id':org},image}
 const graph=[{'@type':'TravelAgency','@id':org,name:brand,url:origin+'/',logo:origin+'/9.png',telephone:'+916282554747',email:'info@coconutcountryholidays.com',areaServed:['Kerala','South India']},{'@type':'WebSite','@id':site,url:origin+'/',name:brand,inLanguage:['en','de'],publisher:{'@id':org}},page]
 if(i){
 page.breadcrumb={'@id':canonical+'#trail'}
 graph.push({'@type':'BreadcrumbList','@id':canonical+'#trail',itemListElement:crumbs.map(([item,name],j)=>({'@type':'ListItem',position:j+1,name,item}))})
 }
 if(i>=8){
 page.about={'@type':'TouristDestination',name:articles[i-8][1],description,image}
 const [to,en,ger]=pair[i-8]
 html=html.replace('<div class="over"><i data-i="sun"></i> '+t('Travel journal','Reiseblog')+'</div>','')
 html=html.replace('<section class="read">','<section class="read"><a class="link trail" href="'+url(5)+'">← '+t('Kerala travel guide','Kerala-Reiseführer')+'</a>')
 .replace('<div class="row"><a class="link" href="'+url(5)+'">','<h3>'+t('Planning your route','Ihre Route planen')+'</h3><p>'+t(en,ger)+'</p><a class="link compare" href="'+url(to)+'">'+t('Explore ','Entdecken Sie ')+articles[to-8][1]+' →</a><div class="row"><a class="link" href="'+url(5)+'">')
 }
 const meta='<title>'+escape(title)+'</title><meta name="description" content="'+escape(description)+'"><link rel="canonical" href="'+canonical+'">'+langs.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+absolute(path,l)+'">').join('')+
 Object.entries({'og:title':title,'og:description':description,'og:type':'website','og:site_name':brand,'og:url':canonical,'og:locale':de?'de_DE':'en_GB','og:locale:alternate':de?'en_GB':'de_DE','og:image':image,'twitter:card':'summary_large_image','twitter:title':title,'twitter:description':description,'twitter:image':image}).map(([k,v])=>'<meta '+(k.startsWith('og:')?'property':'name')+'="'+k+'" content="'+escape(v)+'">').join('')+
 '<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c')+'</script>'
 html=html.replace(/<link rel="alternate"[^>]+>|<meta name="description"[^>]+>/g,'').replace(/<title>.*?<\/title>/,()=>meta)
 if(i===3){
 const cards=offers.map(([poster,img,cat,tag,name,desc,price,unit],k)=>`<article><figure><img loading="lazy" src="/${img}.webp" alt=""><span class="tag">${tag}</span></figure><h3>${name}</h3><p>${desc}</p><div class="row"><strong>${price} ${unit}</strong><a class="link" href="${url(7)}?offer=${k}">${t('Enquire','Anfragen')}</a></div></article>`).join('')
 html=html.replace('<div id="grid"></div>','<div id="grid">'+cards+'</div>')
 }
 html=html.replace('<script src="/app.js','<script type="application/json" id="catalogue">'+JSON.stringify(offers).replaceAll('<','\\u003c')+'</script><script src="/app.js')
 if(i===0)html=html.replace('<div id="quiz" tabindex="-1">','<div id="quiz" tabindex="-1"><h2>'+t('Build your private Kerala itinerary','Ihre individuelle Kerala-Rundreise')+'</h2><p>'+t('Choose what you enjoyed on a previous trip and what to avoid. Plan 5, 7, 10 or 14 days with a free route and PDF guide.','Was hat Ihnen auf früheren Reisen gefallen? Was möchten Sie vermeiden? Planen Sie 5, 7, 10 oder 14 Tage mit kostenloser Route und PDF-Reiseführer.')+'</p>')
 return html
}
function crawl(names){
 const urls=names.flatMap((name,i)=>{
 const path=i?name+'/':''
 const alternates=langs.map(lang=>'<xhtml:link rel="alternate" hreflang="'+lang+'" href="'+absolute(path,lang)+'"/>').join('')
 return ['en','de'].map(lang=>'<url><loc>'+absolute(path,lang)+'</loc>'+alternates+'</url>')
 })
 fs.writeFileSync('public/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'+urls.join('\n')+'\n</urlset>')
 fs.writeFileSync('public/robots.txt','User-agent: *\nDisallow: /mani\nDisallow: /api/\n\nSitemap: '+origin+'/sitemap.xml\n')
}
module.exports={optimise,crawl,labels}
