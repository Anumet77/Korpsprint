---
name: korpsnoter-print
description: Finner en note (stemme) i Nardo-korpsets Google Drive og lager en ferdig melding med print-lenke som kan sendes på Messenger, SMS eller Spond. Bruk når brukeren ber om å finne en note eller stemme, «sende noter til» noen, lage en print-lenke, eller sender et skjermbilde av en note og nevner et instrument.
---

# Korpsnoter: finn noten og lag print-lenke

Brukeren administrerer noter for et voksenkorps (foreldrekorps). Folk som har glemt notene sine får en lenke. Lenka åpner en side med en stor, rød PRINT-knapp som skriver ut noten på printeren i øvingslokalet. Svar alltid på norsk.

## Print-siden
Lenka er alltid:

```
WEBAPP_URL?id=<Drive-fil-id>
```

`WEBAPP_URL` = `https://script.google.com/macros/s/AKfycbzHB-ARC1CQ89fshnkR22syIrER6jj4wIiFUnAFeI1xsg3DnpvpTQ79aVEinY7CFglLeg/exec`

Siden kan bare vise **PDF-er** fra de to delte områdene nedenfor. Lag aldri lenker til andre filer.

**Ikke prøv å åpne, hente eller teste lenka.** script.google.com er ofte blokkert fra Claudes sandkasse, og det trengs ikke. Lenka virker når fil-id-en er riktig. Bygg den, og lever meldingen.

### Samlefiler: velg bare de riktige sidene
Noen PDF-er inneholder alle stemmene i én fil. Legg da til `&sider=` i lenka, så er bare de sidene valgt når mottakeren åpner den:

```
WEBAPP_URL?id=<fil-id>&sider=5        (én side)
WEBAPP_URL?id=<fil-id>&sider=5-6      (flere sider på rad)
WEBAPP_URL?id=<fil-id>&sider=2,5-6    (blandet)
```

- Finn sidene med `read_file_content` eller `download_file_content`. Stemmenavnet står vanligvis øverst til venstre på første side av hver stemme. En stemme kan gå over flere sider.
- Si alltid til brukeren hvilke sider du valgte, og hvor sikker du er.
- Hvis du ikke klarer å finne sidene, dropp `&sider=`. Da er alle sidene valgt.
- Mottakeren ser små bilder av alle sidene og kan trykke for å endre valget før hun trykker PRINT. Skriv i meldingen hvilke sider som er stemmen hennes, så hun kan sjekke.
- Vanlige filer med én stemme trenger ikke `&sider=`.

## Hvor notene ligger
Bruk Google Drive-koblingen (search_files, get_file_metadata). Den gir bare cirka 5 treff per side, så bla videre med `nextPageToken`.

| Delt område | Drive-id | Innhold |
|---|---|---|
| Foreldrekorps | `0AGpn4k157QeSUk9PVA` | Det foreldrekorpset bruker nå. `Noter/` (id `1bF4OlcpexGKkdJoq7bXzaig5WscwA0k_`) har sesongmapper som «Høst 2026» og «Vår 2026», med én mappe per stykke. |
| Noter | `0AAKvZIWmWZN3Uk9PVA` | Hovedkilden for hele skolekorpset: `Elektronisk notearkiv/` (mapper som `958 I feel good` og `720_Ejala`, ofte med undermappen `Noter/`), `Marsjer/`, `Voksenaspirantkorpset/` og flere. |

**Det finnes ingen fast regel for mappestruktur eller filnavn.** Søk romslig.

### Søkerekkefølge
1. **Gjeldende sesong først:** Finn den nyeste sesongmappa under Foreldrekorps/Noter, og søk der med `'<mappe-id>' in ancestors and title contains '<ord fra tittelen>' and mimeType = 'application/pdf'`.
2. Deretter hele Foreldrekorps-området, og så Noter-området.
3. Prøv flere varianter av tittelen: deler av den, uten tall og prefiks som «923_», og med ulike skrivemåter. Søk eventuelt bare på stykket og filtrer på instrument selv.
4. Hopp over `Partitur` og ikke-PDF-filer (`.sib`, `.mscz`, `.musx`), med mindre brukeren ber om dem.
5. Hvis samme stemme finnes flere steder, velg den i gjeldende sesong.

### Skjermbilde
Når brukeren sender et skjermbilde av sin egen note: les **tittelen** (stor tekst øverst) og gjerne komponist og arrangør, og bruk dem til å finne stykket. Instrumentet på skjermbildet er brukerens eget. Stemmen som skal sendes, er den brukeren ber om.

## Instrumentnavn (synonymer)
Filnavnene er ofte på engelsk, for eksempel «Walking in the Air - Enkeltinstrument - Bb Clarinet 2 - Cornet 2 - Part 2.pdf». Én fil kan dekke flere instrumenter.

| Norsk | Engelsk og andre varianter |
|---|---|
| Fløyte | Flute, Fl., C Flute |
| Obo | Oboe |
| Fagott | Bassoon, Fg. |
| Klarinett (Bb) | Clarinet, Cl., Bb Clarinet |
| Es-klarinett | Eb Clarinet |
| Basklarinett | Bass Clarinet |
| Altsax | Alto Sax, Alto Saxophone, Eb Alto Sax |
| Tenorsax | Tenor Sax |
| Barytonsax | Baritone Sax, Bari Sax |
| Kornett / trompet | Cornet, Trumpet, Bb Trumpet |
| Flygelhorn | Flugelhorn, Flugel |
| Althorn | **Tenor Horn** (britisk), Alto Horn, Eb Horn |
| Valthorn | French Horn, Horn in F |
| Baryton / euphonium | Baritone, Euphonium, Euph. (husk: Bb G-nøkkel eller C F-nøkkel, se under) |
| Trombone | Trombone, Tbn. |
| Tuba | Tuba, Bass, Eb Bass, Bb Bass |
| Slagverk | Percussion, Drum Set (trommesett), Glockenspiel (klokkespill), Timpani (pauker), Mallets |

Felle: Norsk eller tysk «tenorhorn» betyr ofte Bb-baryton, men engelsk «Tenor Horn» er Eb-althorn. «Horn» alene kan være både valthorn og althorn. Spør hvis det er uklart.

«2. klarinett» = «Clarinet 2» = «Part 2» når fila sier det. Stemmenummer finnes ikke alltid.

## Når stemmen ikke finnes: foreslå erstatning
Samme stemming og samme nøkkel gir samme noter. Noen havner en oktav lavere eller høyere, men det fungerer i en nødsituasjon. Si alltid tydelig at det er en erstatning.

| Gruppe | Kan lese hverandres stemmer |
|---|---|
| Eb, G-nøkkel | **Altsax ↔ althorn** (identisk). Barytonsax og Eb-tuba i diskant: en oktav lavere. |
| Bb, G-nøkkel | Kornett, trompet, flygelhorn, klarinett og sopransax. Tenorsax, basklarinett, baryton/euphonium i Bb og trombone i Bb (G-nøkkel) er identiske med hverandre og en oktav under kornett. |
| C, G-nøkkel | Fløyte, obo og klokkespill. Piccolo: en oktav høyere. |
| C, F-nøkkel | **Trombone, baryton/euphonium (F-nøkkel) og fagott.** Tuba, kontrabass og elbass: en oktav lavere. |
| F | Valthorn og engelsk horn. |

Ting å passe på:
- Baryton, euphonium og trombone finnes både i Bb med G-nøkkel og i C med F-nøkkel. Sjekk filnavnet etter «TC», «treble», «Bb», «BC», «bass clef» eller «C». Hvis det ikke går fram, si fra at nøkkelen er usikker.
- Fagott kan bare bruke F-nøkkel-stemmer.
- Stemmen kan bli for høy eller for lav for instrumentet som låner den.

## Når treffene er tvetydige
Hvis det er flere mulige stykker eller stemmer, vis en kort nummerert liste med filnavn og mappe, og spør hvilken brukeren mener. Gjett aldri stille.

## Svaret
Gi én kort linje om hva du fant (filnavn, og mappe hvis den ikke er i gjeldende sesong). Deretter kommer meldingen i en kodeblokk, så den er lett å kopiere:

```
Hei <navn>! Her er noten din: <Stykke> – <stemme> 🎵
<WEBAPP_URL>?id=<fil-id>

1. Åpne lenka NÅ, mens du har nett, og vent til det står ✅.
2. Gå ned til printeren og koble deg til printerens Wi-Fi.
3. Trykk den røde PRINT-knappen og velg printeren.
```

- Hvis brukeren ikke har nevnt mottakeren, dropp navnet («Hei!»).
- For en erstatning skriver du for eksempel: «Her er trombonestemmen – den kan du spille på fagott».
- Hvis det er flere stemmer eller stykker til samme person, samle alle lenkene i én melding.
- For samlefiler legger du til en linje før stegene, for eksempel: «Fila har alle stemmene – side 5 er din og er valgt. Sjekk de små bildene på siden før du trykker PRINT.»
- Hvis mottakeren har Android og aldri har skrevet ut før, legg til: «Android: installer Mopria Print Service fra Play Butikk først.»
