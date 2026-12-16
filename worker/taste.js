export const destinations=['Kumarakom','Munnar','Fort Kochi','Marari','Thekkady','Marari','Alappuzha','Varkala','Kovalam']
export const pictures=['g26','12','kochilanes','g28','g7','11','g26','16','g33']
export const index=[3,1,0,4,2,4,5,6,7]
export function memories(de){
const t=(a,b)=>de?b:a
return [
[t('Travel preferences','Reisewünsche'),[0,1,2,5,4,3,6,7,8],t(['Life on the water','Tea hills and viewpoints','Local food and old streets','Time by the sea','Wildlife and forests','Rest and Ayurveda','Canals and village life','Cliff walks at sunset','Lighthouse bays'],['Leben am Wasser','Teeberge und Aussichtspunkte','Lokale Küche und alte Gassen','Zeit am Meer','Tierwelt und Wälder','Ruhe und Ayurveda','Kanäle und Dorfleben','Abends auf dem Klippenweg','Buchten am Leuchtturm'])],
[t('Venice','Venedig'),[0,2,5],t(['Taking the slow boat','Getting lost in little lanes','A quiet day on the Lido'],['Die gemütliche Bootsfahrt','Mich in den Gassen verlieren','Ein ruhiger Tag am Lido'])],
[t('Tuscany','Toskana'),[1,2,3],t(['Layers of rolling hills','Long lunches in old towns','A retreat in the countryside'],['Die sanften Hügel','Lange Mittagessen in der Altstadt','Ein Rückzugsort auf dem Land'])],
['Bali',[3,1,5,4],t(['Unhurried wellness mornings','The green terraces','Barefoot days by the sea','Forest sounds at dawn'],['Zeit für mich am Morgen','Die grünen Terrassen','Barfuß am Meer','Waldgeräusche im Morgengrauen'])],
[t('Black Forest','Schwarzwald'),[4,1,3],t(['The stillness under the trees','Wide views after a climb','A spa day between walks'],['Die Stille unter den Bäumen','Die Aussicht nach dem Aufstieg','Ein Wellness-Tag zwischen Wanderungen'])],
['Sri Lanka',[1,4,5,2],t(['Tea country in the mist','Looking for wildlife','Little fishing beaches','Spices and street food'],['Teegärten im Nebel','Tiere beobachten','Kleine Fischerstrände','Gewürze und Streetfood'])],
[t('Lisbon','Lissabon'),[2,0,5],t(['Neighbourhood cafés','Crossing the river by ferry','Escaping to the coast'],['Kleine Cafés im Viertel','Mit der Fähre über den Fluss','Ein Ausflug an die Küste'])],
[t('Lake Como','Comer See'),[0,1,2],t(['Breakfast overlooking the water','Paths high above the lake','Wandering the old town'],['Frühstück mit Seeblick','Wege hoch über dem See','Bummeln durch die Altstadt'])]
]}
export function style(f,de,option=0){
 const t=(a,b)=>de?b:a
 if(f>=6){
 const [why,choices,asks]=t([
 ['In Alappuzha, the narrower canals bring you close to the landing steps where neighbours wait for the ferry.',['A canoe along small canals','A houseboat with lunch'],['Can we stop for tea by the water?','Which meals are included on board?']],
 ['In Varkala, stay on the cliff path for the last light or take the steps down to the sand.',['An evening on the cliff path','A morning on the beach'],['Where can we walk away from the busiest cafés?','Which beach entrance has the fewest steps?']],
 ['At Kovalam, you can follow the curve of the bay towards the lighthouse or watch the fishing boats from shore.',['A stroll towards the lighthouse','A quiet afternoon by the bay'],['Can we reach the lighthouse on foot?','Which stays have easy access to the beach?']]
 ],[
 ['In Alappuzha sehen Sie vom Kanu aus die kleinen Anlegestellen, an denen die Menschen auf die Fähre warten.',['Mit dem Kanu durch enge Kanäle','Mittagessen auf dem Hausboot'],['Können wir am Ufer Tee trinken?','Welche Mahlzeiten sind an Bord inklusive?']],
 ['In Varkala genießen Sie das Abendlicht auf dem Klippenweg oder gehen über die Treppen zum Strand.',['Abends auf dem Klippenweg','Ein Vormittag am Strand'],['Wo ist der Weg abends ruhiger?','Welcher Strandzugang hat die wenigsten Stufen?']],
 ['In Kovalam folgen Sie der Bucht zum Leuchtturm oder beobachten die Fischerboote vom Strand aus.',['Spaziergang zum Leuchtturm','Ein ruhiger Nachmittag am Meer'],['Ist der Leuchtturm zu Fuß erreichbar?','Welche Unterkunft hat einen einfachen Strandzugang?']]
 ])[f-6]
 return {name:destinations[f],why,choices,ask:asks[option]}
 }
 const names=t(['The slow voyager','The hill walker','The curious wanderer','The retreat seeker','The nature watcher','The beachcomber'],['Am liebsten auf dem Wasser','Die Berge im Blick','Neugierig auf den Alltag','Zeit für sich','Der Natur auf der Spur','Barfuß am Strand'])
 const why=t([
 'You like watching everyday life unfold from the water. In Kumarakom, the shoreline is part of the day. Leave time to watch the canoes go by before deciding whether to sleep on the lake.',
 'It’s the changing view that keeps you walking. In Munnar, a bend in the road can take you from a wall of mist to an entire valley of tea.',
 'You find your bearings through small encounters. Fort Kochi lets you follow a waterfront walk with a snack in a side street and stay as long as the conversation lasts.',
 'You want the day to revolve around rest. We can plan a longer stay near Marari with time for an Ayurveda appointment and a walk to the sea.',
 'You enjoy waiting for a sound or a movement in the trees. In Thekkady, leave a morning for Periyar and keep the afternoon free of long drives.',
 'You want a stretch of sand and the freedom to stay there. In Marari, leave the time between a morning walk past the fishing boats and sunset entirely yours.'
 ],[
 'Sie sehen dem Alltag gern vom Wasser aus zu. Nehmen Sie sich in Kumarakom Zeit für die vorbeiziehenden Kanus und entscheiden Sie dann, ob Sie auch auf dem See übernachten möchten.',
 'Sie wandern gern, weil hinter jeder Kurve ein anderer Ausblick wartet. In Munnar gibt der Nebel manchmal plötzlich ein ganzes Tal voller Teegärten frei.',
 'Sie lernen einen Ort durch kleine Begegnungen kennen. Gehen Sie in Fort Kochi vom Wasser in die Gassen und bleiben Sie beim Imbiss so lange, wie das Gespräch dauert.',
 'Sie möchten zur Ruhe kommen. Wir planen einen längeren Aufenthalt bei Marari mit Zeit für Ayurveda und einen Spaziergang am Meer.',
 'Sie nehmen sich Zeit, auf Geräusche und Bewegungen im Wald zu achten. In Thekkady bleibt ein Morgen für Periyar und der Nachmittag frei von langen Fahrten.',
 'Sie wünschen sich Strand und Zeit für sich. In Marari gehört der Tag zwischen dem Morgenspaziergang an den Fischerbooten und dem Sonnenuntergang ganz Ihnen.'
 ])
 const choices=t([
 ['A night on a houseboat','A lakeside stay with a day cruise'],['A guided tea garden walk','A slow drive with photo stops'],['A guided food walk','Time to wander independently'],['An Ayurveda consultation','A quiet resort with no fixed schedule'],['A guided nature walk','A boat trip on Periyar Lake'],['A full day on the sand','A beach morning and a village walk']
 ],[
 ['Eine Nacht auf dem Hausboot','Am See wohnen und tagsüber Boot fahren'],['Geführter Spaziergang im Teegarten','Panoramafahrt mit Fotostopps'],['Geführter kulinarischer Rundgang','Auf eigene Faust durch die Altstadt'],['Eine Ayurveda-Beratung','Ein ruhiges Resort ohne festen Zeitplan'],['Eine geführte Naturwanderung','Bootsfahrt auf dem Periyar-See'],['Ein ganzer Tag am Strand','Strand und ein Dorfspaziergang']
 ])
 const asks=t([
 ['Could we spend a night on a houseboat and have dinner on board?','Could we cruise during the day and sleep on shore?'],['Can you arrange a guided tea garden walk at a pace that suits us?','Which scenic drive has good places to pause for photographs?'],['Could you plan a walk around your favourite places to eat?','Where would you start a self-guided walk through Fort Kochi?'],['Which stay would leave room for an Ayurveda consultation?','Could we choose a quiet resort without a treatment schedule?'],['Could you check availability for a guided nature walk in Periyar?','Which departure on Periyar Lake would fit our route?'],['Can we leave a full day at Marari free from transfers?','Can we pair a morning at the beach with a village walk?']
 ],[
 ['Können wir auf einem Hausboot übernachten und dort zu Abend essen?','Können wir tagsüber Boot fahren und an Land übernachten?'],['Können Sie einen geführten Spaziergang durch die Teegärten in unserem Tempo organisieren?','Welche Panoramastraße bietet gute Fotostopps?'],['Würden Sie uns bei einem Rundgang Ihre Lieblingslokale zeigen?','Wo würden Sie einen eigenen Spaziergang durch Fort Kochi beginnen?'],['Welche Unterkunft eignet sich für eine Ayurveda-Beratung?','Können wir ein ruhiges Resort ohne Behandlungsprogramm wählen?'],['Können Sie eine geführte Naturwanderung in Periyar anfragen?','Welche Bootsfahrt auf dem Periyar-See passt zu unserer Route?'],['Können wir einen ganzen Tag ohne Transfers am Strand von Marari einplanen?','Können wir den Strandbesuch mit einem Dorfspaziergang verbinden?']
 ])
 return {name:names[f],why:why[f],choices:choices[f],ask:asks[f][option]}
}
export function preference(state,de){
 const [where,ids,reasons]=memories(de)[state.from||0]
 return where+' · '+reasons[ids.indexOf(state.fav)]+' · '+destinations[state.fav]+' · '+style(state.fav,de,state.option).choices[state.option]
}
export const placeNames=['Fort Kochi','Munnar','Thekkady','Kumarakom','Marari','Alappuzha','Varkala','Kovalam']
export function custom(s){
 if(typeof s.stays!=='string'||!/^([0-7]:([1-9]|1[0-3]),){0,4}[0-7]:([1-9]|1[0-3])$/.test(s.stays))return null
 const list=s.stays.split(',').map(p=>{const [id,n]=p.split(':').map(Number);return {id,n}})
 if(new Set(list.map(x=>x.id)).size!==list.length||!list.some(x=>x.id===index[s.fav])||list.reduce((v,p)=>v+p.n,0)!==s.days-1)return null
 if((s.avoid&1)&&(list.length>2||list.some(p=>[1,2].includes(p.id)&&p.id!==index[s.fav]))||(s.avoid&2)&&list.length>(s.days===5?1:2)||(s.avoid&8)&&list.some(p=>p.n<2))return null
 return list
}
export function stopsFor(state){
 const edited=custom(state)
 if(edited)return edited
const {days:d,slow,fav:f}=state
const priority=[[3,0,4,1,2],[1,0,2,3,4],[0,3,1,2,4],[4,0,3,1,2],[2,0,1,3,4],[4,0,3,1,2],[5,0,4,1,2],[6,0,5,4,7],[7,6,0,5,4]][f]
let count=(slow?[2,2,3,4]:[3,4,5,5])[[5,7,10,14].indexOf(d)]
if(f===3||f===5)count=Math.min(count,slow?2:3)
if(state.avoid!==undefined){
 const base=index[f],limit=state.avoid
 let ids=[...priority]
 if(state.extra>=0)ids=[base,index[state.extra],...ids.filter(x=>x!==base&&x!==index[state.extra])]
 if(limit&1)ids=ids.filter(id=>id===base||![1,2].includes(id))
 if(limit&2)count=Math.min(count,d===5?1:2)
 if(limit&8)count=Math.min(count,Math.floor((d-1)/2))
 if(limit&1)count=Math.min(count,2)
 const stops=ids.slice(0,count).map(id=>({id,n:1}))
 for(let i=0;i<d-1-stops.length;i++)stops[i%stops.length].n++
 return stops.sort((a,b)=>a.id-b.id)
}
const r=priority.slice(0,count).map(id=>({id,n:1}))
let left=d-1-count
while(left){for(const stop of r){if(!left)break;if(stop.id===0&&f!==2&&stop.n>=2)continue;if(stop.id===3&&f!==0&&stop.n>=2)continue;stop.n++;left--;if(left&&stop.id===4&&f===3){stop.n++;left--}}}
return r.sort((a,b)=>a.id-b.id)
}

export function boundaries(de){
 return de?['Lange Autofahrten','Häufige Hotelwechsel','Menschenmengen','Ein voller Terminkalender','Ungewohnte Speisen','Frühe Abfahrten','Anstrengende Aktivitäten']:['Long drives','Frequent hotel changes','Crowded sights','A packed schedule','Unfamiliar food','Early starts','Strenuous activities']
}
export function concerns(s,de){
 return boundaries(de).filter((_,i)=>s.avoid&(1<<i))
}
export function suggestions(s,de){
 const t=(a,b)=>de?b:a
 const a=t([
 'Check transfer times before booking. Break up long drives with a proper lunch stop.',
 'Keep the same room for consecutive nights and check any overnight boat arrangements.',
 'Check quieter visiting times and offer a smaller alternative for popular sights.',
 'Keep afternoons free and decide on optional outings locally.',
 'Ask each stay about familiar dishes and milder versions of local favourites.',
 'Avoid dawn departures. Check later slots before confirming any excursions.',
 'Check walking distances, steps and places to rest. Offer shorter outings.'
 ],[
 'Fahrzeiten vor der Buchung prüfen und auf längeren Strecken eine Mittagspause einplanen.',
 'Mehrere Nächte im selben Zimmer bleiben und Übernachtungen auf dem Boot abstimmen.',
 'Ruhige Besuchszeiten prüfen und kleinere Alternativen zu beliebten Zielen anbieten.',
 'Nachmittage frei halten und über Ausflüge vor Ort entscheiden.',
 'In den Unterkünften nach vertrauten Gerichten und milden Varianten fragen.',
 'Keine Abfahrt bei Tagesanbruch. Vor der Buchung spätere Termine für Ausflüge prüfen.',
 'Weglängen, Stufen und Sitzmöglichkeiten prüfen und kürzere Ausflüge anbieten.'
 ])
 return a.filter((_,i)=>s.avoid&(1<<i))
}
export function decisions(s,de){
 const t=(a,b)=>de?b:a,route=stopsFor(s),list=route.map(p=>p.id),focus=index[s.fav]
 const primary=route.find(p=>p.id===focus),n=primary.n
 const reasons=[t('We suggest '+n+(n===1?' night':' nights')+' in '+destinations[s.fav]+'.','Wir empfehlen '+n+(n===1?' Nacht':' Nächte')+' in '+destinations[s.fav]+'.')]
 if(!s.slow&&(s.avoid&11))reasons.push(t('We gave your limits priority over adding stops.','Ihre Grenzen hatten Vorrang vor weiteren Stationen.'))
 if(s.avoid&1){
  reasons.push([1,2].includes(focus)?t('Your first choice is in the hills. We kept it and left out the other hill stop. Expect a longer transfer.','Ihr Wunschziel liegt im Bergland. Wir lassen den zweiten Bergort aus. Eine längere Anfahrt bleibt.'):t('We left out Munnar and Thekkady to avoid long drives into the hills.','Wir lassen Munnar und Thekkady aus, um lange Fahrten ins Bergland zu vermeiden.'))
 }
 if(s.avoid&2)reasons.push(t('We limited the route to '+list.length+(list.length===1?' base.':' bases.'),'Wir begrenzen die Reise auf '+list.length+(list.length===1?' Standort.':' Standorte.')))
 if(s.extra>=0){
 const included=list.includes(index[s.extra])
 reasons.push(included?t('A second priority for this trip — ','Ihr zweiter Reisewunsch — ')+memories(de)[0][2][memories(de)[0][1].indexOf(s.extra)]+'.':t('We left out '+destinations[s.extra]+' to respect your travel limits. We can swap it back in.','Wegen Ihrer Reisewünsche entfällt '+destinations[s.extra]+'. Wir können die Route gemeinsam ändern.'))
 }
 if(!s.stays&&s.fav<6&&!(s.avoid&3)&&s.extra<0){
 const omitted=['Fort Kochi','Munnar','Thekkady','Kumarakom','Marari'].find((_,i)=>!list.includes(i))
 reasons.push(omitted?t('We left out '+omitted+' to give you more time between check-ins.','Wir lassen '+omitted+' aus, damit Sie zwischen den Hotelwechseln mehr Zeit haben.'):t('All five places fit. Choose fewer moves if you prefer longer stays.','Alle fünf Orte sind dabei. Für längere Aufenthalte wählen Sie weniger Ortswechsel.'))
 }
 if((s.avoid&64)&&[1,2,4].includes(s.fav)&&!s.option)reasons.push(t('For the walk you chose, we need to check the terrain and distance with the host.','Für den gewählten Spaziergang klären wir Weglänge und Gelände vorab.'))
 if(s.fav===0&&!s.option&&(s.avoid&2))reasons.push(t('A night on the boat still means changing rooms. A day cruise would keep you in one room.','Die Nacht auf dem Boot bedeutet einen Zimmerwechsel. Eine Tagesfahrt wäre die Alternative.'))
 return reasons
}
