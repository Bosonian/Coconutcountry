const fs=require('fs')
const seo=require('./seo.cjs')
const tpl=fs.readFileSync('template.html','utf8')
const names=['home','story','trips','offers','moments','blog','contact','plan','munnar','houseboat','varkala','kovalam','marari','kumarakom','fort-kochi','thekkady']
seo.crawl(names)
for(const de of [false,true]){
const offers=require("./offers.cjs")(de)
const t=(a,b)=>de?b:a,lang=t('en','de'),prefix=de?'/de/':'/',url=i=>prefix+(i?names[i]+'/':'')
const link=(i,text,cl='pill')=>`<a class="${cl}" href="${url(i)}">${text}</a>`
const labels=t(['Home','Our story','Journeys','Offers','Moments','Journal','Contact','Plan my trip'],['Startseite','Über uns','Reisen','Angebote','Momente','Journal','Kontakt','Reise planen'])
const articles=[
[12,'Munnar',t('Among the tea gardens','Zwischen Teegärten'),t('Follow the winding road into the Western Ghats, where the weather changes with each bend.','Auf den Serpentinen der Westghats wechselt das Wetter mit jeder Kurve.'),t('Leave the coast early and watch the coconut palms give way to steep slopes of tea. From a roadside viewpoint, the neat rows look like soft folds of cloth. Up close, narrow footpaths break the green into hundreds of little plots.','Wer morgens an der Küste aufbricht, sieht unterwegs, wie die Kokospalmen nach und nach den Teehängen weichen. Vom Aussichtspunkt wirken die Reihen wie Falten in einem grünen Tuch. Erst aus der Nähe erkennt man die schmalen Wege zwischen den Feldern.'),t('A morning in the hills','Ein Morgen in den Bergen'),t('Ask us to arrange a guided plantation visit. Seeing the leaves picked makes the next cup of tea a different experience. Leave some time for a second stop on the way back. Clouds can hide a whole valley on the way out and reveal it an hour later.','Lassen Sie sich eine Führung durch eine Plantage organisieren. Wer einmal bei der Ernte zugesehen hat, genießt die nächste Tasse Tee bewusster. Halten Sie auf der Rückfahrt ruhig noch einmal an. Wo vor einer Stunde Nebel lag, öffnet sich vielleicht der Blick ins Tal.'), 'g2'],
['g26','Alappuzha',t('A night on the water','Eine Nacht auf dem Wasser'),t('Spend an afternoon on a houseboat and wake up on the backwaters.','Ein Nachmittag auf dem Hausboot und ein Morgen mitten in den Backwaters.'),t('Settle into a seat at the bow and follow the banks as you leave Alappuzha. There are small landing steps, narrow canoes and glimpses of paddy fields behind the palms. The pleasure of a houseboat is having enough time to notice them.','Suchen Sie sich am Bug einen Platz mit Blick aufs Ufer. Hinter Alappuzha ziehen kleine Anlegestellen und schmale Kanus vorbei. Zwischen den Palmen blitzen Reisfelder auf. Auf dem Hausboot haben Sie Zeit, all diese kleinen Szenen zu beobachten.'),t('Dinner on board','Abendessen an Bord'),t('Talk to the crew about the menu before you set off. A Kerala lunch might bring rice, a vegetable thoran with grated coconut and fish curry. For a quieter trip, ask about a private boat and where it will moor overnight.','Besprechen Sie den Speiseplan vor der Abfahrt mit der Crew. Zum Mittagessen gibt es zum Beispiel Reis, Fischcurry und Thoran, ein Gemüsegericht mit Kokosraspeln. Wenn Sie Ruhe suchen, fragen Sie nach einem privaten Boot und dem Liegeplatz für die Nacht.'),'g31'],
[16,'Varkala',t('A walk above the sea','Spaziergang über dem Meer'),t('Take the cliff path for sea views, small cafés and a long sunset.','Der Weg entlang der Klippen führt zu kleinen Cafés mit weitem Meerblick.'),t('Varkala has two very different levels. On the beach, the red cliff fills the sky behind you. Follow the steps back up and you can trace the coast from one bend to the next.','Varkala zeigt sich aus zwei Perspektiven. Am Strand ragt die rote Felswand hinter Ihnen auf. Oben an der Treppe schweift der Blick über die Küste von einer Bucht zur nächsten.'),t('Stay until dusk','Bis zur Dämmerung'),t('Start with a slow walk in the late afternoon. Pick a café with a view west and stay for the changing light. If you prefer a quieter base, ask us about accommodation away from the busiest stretch of the cliff.','Beginnen Sie Ihren Spaziergang am späten Nachmittag. Suchen Sie sich ein Café mit Blick nach Westen und beobachten Sie, wie sich das Licht verändert. Für ruhigere Nächte empfiehlt sich eine Unterkunft abseits der belebten Promenade.'),'g16'],
['g33','Kovalam',t('In sight of the lighthouse','Im Blick des Leuchtturms'),t('A red and white lighthouse marks the shore of this seaside town.','Über den Buchten von Kovalam steht der rot-weiße Leuchtturm.'),t('Walk along Lighthouse Beach in the morning, when the headland still casts long shadows. The curve of the bay makes it easy to keep your bearings, even when you stop every few steps for a photo.','Am Morgen wirft die Landspitze noch lange Schatten auf den Lighthouse Beach. In der geschwungenen Bucht bleibt der Leuchtturm immer wieder im Blick. Nehmen Sie sich Zeit für ein paar Fotos.'),t('An easy day on the coast','Ein Tag an der Küste'),t('Keep the afternoon free for lunch and a rest in the shade. If you are adding Kovalam to a longer road trip, consider a second night so you have a full day without packing or driving.','Halten Sie sich den Nachmittag für ein langes Mittagessen und eine Pause im Schatten frei. Auf einer Rundreise lohnen sich hier zwei Nächte. So bleibt ein ganzer Tag ohne Autofahrt und Kofferpacken.'),'g18'],
[11,'Marari',t('A slower stretch of coast','Die ruhige Seite der Küste'),t('A quiet beach break within reach of the backwaters.','Strandtage ganz in der Nähe der Backwaters.'),t('In Marari, fishing boats pulled up on the sand share the shoreline with coconut palms. Come down early for a walk and return in the evening, when the palms cast long shadows across the beach.','In Marari liegen Fischerboote im Sand unter Kokospalmen. Kommen Sie morgens zu einem Spaziergang an den Strand und abends noch einmal, wenn die Palmen lange Schatten werfen.'),t('Pair it with Alappuzha','Von Alappuzha ans Meer'),t('After a night on a houseboat, continue to Marari for a change of rhythm. Choose a small stay near the sand if your plan is to read, eat nearby and walk to the shore whenever the light changes.','Nach einer Nacht auf dem Hausboot können Sie in Marari ein paar Tage am Meer verbringen. Von einer kleinen Unterkunft am Strand sind es nur wenige Schritte bis zum Wasser. Dazwischen bleibt Zeit zum Lesen und für die lokale Küche.'),'g17']]
articles.push(
 ['g26','Kumarakom',t('At the water’s edge','Am Wasser'),t('Stay ashore or spend a night afloat.','Am Ufer bleiben oder auf dem Wasser übernachten.'),t('Start at a landing on Lake Vembanad. Watch which boats turn into the smaller channels and which head out across open water.','Beginnen Sie am Anleger am Vembanad-See. Beobachten Sie, welche Boote in kleine Kanäle abbiegen und welche auf den See hinausfahren.'),t('Where to sleep','Am Abend'),t('If you prefer unpacking just once, choose a lakeside room and a daytime cruise. We can check boarding access before you choose a boat.','Wer nur einmal auspacken möchte, bleibt am See und fährt tagsüber mit dem Boot. Wir klären vorab den Einstieg.'),'backwaters'],
 ['kochilanes','Fort Kochi',t('A lane before lunch','Vor dem Mittagessen'),t('Walk inland from the fishing nets.','Von den Fischernetzen in die Gassen.'),t('Leave the waterfront and follow the shade. Take a break for tea before deciding which gallery or shop to step into.','Verlassen Sie die Promenade und folgen Sie dem Schatten. Bei einem Tee entscheiden Sie, welche Galerie oder welchen Laden Sie besuchen möchten.'),t('At the table','Zu Tisch'),t('Tell us what you like to eat and what you avoid. We can plan a food walk or leave lunch open.','Was essen Sie gern, was lieber nicht? Wir planen einen kulinarischen Rundgang oder lassen das Mittagessen offen.'),'kochilanes'],
 ['g7','Thekkady',t('Listening in Periyar','Lauschen in Periyar'),t('Make room for a forest morning.','Ein Morgen im Wald.'),t('Pause between the calls of birds and listen to the leaves. Wildlife sightings are never guaranteed.','Hören Sie zwischen den Vogelrufen auf das Rascheln der Blätter. Tiersichtungen sind nicht garantiert.'),t('Before the walk','Vor der Wanderung'),t('We check the distance, start time and available permits before adding a guided outing. Keep the afternoon free after the winding road into the hills.','Wir prüfen Strecke, Startzeit und Genehmigungen vor der Planung. Halten Sie sich nach der kurvenreichen Anreise den Nachmittag frei.'),'g7'])
const journeys=[
['g26',t('Kerala by road and water','Kerala zu Land und zu Wasser'),t('Travel by private car from Kochi to the tea hills of Munnar. Continue to Thekkady and finish with a houseboat stay in Kumarakom.','Fahren Sie mit privatem Fahrer von Kochi in die Teeberge von Munnar. Über Thekkady geht es weiter nach Kumarakom, wo Sie auf einem Hausboot übernachten können.')],
['g27',t('Kerala & Tamil Nadu','Kerala und Tamil Nadu'),t('Cross the Western Ghats to explore temple towns, regional cooking and the contrasting landscapes of two southern states. Mani grew up between both cultures.','Überqueren Sie die Westghats und entdecken Sie Tempelstädte und regionale Küchen. Mani ist mit den Kulturen beider südindischer Bundesstaaten aufgewachsen.')],
['g28',t('Ayurveda & culture','Ayurveda und Kultur'),t('Choose a comfortable guest stay or a seaside resort. We’ll plan private excursions around your Ayurveda appointments.','Wählen Sie eine gemütliche Unterkunft oder ein Resort am Meer. Wir stimmen private Ausflüge auf Ihre Ayurveda-Termine ab.')],
['g29',t('The Golden Triangle','Das Goldene Dreieck'),t('Discover Delhi, Agra and Jaipur with local guides. Take time for the Taj Mahal and the forts of Rajasthan, with the option of a night in a heritage haveli.','Entdecken Sie Delhi, Agra und Jaipur mit ortskundigen Reiseleitern. Planen Sie Zeit für das Taj Mahal und die Festungen Rajasthans ein. Auf Wunsch übernachten Sie in einem historischen Haveli.')]]
const gallery=t('Tree house|Tea harvest|Munnar tea gardens|Houseboat at dusk|Backwaters|Kerala coast|Forest waterfall|Jaipur|Amber Fort|Rajasthan|Kathakali|Stage performance|Palace lights|Western Ghats|Paddy fields|Coastal sunset|Palm beach|Kovalam|Waterfall pool|Elephant park|In the mountains|Monsoon rain|Albert Hall Museum|Rocky coast','Baumhaus|Teeernte|Teegärten von Munnar|Hausboot im Abendlicht|Backwaters|Küste Keralas|Wasserfall im Wald|Jaipur|Festung Amber|Rajasthan|Kathakali|Auf der Bühne|Palast bei Nacht|Westghats|Reisfelder|Abend am Meer|Palmenstrand|Kovalam|Am Wasserfall|Elefantenpark|In den Bergen|Monsunregen|Albert Hall Museum|Felsenküste').split('|')
const heads=[
['hero',t('Tell us about a holiday you never forgot.','Erzählen Sie uns von einem Urlaub, den Sie nie vergessen haben.'),t('We’ll help you discover your Kerala.','Wir helfen Ihnen, Ihr ganz persönliches Kerala zu entdecken.'),t('Kerala, India','Kerala, Indien')],
['g14',t('Our founder, Mani','Unser Gründer Mani'),t('Mani brought his love of South India and a career in hospitality together. His vision shapes how we plan every trip.','Mani verbindet seine Liebe zu Südindien mit seiner Erfahrung in der Gastronomie. Seine Vision prägt jede Reise, die wir planen.'),labels[1]],
['g27',t('Private journeys','Privatreisen'),t('Choose a starting point. We’ll shape the route, stays and pace together.','Sie wählen das Reiseziel. Route, Unterkünfte und Tempo legen wir gemeinsam fest.'),'India'],
['hero',t('Kerala offers','Angebote für Kerala'),t('Compare a week on the road with a longer stay by the water. We can adapt each trip to your dates and pace.','Eine Woche auf Rundreise oder ein längerer Aufenthalt am Wasser? Wir passen die Reise an Ihre Termine und Ihr Tempo an.'),t('Kerala, India','Kerala, Indien')],
['g17',t('Moments','Reisemomente'),t('A photo journey from Kerala’s coast to the palaces of Rajasthan.','Eine Bilderreise von Keralas Küste bis zu den Palästen Rajasthans.'),t('Photo gallery','Fotogalerie')],
[12,t('Travel journal','Reiseblog'),t('Notes from the tea hills, waterways and beaches of Kerala.','Geschichten aus den Teebergen, von den Wasserwegen und den Stränden Keralas.'),t('South India','Südindien')],
[11,t('Get in touch','Kontakt'),t('Tell us what you have in mind. We’ll help you choose a route, a stay or an offer.','Erzählen Sie uns von Ihren Plänen. Wir beraten Sie zu Routen, Unterkünften und Angeboten.'),t('Kerala, India','Kerala, Indien')],
[13,t('Plan your trip','Reise planen'),t('Start with a free planning call. Tell us when you’d like to travel and what interests you.','Vereinbaren Sie ein kostenloses Erstgespräch. Wann möchten Sie reisen und was interessiert Sie?'),t('Personal consultation','Persönliche Beratung')],
...articles.map(([img,n,heading,d])=>[img,n,d,t('Travel journal','Reiseblog')])]
const card=(img,n,d,href,action)=>`<a class="tile" href="${href}"><figure><img src="/${img}.webp" loading="lazy" alt=""></figure><h3>${n}</h3><p>${d}</p><span class="link">${action}</span></a>`
const host=`<section class="split founder"><img src="/g25.webp" alt="${t('Mani, founder of Coconut Country Holidays','Mani, Gründer von Coconut Country Holidays')}"><div><small>${t('Our founder','Unser Gründer')}</small><h2>${t('Mani’s vision for travel','Manis Idee vom Reisen')}</h2><p>${t('Mani founded Coconut Country Holidays to bring the care of planning a trip for a close friend to every journey we create. His years in hospitality taught him to listen for the little things.','Mani gründete Coconut Country Holidays mit dem Wunsch, jede Reise so sorgfältig zu planen wie für gute Freunde. Aus der Gastronomie brachte er ein Gespür für die kleinen Dinge mit.')}</p><p>${t('When you tell us you loved Venice, we ask what you remember. A quiet boat ride might take you to Kumarakom. An afternoon exploring side streets might lead us to plan a food walk in Fort Kochi.','Wenn Sie uns von Venedig erzählen, fragen wir nach Ihrem schönsten Erlebnis. War es die ruhige Bootsfahrt? Dann schlagen wir Kumarakom vor. Waren es die kleinen Gassen? Dann planen wir mit Ihnen einen kulinarischen Spaziergang durch Fort Kochi.')}</p>${link(1,t('Our story','Unsere Geschichte'))}</div></section>`
function content(i){
if(i===0)return `<section id="finder"><div class="finderhead"><div><small>${t('Your personal match','Ihr persönlicher Reisetipp')}</small><h2>Find My Kerala</h2><p>${t('Choose a place you loved or imagine your perfect day. We’ll match it to a place in Kerala and suggest a route you can make your own.','Wählen Sie einen Lieblingsort oder stellen Sie sich Ihren perfekten Urlaubstag vor. Wir finden dazu einen Ort in Kerala und schlagen Ihnen eine persönliche Route vor.')}</p></div><img src="/sketch.webp" alt=""></div><div id="quiz" tabindex="-1"><a class="link" href="${url(7)}">${t('Tell us your plans','Teilen Sie uns Ihre Pläne mit')}</a></div></section><div class="bar"><h2>${t('Ways to explore','Kerala erleben')}</h2></div><div class="tiles">${[0,2,4].map((k,j)=>card([12,'spa',11][j],t(['Private tours','Ayurvedic escapes','Coastal stays'],['Rundreisen','Ayurveda','Strandurlaub'])[j],articles[k][3].replace(articles[2][3],t('Combine a wellness stay with days out in Kerala.','Verbinden Sie Ayurveda mit Ausflügen in Kerala.')),url([2,3,12][j]),labels[[2,3,5][j]])).join('')}</div>${host}`
if(i===1)return `<section class="split first founder"><img src="/g25.webp" alt="Mani"><div><small>${t('Founder of Coconut Country Holidays','Gründer von Coconut Country Holidays')}</small><h2>${t('From Kerala to Europe and back','Von Kerala nach Europa und zurück')}</h2><p>${t('Born in Tamil Nadu and raised in Kerala, Mani moved to Germany to study engineering. He later earned an MBA and worked in business development. Running restaurants and cocktail bars in Belgium and India gave him a second education in hospitality.','In Tamil Nadu geboren und in Kerala aufgewachsen, zog Mani für sein Ingenieurstudium nach Deutschland. Später absolvierte er einen MBA und arbeitete in der Geschäftsentwicklung. Als Gastronom in Belgien und Indien lernte er, was gute Gastfreundschaft ausmacht.')}</p><p>${t('At 40, Mani left his corporate career to pursue his vision of a travel company that plans each journey with the care you’d give a friend. Today, we start by asking which holiday you still talk about and why.','Mit 40 kehrte Mani der Unternehmenswelt den Rücken. Seine Vision war ein Reiseunternehmen, das jede Reise so sorgfältig plant wie für gute Freunde. Deshalb fragen wir Sie zuerst, von welchem Urlaub Sie heute noch erzählen und warum.')}</p></div></section><section class="read storyCopy"><h2>${t('How we plan with you','Wie wir mit Ihnen planen')}</h2><p>${t('Find My Kerala gives us a starting point. Say you loved waking up by the water. We’ll ask whether you’d rather have breakfast on a houseboat or spend several nights by the lake and take a short cruise.','Mit Find My Kerala finden wir einen ersten Anhaltspunkt. Wachen Sie gern am Wasser auf? Dann fragen wir, ob Sie lieber auf einem Hausboot frühstücken oder mehrere Nächte am See verbringen und tagsüber eine Bootsfahrt machen möchten.')}</p><p>${t('Our team then checks the route with local partners, looks at travel times and suggests places to stay. We talk through what fits your budget and where you’d like to leave a day open.','Unser Team stimmt die Route mit unseren Partnern vor Ort ab, prüft die Fahrtzeiten und schlägt Unterkünfte vor. Gemeinsam besprechen wir, was zu Ihrem Budget passt und wo Sie sich einen Tag freihalten möchten.')}</p>${link(7,t('Talk to our team','Mit unserem Team sprechen'))}</section>`
if(i===2)return '<div class="tiles duo">'+journeys.map(([img,n,d],k)=>card(img,n,d,url(7)+'?trip='+k,t('Plan this journey','Diese Reise planen'))).join('')+'</div>'+link(3,t('See holiday offers','Alle Reiseangebote'),'pill extra')
if(i===4)return `<div class="bar"><h2>${t('In pictures','In Bildern')}</h2><div id="galleryFilters">${t(['All','Nature','Water & coast','Culture'],['Alle','Natur','Wasser & Küste','Kultur']).map((n,k)=>`<button aria-pressed="${!k}">${n}</button>`).join('')}</div></div><div class="tiles gallery">${gallery.map((n,k)=>`<button class="photo" data-group="${[1,1,1,2,2,2,1,3,3,3,3,3,3,1,1,2,2,2,2,1,3,1,3,2][k]}"><figure><img loading="lazy" src="/g${k+1}.webp" alt="${n}"><span class="tag">${n}</span></figure></button>`).join('')}</div>`
if(i===5)return '<div class="tiles">'+articles.map(([img,n,h,d],j)=>card(img,n,h,url(j+8),t('Read story','Beitrag lesen'))).join('')+'</div>'
if(i>=8){const [img,n,h,d,p,sub,q,photo]=articles[i-8];return `<section class="read"><h2>${h}</h2><p>${p}</p><img src="/${photo}.webp" alt="${n}"><h3>${sub}</h3><p>${q}</p><div class="row">${link(5,t('All stories','Alle Beiträge'),'link')}${link(8+(i-7)%articles.length,t('Next stop · ','Weiter nach ')+articles[(i-7)%articles.length][1],'link')}</div></section>`}
return form(i===7)
}
function form(plan){
const field=(s,type,required=false)=>`<label>${s}${required?' *':''}<input name="${s}" type="${type}" ${required?'required':''} ${type==='number'?'min="1" max="100"':''} maxlength="100"></label>`
return `<div class="contact"><div><h2>${plan?t('Your travel plans','Ihre Reisewünsche'):t('Talk to our team','Unser Team kontaktieren')}</h2><p>${t('Coconut Country Holidays, Kerala, India','Coconut Country Holidays, Kerala, Indien')}</p><a class="link" href="tel:+916282554747">+91 62825 54747</a><a class="link" href="mailto:info@coconutcountryholidays.com">info@coconutcountryholidays.com</a><p>${t('Other ways to reach us','Weitere Kontaktmöglichkeiten')}</p><a class="link" href="https://coconutcountryholidays.com/${plan?t('booking','de/booking'):t('contact-us','de/contact')}">${t('Use our original website','Zur ursprünglichen Website')}</a></div>
<p id="draftHelp" role="status">${t('If the form does not load, email us directly at','Falls das Formular nicht lädt, schreiben Sie uns direkt an')} <a class="link" href="mailto:info@coconutcountryholidays.com">info@coconutcountryholidays.com</a></p><form method="post" hidden>${field(t('Name','Name'),'text',true)}${field(t('Email','E-Mail'),'email',true)}
${plan?`<label class="wide">${labels[2]}<select name="${t('Trip','Reise')}"><option>${t('Open to suggestions','Offen für Vorschläge')}</option>${journeys.map(j=>'<option>'+j[1]+'</option>').join('')}</select></label>${field(t('Travel date','Reisedatum'),'date')}${field(t('Travellers','Personen'),'number')}${field(t('Preferred call date','Wunschtermin'),'date')}${field(t('Local time','Uhrzeit vor Ort'),'time')}${field(t('Country','Land'),'text')}${field(t('Phone','Telefon'),'tel')}`:`${field(t('Phone','Telefon'),'tel')}${field(t('Subject','Betreff'),'text',true)}`}
<label class="wide">${t('Message','Nachricht')}${plan?'':' *'}<textarea maxlength="1000" name="${t('Message','Nachricht')}" rows="5" ${plan?'':'required'}></textarea></label>
<div class="wide direct">
<input type="text" name="website" hidden autocomplete="off" tabindex="-1">
<p>${t('* Required. Send your enquiry to our team. We’ll use your details to respond and arrange your trip. Dates and bookings require separate confirmation.','* Pflichtfelder. Wir nutzen Ihre Angaben zur Beantwortung Ihrer Anfrage und zur Reiseplanung. Termine und Buchungen bestätigen wir gesondert.')}</p>
<details><summary>${t('How we use your details','So verwenden wir Ihre Angaben')}</summary><p>${t('When you send this form, we save your enquiry and contact details in our private travel desk. Records are cleared on the next request after 90 days. To stop further contact or request deletion, email','Beim Absenden speichern wir Ihre Anfrage und Kontaktdaten in unserem internen System. Nach 90 Tagen werden die Daten bei der nächsten Anfrage gelöscht. Für Widerruf oder Löschung schreiben Sie an')} info@coconutcountryholidays.com.</p></details>
<button class="pill" value="desk">${plan?t('Request a planning call','Planungsgespräch anfragen'):t('Send enquiry','Anfrage senden')}</button>
<p role="status" id="receipt" tabindex="-1"></p>
<details><summary>${t('Prefer email or WhatsApp?','Lieber per E-Mail oder WhatsApp?')}</summary><p>${t('These alternatives open a draft outside our travel desk. Send it in your app.','Diese Alternativen öffnen einen Entwurf außerhalb unseres Anfragesystems. Senden Sie ihn in Ihrer App.')}</p><div class="send"><button class="pill" value="mail">${t('Open email draft','E-Mail vorbereiten')}</button><button class="pill gold" value="wa">WhatsApp</button></div><div id="draftBackup" hidden role="status"><p>${t('Your message is a draft. Send it in the app. If nothing opens, copy the text below and email it to','Bitte senden Sie den Entwurf in der App. Falls sich keine App öffnet, kopieren Sie den Text und senden Sie ihn an')} info@coconutcountryholidays.com.</p><textarea readonly rows="6" aria-label="${t('Your draft','Ihr Entwurf')}"></textarea></div></details></div></form></div>`
}
for(let i=0;i<names.length;i++){
let [img,title,desc,eyebrow]=heads[i],other=de?'/':'/de/', path=(i?names[i]+'/':'')
if(i===3)img='g31'
if(i===2)eyebrow=t('India','Indien')
if(i===0)eyebrow=t('Kerala, India','Kerala, Indien')
let html=tpl.replace('lang="en"','lang="'+lang+'"').replace(/<title>.*?<\/title>/,`<title>${i===0?"Find My Kerala":title} | Coconut Country Holidays</title><link rel="alternate" hreflang="en" href="/${path}"><link rel="alternate" hreflang="de" href="/de/${path}">`).replace(/name="description" content="[^"]+"/,`name="description" content="${desc}"`).replaceAll('src="9.png"','src="/9.png"').replace('href="7.png"','href="/7.png"').replace('href="style.css"','href="/style.css"').replace('<body>',`<body data-page="${names[i]}">`).replace('https://coconutcountryholidays.com/',url(0))
.replace(/<nav>.*?<\/nav>/,'<nav><a class="findNav" href="'+url(0)+'#finder">Find My Kerala</a>'+labels.slice(1,7).map((text,j)=>`<a ${j+1===(i>=8?5:i)?'aria-current="page"':''} href="${url(j+1)}">${text}</a>`).join('')+link(7,labels[7],'mobilePlan')+'</nav>')
.replace('<div class="actions">',`<div class="actions"><div class="languages"><a lang="en" aria-label="English" href="/${path}" ${!de?'aria-current="true"':''}>EN</a><a lang="de" aria-label="Deutsch" href="/de/${path}" ${de?'aria-current="true"':''}>DE</a></div>`)
.replace(/<a class="pill gold" href="[^"]+">Plan my trip<\/a>/,link(7,labels[7],'pill gold')).replace('Saved offers',t('Saved offers','Gespeicherte Angebote')).replace('Toggle navigation',t('Toggle navigation','Menü umschalten')).replace('Close dialog',t('Close dialog','Schließen'))
.replace(/<img class="scene.*\n/,`<img class="scene active" src="/${img}.webp" alt="" fetchpriority="high">${[0,3].includes(i)?'<img class="scene" src="/12.webp" alt=""><img class="scene" src="/16.webp" alt="">':''}\n`)
.replace(/<\/i> Kerala, South India.*\n<h1>.*\n/,`</i> ${eyebrow}</div><h1>${title}</h1><p>${desc}</p>${i===0?'<div class=heroLinks><a class="pill gold" href="#finder">'+'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M17 7l-3.5 6.5L7 17l3.5-6.5z"/></svg>Find My Kerala'+'</a></div>':''}</div>\n`)
.replace('Previous landscape',t('Previous landscape','Vorheriges Bild')).replace('Next landscape',t('Next landscape','Nächstes Bild'))
if(![0,3].includes(i))html=html.replace(/<div class="wrap controls">.*\n/,'</div>\n')
if(i!==3)html=html.replace(/<main.*\n/,'<main class="wrap">'+content(i)+'\n')
if(i!==0)html=html.replace(/<aside>.*<\/aside>/,'<section class="invite"><div><small>'+t('Personal trip planning','Persönliche Reiseplanung')+'</small><h2>'+t('Where would you linger?','Wo möchten Sie länger bleiben?')+'</h2><p>'+t('Tell us what you loved on your last trip. See where to find that feeling in Kerala.','Was war das Schönste an Ihrer letzten Reise? Finden Sie heraus, wo Sie es in Kerala wiederfinden.')+'</p>'+link(0,'Find My Kerala','pill gold').replace('href="'+url(0)+'"','href="'+url(0)+'#finder"')+'</div><img src="/sketch.webp" alt=""></section>')
if(i===0)html=html.replace('</body>','<script type="module" src="/finder.js"></script></body>')
if(i===3)html=html.replace('</p></div>','</p><a class="pill gold" href="'+url(0)+'#finder">'+'Find My Kerala'+'</a></div>')
if([6,7].includes(i))html=html.replace(/<aside>.*<\/aside>/,'')
html=html.replace('Explore offers',t('Explore offers','Alle Angebote')).replace('Have a different trip in mind?',t('Have a different trip in mind?','Andere Reisepläne?')).replace('Tell us your dates and what you’d love to see in Kerala.',t('Tell us your dates and what you’d love to see in India.','Verraten Sie uns, wann Sie reisen und was Sie in Indien erleben möchten.')).replace(/<a class="pill gold" href="[^"]+">Request a planning call<\/a>/,link(7,t('Request a planning call','Beratung anfragen'),'pill gold')).replace(/<div><a href="https:.*Travel blog.*?<\/div>/,'<div>'+link(5,labels[5],'')+link(6,labels[6],'')+link(3,labels[3],'')+'</div>').replace('src="app.js"','src="/app.js"')
const mark=`<svg viewBox="0 0 64 58" aria-hidden="true" class="palm"><circle cx="45" cy="21" r="10" fill="#d27a3c" stroke="none"/><g stroke-width="1.7" fill="none"><path d="M7 48Q24 42 23 16Q21 39 15 46M1 48Q27 41 59 48M10 52q8-2 17 0t17 0l11-1M23 56h17M35 42Q37 33 32 28"/><path fill="currentColor" stroke-width=".7" d="M23 17Q9 12 3 28L8 24 8 26 13 21 13 23 17 20 17 21ZM23 17Q7 7 0 18L6 16 6 18 12 15 12 17ZM23 17Q16 0 5 5L11 7 10 8 16 10 15 11ZM23 17Q19 2 32 0L28 5 30 5 26 9 27 9ZM23 17Q34 1 46 12L40 11 41 13 36 12 37 14 31 14ZM23 17Q35 12 41 27L37 24 36 25 33 21 32 23 29 20ZM23 17Q13 17 16 34L18 29 19 30 19 24 20 25Z"/><path d="M32 28q-6-4-7 3m7-3q-1-6-5-6m5 6q4-6 7-2m-7 2q6-1 8 5m-8-5q-5 2-4 6M40 43h14l4-7-9 3H38l-4-1M41 39q6-9 12-1"/></g></svg><span>Coconut Country<em>Holidays</em></span>`
const start=de?'Meine Reise gestalten':'Start planning my trip'
const header=html.match(/<header[\s\S]*?<\/header>/)[0].replace(/<a href="[^"]+"><img .*?<\/a>/,`<a class="wordmark" href="${url(0)}" aria-label="Coconut Country Holidays">${mark}</a>`).replace('class="findNav"',i===0?'aria-current="page" class="findNav"':'class="findNav"')
html=html.replace(/<header[\s\S]*?<\/header>/,'').replace('<div class="hero">',header+'<div class="hero">').replace('</head>','<link rel="preload" href="/caslon.ttf" as="font" type="font/ttf" crossorigin><link rel="stylesheet" href="/edition.css?v=12"></head>')
if(!i){
 html=html.replace('/hero.webp','/backwaters.webp').replace(/<div class="wrap intro">.*?\n/,`<div class="wrap intro"><h1>Find My Kerala</h1><p>${title}<br>${desc}</p><div id="begin"><a class="pill" href="#finder"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M17 7l-3.5 6.5L7 17l3.5-6.5z"/></svg>${start}</a></div></div>\n`)
 .replace(/<div class="finderhead">.*?<div id="quiz"/,'<div id="quiz"')
 .replace(/<div class="bar"><h2>.*?<section class="split founder">/,`<section class="split founder">`)
 .replace('</section>\n<aside>',`</section><section class="routes"><h2>${t('More of Kerala','Mehr von Kerala')}</h2><div>${[[2,12,t('Through the tea hills','Durch die Teeberge')],[3,'g28',t('Time for Ayurveda','Zeit für Ayurveda')],[12,11,t('A few days by the sea','Tage am Meer')]].map(([k,img,n])=>`<a href="${url(k)}"><img loading="lazy" src="/${img}.webp" alt=""><span>${n}</span><u>${labels[k===12?5:k]}</u></a>`).join('')}</div></section>\n<aside>`)
}
html=html.replace(/<footer>.*?<\/footer>/,`<footer><div class="wrap"><a href="${url(0)}" class="wordmark">${mark}</a><div><a href="${url(0)}#finder">Find My Kerala</a>${link(1,labels[1],'')}${link(2,labels[2],'')}${link(3,labels[3],'')}</div><div>${link(4,labels[4],'')}${link(5,labels[5],'')}${link(6,labels[6],'')}${link(7,labels[7],'')}</div><div><a href="mailto:info@coconutcountryholidays.com">info@coconutcountryholidays.com</a><a href="tel:+916282554747">+91 62825 54747</a><a href="${other+path}">${de?'English':'Deutsch'}</a></div></div></footer>`)

html=html.replaceAll("/style.css","/style.css?v=8").replaceAll("/finder.js","/finder.js?v=13").replaceAll("/app.js","/app.js?v=16")
const region=seo.labels.map(pair=>pair[Number(de)])
html=html.replace('</head>','<link rel="stylesheet" href="/journal.css?v=16"></head>')
if(!i)html=html.replace('<h1>Find My Kerala','<div class="bookstamp">'+t('The Kerala Travel Journal','Das Kerala-Reisetagebuch')+'</div><h1>Find My Kerala')
if(i>=8)html=html.replace('<h1>',`<span class="local">${region[i-8]}</span><h1>`)
if(i===5)articles.forEach(([,name],k)=>{html=html.replace('<h3>'+name+'</h3>',`<h3>${name}</h3><span class="local">${region[k]}</span>`)})
if(!i||i===3)html=html.replace('</span></span></div></div>\n<main','</span></span><span class="coordinate"></span></div></div>\n<main')
// A fixed-size arrowhead stays legible when the route contracts on phones.
const trail='<div class="routeTrail" aria-hidden="true"><svg viewBox="0 0 1000 80" preserveAspectRatio="none"><path d="M0 49 C156 98 324 -28 461 30 S658 72 673 40 C690 -9 614 21 663 44 S842 21 1000 32"/></svg></div>'
if(!i)html=html.replace('<section class="split founder">',trail+'<section class="split founder">')
else html=html.replace('<section class="invite">',trail+'<section class="invite">')
const active=i>=8?5:i
const current=k=>active===k?' aria-current="page"':''
const item=k=>`<a href="${url(k)}"${current(k)}>${labels[k]}</a>`
const titleNav=t('Main navigation','Hauptnavigation')
const desktop=`<nav aria-label="${titleNav}"><a class="findNav" href="${url(0)}#finder"${current(0)}>Find My Kerala</a>${[2,3,4,1,5,6].map(item).join('')}</nav>`
const glyph=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`
const more=t('More','Mehr')
html=html.replace('aria-label="Saved offers"','aria-label="My Kerala collection"').replace('aria-label="Gespeicherte Angebote"','aria-label="Meine Kerala-Sammlung"')
const dock=`<div class="travelDock" role="navigation" aria-label="${titleNav}">
<a href="${url(0)}"${current(0)}>${glyph('M3 10 12 3l9 7v11h-7v-7h-4v7H3Z')}${t('Home','Start')}</a>
<a href="${url(2)}"${current(2)}>${glyph('M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM17 7l-3.5 6.5L7 17l3.5-6.5Z')}${labels[2]}</a>
<a class="sunrise" href="${url(0)}#finder"><span>${glyph('M2 16h20M6 16a6 6 0 1 1 12 0M12 3v4M3 7l3 3m12 0 3-3M1 12l2 1m18 0 2-1M5 19h14M9 22h6')}</span>Find My Kerala</a>
<button id="dockSaved" aria-haspopup="dialog"><i data-i="heart"></i>${t('Saved','Merkliste')}<b hidden></b></button>
<button id="more" aria-haspopup="dialog"${![0,2].includes(active)?' class="selected"':''}>${glyph('M5 3h15v18H5zM9 3v18M3 7h3m-3 5h3m-3 5h3M12 8h5m-5 4h3')}${more}</button>
</div>
<template id="moreLinks"><div class="moreLinks"><h2 id="title">${more}</h2>${[1,3,4,5,6].map(item).join('')}${link(7,labels[7],'pill')}</div></template>`
html=html.replace(/<nav[\s\S]*?<\/nav>/,desktop).replace(/<button id="menu".*?<\/button>/,'')
 .replace('<header class="wrap">','<div class="mast"><header class="wrap">').replace('</header>','</header></div>')
 .replace('<dialog ',dock+'<dialog ').replace('initial-scale=1"','initial-scale=1,viewport-fit=cover"')
const atlasNames=['Kumarakom','Munnar','Fort Kochi','Marari','Thekkady','Marari','Alappuzha','Varkala','Kovalam']
const plate=['g26',12,'kochilanes','g28','g7',11,'g31',16,'g33']
const localNames=[5,0,6,4,7,4,1,2,3].map(n=>region[n])
const short=t(['Watch the canoes pass before breakfast.','Follow the mist along a ridge of tea.','Take the long way to lunch through the spice shops.','Make space for a morning of Ayurveda.','Listen for birds in the forest canopy.','Walk barefoot past the fishing boats.','Trade the main channel for a narrow canal.','Stay on the cliff path until sunset.','Trace the bay towards the lighthouse.'],['Vor dem Frühstück ziehen die Kanus vorbei.','Folgen Sie dem Nebel über die Teehügel.','Zum Mittagessen durch die Gewürzgassen.','Ein Vormittag für Ayurveda.','Lauschen Sie den Vögeln in den Baumkronen.','Barfuß an den Fischerbooten vorbei.','Vom breiten Wasserweg in einen stillen Kanal.','Bleiben Sie bis zum Sonnenuntergang auf dem Klippenweg.','Folgen Sie der Bucht zum Leuchtturm.'])
const savePlace=k=>`<button class="pinPlace" data-pin="${k}" aria-label="${t('Save ','Merken · ')+atlasNames[k]}" aria-pressed="false"><i data-i="heart"></i></button>`
const pickPlace=k=>`<a class="link" data-pick="${k}" href="${url(0)}?place=${k}#finder">${t('Start here','Hier beginnen')} →</a>`
if(i===0){
 const feature=(k,j)=>{
  const name=atlasNames[k], path=url(8+[1,6,7,8,5,0,2,4].indexOf(k))
  return `<div class="plate" data-scene="${k}">
   <a class="landscape" href="${path}" aria-labelledby="land-${k} see-${k}" aria-describedby="note-${k}">
    <img loading="lazy" decoding="async" src="/${plate[k]}.webp" alt="">
    <span class="reel" aria-hidden="true">0${j+1} <b></b> 08</span>
    <div class="landTitle"><span>${localNames[k]}</span><h3 id="land-${k}">${name}</h3></div>
    <div class="landNote"><p id="note-${k}">${short[k]}</p><span id="see-${k}">${t('Explore','Entdecken')} ↗</span></div>
   </a>
   ${savePlace(k)}${pickPlace(k)}
  </div>`
 }
 const atlas=`<section class="atlas" id="places" aria-labelledby="atlasTitle"><div class="atlasIntro"><h2 id="atlasTitle">${t('Which Kerala will stay with you?','Welches Kerala bleibt Ihnen in Erinnerung?')}</h2><p>${t('Save the places you love with the heart. We’ll use your favourites to sketch a route.','Merken Sie sich Ihre Lieblingsorte mit dem Herz. Daraus planen wir Ihre erste Route.')}</p></div><div class="plates">${[1,6,2,7,4,0,5,8].map(feature).join('')}</div><button class="pill" data-collection>${t('Open my collection','Meine Sammlung öffnen')}</button></section>
 <section class="fieldnotes"><h2>${t('An hour to remember','Eine Stunde, die bleibt')}</h2><div>${[0,2,3].map((k,j)=>`<div><a href="/${de?'de/':''}?place=${k}#finder"><span>${['07:00','12:30','16:00'][j]}</span>${t(['A canoe on the lake','A food walk in Fort Kochi','Ayurveda by the coast'],['Im Kanu auf dem See','Ein kulinarischer Spaziergang','Ayurveda am Meer'])[j]} ↗</a>${savePlace(k)}</div>`).join('')}</div></section>
 <section class="routes"><h2>${t('Journeys to make your own','Reisen nach Ihren Wünschen')}</h2><div>${journeys.slice(0,3).map(([img,n],j)=>`<a href="${url(7)}?trip=${j}"><img loading="lazy" src="/${img}.webp" alt=""><span>${n}</span><u>${labels[7]}</u></a>`).join('')}</div></section>
 <section class="method"><h2>${t('How we plan with you','So planen wir mit Ihnen')}</h2><p>${t('Start with a place or a memory. We sketch a route you can edit. When you ask for a quote, our team checks the drives, stays and prices for your dates. You decide what to change before confirming.','Beginnen Sie mit einem Ort oder einer Erinnerung. Wir entwerfen eine Route, die Sie anpassen können. Für Ihr Angebot prüfen wir Fahrzeiten, Unterkünfte und Preise. Sie entscheiden vor der Buchung, was sich ändern soll.')}</p></section>`
 html=html.replace('<section class="split founder">',atlas+'<section class="split founder">').replace('src="/g25.webp"','loading="lazy" src="/g25.webp"')
 .replace(/<section class="routes"><h2>(More of Kerala|Mehr von Kerala)[\s\S]*?<\/section>/,`<section class="routes"><h2>${t('From the travel journal','Aus dem Reisetagebuch')}</h2><div>${[2,5,0].map(j=>`<a href="${url(j+8)}"><img loading="lazy" src="/${articles[j][0]}.webp" alt=""><span>${articles[j][2]}</span><u>${articles[j][1]}</u></a>`).join('')}</div></section>`)
}
if(i>=8){
 const k=[1,6,7,8,5,0,2,4][i-8]
 html=html.replace('<section class="read">',`<section class="read"><div class="keep">${pickPlace(k)}${savePlace(k)}</div>`)
}
const chatLabel=t('Chat on WhatsApp','Auf WhatsApp schreiben'),upLabel=t('Back to top','Nach oben')
html=html.replace('<dialog ',`<div class="quick"><button id="toTop" hidden title="${upLabel}" aria-label="${upLabel}">${glyph('M5 12l7-7 7 7M12 5v15')}</button><a id="chat" aria-label="${chatLabel}" title="${chatLabel}" href="https://wa.me/916282554747?text=${encodeURIComponent(t('Hello, I’d like to plan a trip to Kerala.','Guten Tag, ich möchte eine Reise nach Kerala planen.'))}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.7 17.2A10 10 0 1 1 7 20.7L2 22Z"/><path fill="currentColor" stroke="none" d="M8 6.6q-2 1-1 4.1 2.2 5 7.3 6.1 3 .3 3.2-2.4l-3.1-1.6-1.3 1.4q-2.5-1.1-3.5-3.4l1-1.4L9.3 6.6Z"/></svg></a></div><dialog `).replaceAll('v=16','v=17').replace('finder.js?v=13','finder.js?v=17')
if(i===0){
 const order=[1,6,7,0,8,4,5,2]
 const shots=['g26','12','kochilanes','','g7','11','g4','16','g33']
 const questions=t([
  'What would a morning without a clock feel like?',
  'When was the last time you woke up above the clouds?',
  'What if getting lost was the best part of the day?',
  '',
  'When was the last time you listened to a forest?',
  'When did you last walk barefoot with nowhere to be?',
  'What if you let the world slow down for a while?',
  'When did you last stay until the sun disappeared?',
  'When did you last let the ocean decide your plans?'
 ],[
  'Wie wäre ein Morgen ohne Blick auf die Uhr?',
  'Wann sind Sie zuletzt über den Wolken aufgewacht?',
  'Was, wenn der schönste Weg ein Umweg wäre?',
  '',
  'Wann haben Sie zuletzt dem Wald zugehört?',
  'Wann sind Sie zuletzt barfuß und ohne Ziel losgelaufen?',
  'Was, wenn sich die Welt für eine Weile langsamer dreht?',
  'Wann haben Sie zuletzt die Sonne im Meer versinken sehen?',
  'Wann durfte zuletzt das Meer Ihren Tag bestimmen?'
 ])
 const explore=t('Explore ','Entdecken Sie ')
 const backdrops='<img class="vista selected" src="/12.webp" alt="" fetchpriority="high"><img class="vista" src="/12.webp" alt="">' 
 const panels=order.map((k,j)=>{
  const pos=j>4?j-8:j
  const label=atlasNames[k]
  return `<a class="leaf" data-offset="${pos}" data-key="${k}" href="${url(8+[1,6,7,8,5,0,2,4].indexOf(k))}" aria-label="${explore+label}" aria-describedby="thought-${k}" ${j?'tabindex="-1" aria-hidden="true"':''}><img draggable="false" alt="" src="/${shots[k]}.webp" fetchpriority="${!j?'high':Math.abs(pos)>2?'low':'auto'}"><span class="leafTitle"><strong>${label}</strong><span id="thought-${k}">${questions[k]}</span></span>${glyph('M5 19 19 5M6 5h13v13')}</a>`
 }).join('')
 const copy=`<section class="voyage" data-place="1" aria-label="${t('Private journeys in Kerala','Individuelle Kerala-Reisen')}">
 <div class="scenery" aria-hidden="true">${backdrops}</div>
 <div class="stage">
 <div class="invitation"><div class="imprint">${t('If not now, then when?','Wenn nicht jetzt, wann dann?')}</div>
 <h1 class="journeyTitle">Find My <em>Kerala<span aria-hidden="true" data-word="Kerala"></span></em></h1>
 <p>${t('Some places stay with you long after you’ve left.','Manche Orte bleiben, lange nachdem wir sie verlassen haben.')}<br>${t('Let us find yours.','Wir finden Ihren.')}</p>
 <a href="#finder" class="discover"><span>${t('Let’s begin','Los geht’s')}</span>${glyph('M2 12h19m-7-7 7 7-7 7')}</a></div>
 <div class="reel" role="group" aria-roledescription="${t('carousel','Karussell')}" aria-label="${t('Kerala destinations','Reiseziele in Kerala')}">
 <div class="fan">${panels}<button class="keepView pinPlace" data-pin="1" aria-label="${t('Save Munnar','Merken · Munnar')}" aria-pressed="false"><i data-i="heart"></i></button></div>
 <div class="transport"><button id="rewind" aria-label="${t('Previous destination','Vorheriges Reiseziel')}"><i data-i="left"></i></button>
 <span class="number">01</span><div class="ticks" aria-hidden="true">${order.map((_,j)=>'<span class="'+(j?'':'lit')+'"></span>').join('')}</div><span>08</span>
 <button id="advance" aria-label="${t('Next destination','Nächstes Reiseziel')}"><i data-i="right"></i></button>
 <button id="autoplay" aria-label="${t('Pause slideshow','Diashow pausieren')}"></button></div>
 <span class="spoken" aria-live="off">Munnar</span>
 </div></div></section>`
 html=html.replace(/<div class="hero">[\s\S]*?<main /,copy+'<main ')
}
if(i){
 const scene=[0,1,4,6,5,1,5,0,1,6,7,8,5,0,2,4][i]
 html=html.replace('<div class="hero">',`<div class="hero" data-scene="${scene}">`)
 .replace('src="/sketch.webp" alt="">','src="/'+(i>=8?'13':'12')+'.webp" loading="lazy" alt="">')
}
html=seo.optimise(html,{i,lang,path,articles,url,offers}).replaceAll('v=17','v=26')
fs.mkdirSync('public'+url(i),{recursive:true});fs.writeFileSync('public'+url(i)+'index.html',html)
}
}

fs.copyFileSync('worker/taste.js','public/taste.js')
require('./desk-de.cjs')
