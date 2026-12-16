const fs=require('node:fs')
let s=fs.readFileSync('worker/desk.html','utf8')
const table=`Route decisions|Routenplanung
What to avoid|Was vermieden werden soll
Nothing selected|Keine Auswahl
/api/mani?offset=|/api/mani?lang=de&offset=
<html lang="en"|<html lang="de"
href="/mani?lang=de" lang="de">Deutsch|href="/mani" lang="en">English
Mani’s travel desk|Manis Reisebüro
>Private<|>Intern<
>Sign out<|>Abmelden<
Enquiries and bookings from the last 90 days|Anfragen und Buchungen der letzten 90 Tage
>Enquiries<|>Anfragen<
>Refresh<|>Aktualisieren<
Search name, reference or email|Name, Referenz oder E-Mail suchen
Search enquiries|Anfragen suchen
All stages|Alle Phasen
Both languages|Beide Sprachen
>German<|>Deutsch<
>English</option>|>Englisch</option>
Next action first|Nach Dringlichkeit
Newest first|Neueste zuerst
Travel month|Reisemonat
Previous|Zurück
>Next<|>Weiter<
How priorities and conversions work|Prioritäten und Buchungsquote
Next action puts overdue and today’s follow-ups first, then unsent guides, high-priority leads, other open conversations and closed requests. Follow-up dates use India time. Schedule contact only about the requested service.|Zuerst erscheinen fällige Kontakte, dann offene Reiseführer, wichtige Anfragen, weitere Gespräche und abgeschlossene Vorgänge. Termine nach indischer Zeit. Kontakt nur zur angefragten Leistung.
Each email address counts once as a lead. Conversion is the percentage of distinct leads with a booked request. Revenue adds the INR amounts of booked requests. Mark each booking once, even if a traveller contacted us several times. Only requests made in the last 90 days appear here. Keep permanent booking records separately.|Jede E-Mail-Adresse zählt einmal. Die Buchungsquote zeigt den Anteil der Kontakte mit Buchung. Der Buchungswert ist die Summe der erfassten Beträge in INR. Jede Buchung nur einmal erfassen. Anfragen bleiben 90 Tage sichtbar. Dauerhafte Buchungsunterlagen separat aufbewahren.
Email links prepare a draft in your mail app. Send from info@coconutcountryholidays.com and record the action here after sending.|E-Mail-Links öffnen einen Entwurf. Von info@coconutcountryholidays.com senden und den Versand anschließend hier vermerken.
"Close"|"Schließen"
'New'|'Neu'
'Contacted'|'Kontaktiert'
'Quoted'|'Angebot versandt'
'Booked'|'Gebucht'
'Lost'|'Verloren'
'en-GB'|'de-DE'
'en-IN'|'de-DE'
'Guide'|'Reiseführer'
'Contact'|'Kontakt'
'Planning call'|'Rückruf'
'Offer'|'Reiseangebot'
'Quote request'|'Angebotsanfrage'
'Source'|'Herkunft'
All sources|Alle Kanäle
'All'|'Alle'
Needs reply|Antwort offen
Due now|Fällig
Guides to send|Offener Versand
High priority|Hohe Priorität
Can follow up|Kontakt möglich
Unique leads|Kontakte
Follow-ups due|Fällige Kontakte
Conversion|Buchungsquote
Booked value|Buchungswert
' of '|' von '
' requests'|' Anfragen'
0 requests|0 Anfragen
>Traveller<|>Reisende<
>Trip<|>Reise<
>Stage<|>Phase<
>Follow-up<|>Kontakt<
>Guide<|>Reiseführer<
>Open<|>Öffnen<
'Flexible'|'Flexibel'
 days| Tage
 pax| Pers.
' priority'|''
Guide only|Nur Reiseführer
'Closed'|'Abgeschlossen'
'Today'|'Heute'
Overdue|Überfällig
Not scheduled|Kein Termin
To send|Ausstehend
'Sent'|'Versandt'
'Accepted'|'Angenommen'
No matching enquiries|Keine passenden Anfragen
No enquiries yet|Noch keine Anfragen
Change a filter or clear your search.|Filter ändern oder Suche zurücksetzen.
Online requests and contact preferences will appear here.|Hier erscheinen Anfragen und Kontaktwünsche.
Loading enquiries…|Anfragen werden geladen …
Enquiries unavailable.|Anfragen nicht verfügbar.
Unable to refresh. Please retry.|Aktualisierung fehlgeschlagen. Bitte erneut versuchen.
Discard unsaved changes?|Änderungen verwerfen?
'German':'English'|'Deutsch':'Englisch'
 travellers| Reisende
Travel inspiration|Reiseinspiration
Plan around|Planungswunsch
Flexible dates|Flexible Termine
Download PDF|PDF herunterladen
Draft guide email|Reiseführer per E-Mail vorbereiten
>Guide '|>Reiseführer '
I sent the requested guide|Reiseführer versandt
>Priority<select|>Priorität<select
'High'|'Hoch'
'Low'|'Niedrig'
Booking value (INR)|Buchungswert (INR)
Next follow-up · India|Nächster Kontakt · Indien
Follow-up permitted for Mani only|Nur Mani darf nachfassen
Team follow-up permitted|Kontakt durch das Team erlaubt
Reply about this request only|Nur zu dieser Anfrage antworten
Draft follow-up|Antwort vorbereiten
Last contact|Letzter Kontakt
Record a personal follow-up today|Heutigen Kontakt vermerken
Record consent withdrawal for this email across existing requests|Einwilligung für alle bestehenden Anfragen dieser Adresse widerrufen
Consent withdrawn.|Einwilligung widerrufen.
Guide request only.|Nur Reiseführer angefordert.
No sales follow-up permitted.|Kein Vertriebskontakt erlaubt.
Private notes|Interne Notizen
Preferences, quote details and next action|Wünsche, Angebot und nächster Schritt
Keep permanent booking records separately. Enquiries leave this dashboard after 90 Tage.|Buchungsunterlagen separat aufbewahren. Anfragen bleiben 90 Tage sichtbar.
>Cancel<|>Abbrechen<
Save changes|Speichern
Stop personal follow-ups and clear reminders for this email?|Kontakte stoppen und Erinnerungen für diese Adresse löschen?
This request changed. Close and refresh before editing.|Anfrage wurde geändert. Bitte schließen und neu laden.
Check the stage, consent, date and value.|Bitte Phase, Zustimmung, Datum und Wert prüfen.
Unable to save. Sign in again or retry.|Speichern fehlgeschlagen. Bitte neu anmelden oder erneut versuchen.
Changes saved.|Änderungen gespeichert.
Could not confirm the save. Refresh before retrying.|Speichern unbestätigt. Bitte vor erneutem Versuch aktualisieren.
"Stage"|"Phase"
"Language"|"Sprache"
"Sort"|"Sortierung"`
for(const line of table.split('\n')){
 const [a,b]=line.split('|')
 if(!s.includes(a))console.warn('Missing text',a)
 s=s.replaceAll(a,b)
}
s=s.replace("r.priority+''","({high:'Hoch',normal:'Normal',low:'Niedrig'})[r.priority]")
new Function(s.split('<script>')[1].split('</script>')[0])
fs.writeFileSync('worker/desk-de.html',s)
