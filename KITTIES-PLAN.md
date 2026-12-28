# Kitties – en kattecafé med killinger og stamgæster

**Byggevejledning til en kodemodel.** Byg et færdigt, lokalt browserspil på dansk ud fra denne fil. Spillet hedder Kitties. Du har alle designvalg her. Arbejd selvstændigt, opret de nødvendige spilfiler, afprøv dem, og ret fejl. Læs hele planen før første ændring. Ingen eksterne billeder, lyd, musik, server, konti, køb for rigtige penge eller installation hos spilleren.

**Spilleren vinder ved 48/48 billeder i albummet.** Kun fire basisvarianter kan komme udefra. De 44 andre skal fødes i caféen. En kat beholder sine gener hele livet. To katte med samme udseende kan bære forskellige skjulte anlæg. Præstationer er et selvstændigt samlemål.

**Rammer.** Kattetema, avl med recessive anlæg, adgang kun til basiskatte udefra, præstationer, sejr ved fuldt album og en lydløs første version er kravene. De konkrete antal, priser, tider og genpar herunder er designforslaget. Brug dem som faste værdier i denne version, så alle acceptprøver passer.

## 1. Leverance og prioritet

Målet er cirka 20 minutters byggearbejde. Det er et estimat for udviklingstid. Spilleren har ingen tidsgrænse. Brug én café, en fælles kattetegning i flere lag og tre korte gæstehistorier. Tegn alle figurer, rum og ikoner fra bunden. [Wormies på Steam](https://store.steampowered.com/app/4058290/Wormies/) er inspiration til genren. Alle spilleregler til Kitties står i denne vejledning. Gør mekanikkerne færdige, inden du tilføjer flere pyntegenstande eller animationer.

| Fil | Ansvar |
| --- | --- |
| `index.html` | Dansk brugerflade og dialoger. Skal åbne ved dobbeltklik. |
| `style.css` | Café, farver, layout, animationer og små skærme. |
| `genetics.js` | Rene funktioner til arv, udseende, albumfelter og sandsynligheder. |
| `cats.js` | Samme originale SVG-tegner til scenen, kort, postkort og album. |
| `game.js` | Spiltilstand, regler, brugerhandlinger, visning og lagring. |
| `tests.html` | Lokale regeltests med faste input og synlige resultater. Må aldrig ændre spillerens gemte spil. |

Brug almindelige scripts med `defer` i rækkefølgen genetik, katte, spil. Undgå moduler, der kræver en server, samt hentning af lokale filer med `fetch`. Adskil spilregler fra DOM og lagring, så testfilen kan kalde reglerne med sin egen tilstand. Brug kun browserens indbyggede funktioner.

## 2. Den første oplevelse

1. Åbn direkte i caféen med 30 mønter, seks pladser, de voksne katte Miso og Kanel samt 2/48 i albummet. Ingen startmenu. Vis beskeden “Giv Miso og Kanel mad og kæl for dem, så de kan få deres første killing.”
2. Ved klik på en kat åbner dens kort. Vis navn, alderstrin, udseende, trivsel og fem genpar. Giv mad og kæl med hver sin knap. Vis en fyldt skål og et hjerte, når katten er klar.
3. Vælg Miso og Kanel i Avl. Vis mulige killinger og chancer før klik på “Få en killing”. Følger spilleren introduktionen, giver første fødsel altid en ny variant. Parret kan kun få sorte, stribede killinger.
4. Vis killingen på et lille foto med navn og fem genpar. Et poteaftryk stempler “Ny i albummet” på det første foto af hver variant. Lad spilleren beholde killingen eller finde et hjem hos Alma. Albummet husker fotoet i begge tilfælde.
5. Peg derefter på Trøffel og Dis i butikken. Deres killinger kan ligne det første pars, men bærer et nyt anlæg. Nu vælger spilleren selv et manglende foto som mål.

## 3. Genetik og album

Brug en forenklet, fiktiv model med fem uafhængige genpar. Den er lavet til spillet. Hver kat har to alleler pr. gen, altså to udgaver af det samme gen. Gem altid rækkefølgen `B D A L S` og skriv det store bogstav først i hvert blandet par, fx `Bb`. Et stort bogstav dominerer ved de første fire gener. Hvidtegning har tre synlige trin.

| Gen | To store | Blandet | To små |
| --- | --- | --- | --- |
| B, grundfarve | BB sort | Bb sort, bærer chokolade | bb chokolade |
| D, farvestyrke | DD kraftig | Dd kraftig, bærer fortynding | dd fortyndet |
| A, mønster | AA stribet | Aa stribet, bærer ensfarvet | aa ensfarvet |
| L, pelslængde | LL kort | Ll kort, bærer lang pels | ll lang |
| S, hvidtegning | SS hvidt bryst, blis og poter | Ss hvide sokker | ss uden hvidt |

**Farven beregnes først ud fra B og D sammen.** Mindst ét stort B og mindst ét stort D giver sort. `bb` og mindst ét stort D giver chokolade. Mindst ét stort B og `dd` giver blågrå. `bb dd` giver lilla. A, L og S lægges oven på farven. Fx bliver `bb dd Aa ll Ss` til en lilla, stribet, langhåret kat med hvide sokker.

**Fire faste basiskatte.** Giv hver købt kat et nyt, unikt ID og et navn, fx “Dis 2”. Brug altid skabelonens præcise gener. De fire skabeloner er altid på lager til 12 mønter hver.

| Skabelon | Gener i fast orden | Synligt udseende | Fra start |
| --- | --- | --- | --- |
| Miso | BB DD aa Ll ss | Sort, ensfarvet, kort, uden hvidt | Ja |
| Kanel | bb DD AA Ll Ss | Chokolade, stribet, kort, sokker | Ja |
| Trøffel | bb DD aa Ll ss | Chokolade, ensfarvet, kort, uden hvidt | Nej |
| Dis | BB dd AA Ll Ss | Blågrå, stribet, kort, sokker | Nej |

**Oprindelse.** Der er kun to måder at oprette en kat på. Brug en af de fire skabeloner ved start og køb, eller træk gener fra to eksisterende forældre ved fødsel. En killing kan godt ligne en basiskat. Brug i så fald stadig dens nedarvede gener. Gæster, album, postkort, præstationer og butikstilbehør kan aldrig give ekstra katte, gener eller mutationer.

**Albumfelter.** Dan ved opstart alle kombinationer af farve `sort, chokolade, blågrå, lilla` × mønster `ensfarvet, stribet` × pels `kort, lang` × hvidt `ingen, sokker, blis`. Brug indeks fra nul. Beregn feltets ID som `(((farve × 2 + mønster) × 2 + pels) × 3 + hvidt)`. ID'erne går fra 0 til 47. Vis numrene 1 til 48 for spilleren.

Registrér udseendet straks ved start, køb og fødsel. Gem ét foto pr. felt med første kats navn, gener og tidspunkt. Brug aldrig navn, skjulte anlæg, alder, øjne, købsform eller tilbehør som en del af nøglen. Gengiv fotoet som et neutralt voksenportræt uden pynt. Behold det, når katten flytter.

**Albumvisning.** Vis fire farvefaner med hver 12 fotos, en samlet tæller og filteret “Mangler”. Hvert kort viser de fire egenskaber i tekst. Et tomt felt viser en silhuet med “Vælg som avlsmål”. Et fundet felt viser første foto og kan åbnes. Vis altid tydeligt, om en variant kan købes eller kun avles.

## 4. Arv, chancer og hjælp til det sidste foto

**Ved hver fødsel** arver killingen én tilfældigt valgt allel fra hver forælder for hvert af de fem genpar. Hver af forælderens to alleler har 50 % chance for at blive givet videre. Sæt et eventuelt stort bogstav først i det nye par. Gentag uafhængigt for alle fem gener og for hver killing. Tilfældighedskilden skal kunne udskiftes under test. Genindlæsning bevarer udfaldet. Tidligere forsøg ændrer aldrig chancerne.

Brug denne lille krydsning i hjælpen. To korthårede bærere kan få en langhåret killing.

| Ll × Ll | Anden giver L | Anden giver l |
| --- | --- | --- |
| Første giver L | LL, kort | Ll, kort |
| Første giver l | Ll, kort | ll, lang |

Her er 25 % `LL`, 50 % `Ll` og 25 % `ll`. Killingen har dermed 75 % chance for kort pels. To langhårede forældre giver 100 % langhårede killinger. Ved `Ss × Ss` er der 25 % blis, 50 % sokker og 25 % ingen hvidtegning.

**Beregn chancerne præcist.** Gennemgå de fire lige sandsynlige valg pr. gen, også når nogle giver samme bogstaver. Kombinér de fem sæt af valg. Der er 4⁵ = 1.024 lige sandsynlige veje for et par. Lad hver vej give én stemme til et albumfelt via samme funktion som ved fødsel. Summen skal være 1.024. Brug hele antal i sammenligninger og afrund kun ved visning. En lille positiv chance må aldrig blive vist som 0 %.

**Avlspanelet.** Vis forældrenes portrætter, genpar og de mulige fotos med procent pr. killing, sorteret efter chance. Markér manglende fotos. Vis også den samlede chance for et nyt foto pr. killing. Ved valgt mål og n killinger vises chancen for mindst ét match som `1 − (1 − p)ⁿ`, hvor p er chancen pr. killing. Brug det faktiske antal ledige pladser, når du bestemmer n. En prognose må ikke påvirke lodtrækningen.

**Find det bedste par.** Ved klik på et tomt foto undersøges alle par af forskellige voksne i caféen, også dem, som mangler pleje. Vis bedste par efter antal veje til det valgte felt. Ved samme positive chance vælges først parret med færrest manglende plejehandlinger og derefter med de laveste ID’er. Lad spilleren sætte parret ind med ét klik. Genberegn ved ændring af katte eller valgt mål, aldrig i hver animationsramme.

**Når en dublet er værd at beholde.** Hvis spilleren har valgt et albummål, der stadig mangler efter kuldet, så vis, om en killing kan forbedre chancen. Sammenlign det bedste par af voksne før fødslen med killingens bedste mulige par med én af de samme voksne. Beregn chancen pr. killing, som om den nyfødte var voksen. Brug de eksisterende optællinger uden afrunding. Vurdér hver killing i kuldet for sig.

Vis kun en forbedring, når chancen faktisk stiger. Skriv fx “Når Pjevs er voksen, kan du sætte den sammen med Trøffel. Din bedste chance stiger fra 0 % til 6,25 % pr. killing.” Vis rådet på fødselskortet før en eventuel adoption. Spilleren bestemmer stadig. Kortet må ikke oprette en reservation eller ændre gener, alder eller album.

**Eksempel til test.** De eneste voksne er Miso, Kanel og Trøffel. Målet er en ensfarvet, langhåret chokoladekat uden hvidt. Miso giver altid B, og Kanel giver altid A, så ingen af de tre par kan nå målet. Miso og Kanel får Pjevs med `Bb DD Aa Ll ss`. Albummet har allerede et foto af en sort, stribet, korthåret kat uden hvidt. Når Pjevs er voksen, kan den og Trøffel få en killing med ½ chance for chokolade, ½ for ensfarvet pels og ¼ for lang pels. Farvestyrke og fravær af hvidt er sikre. Samlet chance er 1/16, altså 6,25 %.

**Når chancen er nul.** Vis det første gen, der blokerer for målet. Hvis alle par giver 0 %, skal spilleren i stedet kunne vælge et par, der opfylder flest af de fem genetiske krav. Test hvert gen for sig mod målet. For lilla kræves fx både `bb` og `dd`. Hvis en forælder er `DD`, forklar “Dis kan give d videre. Behold en Dd-killing, og find en partner med Dd eller dd.” Tilbyd visning af katte, der bærer det manglende anlæg. Vis også de fire basislinjers gener.

**Krav pr. gen.** For et dominant træk skal mindst én kunne give det store bogstav. For et recessivt træk skal begge kunne give det lille bogstav. For `Ss` skal den ene kunne give S og den anden s i mindst én af de to retninger. For `SS` skal begge kunne give S, og for `ss` skal begge kunne give s. Et nyt mål ændrer kun vejledningen. Hvis målet nås, fjernes markeringen efter en kort lykønskning.

**Sådan kan spilleren nå hele albummet.** Trøffel × Dis giver altid `Bb Dd Aa`. Begge bærer `l`, så chancen for `Ll` er 1/2. Chancen for `Ss` er også 1/2. Derfor bliver 1/4 af killingerne i gennemsnit `Bb Dd Aa Ll Ss`. Behold to af disse killinger, og lad dem blive voksne. Hvert gen kan nu få alle tre kombinationer. Det giver 3⁵ = 243 genotyper og samtlige 48 synlige varianter med positiv sandsynlighed. Forældre skal være to voksne katte med forskellige ID’er. Der er ingen køns- eller slægtskabsbegrænsning.

**Vis, hvorfor det betaler sig at vælge forældre.** To fulde bærere har kun 1/1.024 chance for `bb dd aa ll ss`. Hvis spilleren først finder to `bb dd aa ll Ss`, stiger chancen for samme mål til 1/4. Vis rådet “Behold katte, der allerede har de ønskede recessive træk.” En konkret mellemstation er at avle to `bb Dd aa ll ss`. De kan også give `bb dd aa ll ss` med 1/4 chance, fordi kun D stadig varierer.

## 5. Pleje, fødsler og økonomi

- **Trivsel.** Nye katte starter med tom madskål og tomt hjerte. “Giv mad” og “Kæl” fylder hver sin indikator gratis. Gentagne klik på en fyldt indikator giver kun en lille reaktion. Ingen sult, dødsfald eller mistet trivsel, mens spillet er lukket.
- **Forældre.** Vælg to forskellige voksne i caféen. Begge skal have begge indikatorer fyldt. Vis den konkrete årsag, hvis knappen er inaktiv. Et gyldigt kuld tømmer de fire indikatorer én gang og koster ingen mønter. En afvist handling ændrer intet. Behold parret valgt efter fødslen, så næste forsøg er let.
- **Killinger.** Hver nyfødt er mindre end de voksne og bliver voksen efter 30 sekunder, også når spillet er lukket. Den kan få pleje eller blive adopteret med det samme. Vis resttiden. Opdatér alder og knapper ved udløb og ved genåbning.
- **Plads.** Ét dyr optager én plads. Start med én killing pr. kuld. Efter køb af en stor kurv kan spilleren vælge én eller op til tre. Brug det mindste af ønsket antal og ledige pladser. Vis det faktiske antal før klik. Ved nul ledige pladser skal både køb og avl afvises.
- **Adoption.** “Find et hjem” giver 8 mønter for en vilkårlig kat uden gæstekrav. En bestilling giver i stedet den aftalte betaling. Bekræft med kattens navn, beløb og en advarsel, hvis dens genkombination er unik i caféen. Fjern katten permanent, fjern ugyldige valg, og læg eventuelt båret tilbehør tilbage i skabet.
- **Beskyt fremdrift.** Efter enhver adoption skal der være mindst to voksne tilbage. Ved tom pung kan de få en killing med gratis pleje. Ved fuldt hus kan spilleren altid bortadoptere en killing eller en voksen ud over de sidste to. Reservér aldrig katte til ordrer. Gør køb og adoption sikre mod dobbeltklik.

| Køb | Pris | Virkning |
| --- | ---: | --- |
| Valgfri basiskat | 12 | Ny voksen med præcis én af de fire skabeloner |
| Fælles madbakke | 16 | “Plej parret” udfører de manglende plejehandlinger for begge valgte voksne |
| Ekstra vinduesplads | 24 | Kapacitet fra 6 til 10 og en ny synlig vinduesbænk |
| Stor kurv | 32 | Op til tre uafhængige killinger pr. kuld |
| Rød sløjfe eller mintgrønt tørklæde | 6 pr. type | Flyt tilbehøret mellem katte eller tag det af |
| Soltæppe eller hængeplante | 10 pr. type | Ændrer caféen synligt og kan slås til og fra |

Alle ting bortset fra katte købes kun én gang. En kat kan bære én ting ad gangen, hver ting kan sidde på én kat. Udstyr og indretning ændrer aldrig genetikken. Kontrollér pris, ejerskab og ledig plads igen, når handlingen udføres.

## 6. Gæster og postkort

Vis tre stamgæster med ét aktivt ønske hver. Kun katte født i caféen kan opfylde ønsker. Vis matchende katte og forklar manglende egenskaber. Hvert match flytter præcis én kat og betaler én gang. Første, andet og tredje besøg giver henholdsvis 14, 20 og 28 mønter. Opdatér den pågældende gæst med det samme.

| Gæst | Første besøg | Andet besøg | Tredje besøg |
| --- | --- | --- | --- |
| Alma, boghandler | Stribet | Stribet med sokker | Stribet med lang pels |
| Bo, keramiker | Kort pels | Chokolade | Chokolade med blis |
| Liv, fyrpasser | Uden hvidt | Blågrå | Lilla |

Hver opfyldt bestilling giver et postkort med kattens portræt. Lad Almas fortælling gå fra en tom læsestol til en kattebogklub, Bos fra et nyt værksted til en udstilling med poteaftryk og Livs fra en ensom nattevagt til et fyldt fyrtårn. Giv hvert kort én sætning om gæstens historie og én om kattens vane fra tabellen nedenfor. Indsæt kattens navn i stedet for Pjevs.

**Små vaner, der følger katten hjem.** Giv hver killing et navn ved fødslen. Brug Pjevs, Tilde, Nori, Birk, Figen, Sif og Bølle på skift med et nummer ved gentagelser. Lad resten ved division af kattens faste, numeriske ID med 3 bestemme vanen. Vis vanen på kattekortet og af og til i caféen. Den går igen efter adoption og påvirker hverken gener, priser, bestillinger eller albumfelter.

| Rest | Vane i caféen | Hilsen på postkortet |
| --- | --- | --- |
| 0 | Putter sig i en papkasse, så kun ørerne stikker op | Jeg købte en kurv til Pjevs. Kassen vandt. |
| 1 | Følger en måge med blikket fra vindueskarmen | Pjevs har talt syv måger i dag. Jeg tror, det var den samme. |
| 2 | Ælter en pude med skiftevis højre og venstre pote | Pjevs har æltet min sweater en størrelse større. |

**Almas første kort kan fx lyde sådan.** “Min læseklub har nu to medlemmer. Jeg købte en kurv til Pjevs. Kassen vandt.” Gem den færdige tekst én gang sammen med portrættet. Vis kortene igen i gæsternes mappe. Efter tredje besøg kan gæsten fortsat modtage katte via almindelig adoption til 8 mønter uden nye historiekort.

## 7. De 16 præstationer og spillets slutning

Vis en fane med 16 tegnede emblemer, navn, krav og status. Vis tal for delmål. Hver præstation får sit eget faste ID og udløsningstidspunkt. Når én handling giver flere præstationer, vis beskederne i kø. En præstation giver et stempel og ingen spilfordel. Et opfyldt krav kan aldrig mistes ved adoption eller genstart af browseren.

| ID | Navn | Præcis betingelse |
| --- | --- | --- |
| 01 | Fire små poter | Første killing født |
| 02 | Bløde hænder | Mindst 10 fyldte madskåle og 10 fyldte hjerter i alt |
| 03 | De fire første | Alle fire basisudseender registreret, uanset oprindelse |
| 04 | Det lå i familien | En ll-killing født af to korthårede forældre |
| 05 | Skjult farve | En dd-killing født af to Dd-forældre |
| 06 | Fem par i spil | En killing født med Bb Dd Aa Ll Ss |
| 07 | Lilla lykke | En killing født med bb dd |
| 08 | Poteaftryk | Alle tre niveauer af hvidtegning findes i albummet |
| 09 | Et godt hjem | Første adoption via en gæstebestilling |
| 10 | Hilsen hjemmefra | Alle ni forskellige historiepostkort modtaget |
| 11 | Plads til flere | Alle tre permanente opgraderinger købt |
| 12 | Klar til portræt | En kat bærer tilbehør, mens mindst én dekoration er aktiv |
| 13 | Første side | Mindst 12 af 48 felter fundet |
| 14 | Halvvejs | Mindst 24 af 48 felter fundet |
| 15 | Sidste stræk | Mindst 36 af 48 felter fundet |
| 16 | Hele familien | Alle 48 felter fundet |

**Sejr.** Ved 48 forskellige gyldige felter sættes `wonAt` én gang. Dette gælder også, hvis sidste billede kommer fra et basiskøb. Tildel præstation 16 og gem hele handlingen før visning. Der er intet krav om bestemte katte i caféen, gæstehistorier, resterende mønter eller andre præstationer.

Vis “Albummet er fuldt!” med alle 48 portrætter, et gyldent poteaftryk, antal fødte killinger, adoptioner og optjente præstationer. Knapperne er “Se album” og “Spil videre”. Bevar alt indhold, og lad spilleren færdiggøre resterende præstationer. Genåbning viser et permanent vindermærke og adgang til sejrssiden uden en ny sejrsbesked. Et nyt spil kræver en separat bekræftelse i indstillinger.

## 8. Grafik og betjening

**Motiv.** Tegn en lille havnecafé i varmt eftermiddagslys. Brug brede vinduer med både og tage i baggrunden, trægulv i perspektiv, bløde skygger, en madskål, en vindueskarm og en rund kurv. Lad kattene fylde forgrunden. Brug samme stregtykkelse og afrundede former i møbler, katte, emblemer og ikoner.

**Havnen tænder lys.** Ved 12, 24 og 36 forskellige fotos tændes først et vindue i bageriet, så lyskæden på kajen og til sidst lanternerne på bådene. Ved 48 tænder fyrtårnet, og en gylden stribe spejler sig i vandet. Lad havnen stå oplyst efter sejren. Brug fire enkle lag i den eksisterende baggrund, styret direkte af albumantallet. De kræver ingen køb eller afsluttede gæstehistorier.

**Placering på en bred skærm.** Tabellen viser skærmens områder efter første fødsel, før adoption og køb.

| Område | Venstre del | Højre del |
| --- | --- | --- |
| Top | Kitties · 30 mønter · 3/6 pladser | Album 3/48 · Præstationer · Indstillinger |
| Midte | Caféen fylder cirka to tredjedele af bredden | Valgt killing, portræt, genpar og handlinger |
| Bund | Mine katte · Avl · Gæster · Butik | Aktivt albummål eller næste råd |

Vis album og præstationer i store paneler, som kan lukkes uden at miste det valgte par. På telefonen ligger kattekortet under scenen. Ved 390 px bredde må kun lokale lister rulle sidelæns. Brug knapper med tydelige navne, synlig tastaturmarkering og mindst 44 px trykflade. Escape lukker øverste dialog. Lad spilleren vælge alle katte i en liste, også hvis de overlapper i scenen.

**Farver.** Brug flødefarvet papir `#FFF4DF`, mørk blomme `#36283A` til tekst, grøn `#20695D` til primære knapper og varm abrikos `#F3A36C` til accenter. Pelsens fire grundfarver er `#48414C`, `#955B44`, `#8596AF` og `#BA9AB8`. Brug synlige markeringer og tekst sammen med farverne.

**Kattens lag bagfra og frem.** Skygge, buet hale, krop og ben, hoved med ører, pelsmønster, hvide områder, øjne, snude, knurhår og tilbehør. Tegn lang pels med kindtotter, brystkrave og busket hale. Tegn tydelige pandestriber og haleringe, også på mørk pels. Bevar grundfarve og mønster synligt ved blis. Brug entydige SVG-id'er pr. tegning, hvis du bruger masker.

**Bevægelse.** Lad hver kat veksle mellem at gå med små skridt, sidde, blinke og sove. Placér den på en ledig plads i scenen og vend kroppen i gangretningen. Når spilleren giver mad, går katten til skålen. Ved kæl lukker den øjnene, løfter halen og viser et hjerte. En killing starter i cirka 70 % størrelse. Når “Reduceret bevægelse” er aktiv, erstattes vandring og hop af rolige stillinger og tydelige statusændringer. Lad katten vise sin vane i nogle af pauserne. Hold katten klikbar, også i kassen. Ved reduceret bevægelse vises vanen som en fast positur, og poteaftrykket og havnens lys vises straks.

## 9. Spiltilstand og lagring

Brug én fælles spiltilstand. Hold dialoger og animationspositioner adskilt fra varige data. Beregn alderstrin, udseende, kapacitet og albumantal fra de gemte værdier, så de ikke kan komme ud af takt.

| Del | Felter, der skal bevares |
| --- | --- |
| Spil | Version 1, starttid, næste unikke katte-ID, mønter, valgt albummål, wonAt |
| Katte | ID, navn, fem genpar, oprindelse, forældrenes ID’er og gener ved fødsel, voksentidspunkt, mad, kontakt, tilbehør |
| Album | Felt-ID → første foto med navn, gener og tidspunkt |
| Café | Købte opgraderinger, ejet tilbehør, ejede og aktive dekorationer |
| Historier | Trin 0–3 pr. gæst og et gemt portræt, navn og replik pr. kort |
| Fremskridt | Antal fyldte madskåle og hjerter, fødte killinger og adoptioner, tildelte præstationer med tidspunkt |

**En handling ad gangen.** Kontrollér alle krav, udfør ændringen, registrér nye fotos og tællere, vurder præstationer og sejr, gem, og opdatér derefter visningen. Undersøg hver killing i et kuld for præstationer ved fødsel, også hvis den ligner en tidligere kat. Skab aldrig et nyt kuld under visning. Gem kun efter gyldige handlinger.

**Lokal lagring.** Gem som JSON under `kitties.v1` i localStorage. Valider version, genpar, unikke ID'er, albumfelter og ikke-negative beløb ved indlæsning. En købt kat skal svare til en basiskat. For en født kat gemmes også begge forældres gener, så dens arv kan valideres, selv når en forælder er flyttet. Ved blokeret lager skal spillet fortsætte i hukommelsen med en synlig advarsel. Ved beskadigede data må originalen ikke overskrives automatisk. Tilbyd download af den gamle fil og bekræftet nulstilling.

Tilføj eksport og import af valideret JSON fra indstillinger, så spilleren kan flytte sin café mellem browsere. Bekræft før erstatning. Afvis en ugyldig fil uden at ændre det aktive spil. Vis importerede navne og postkort som ren tekst. Brug samme datakontrol ved filimport og indlæsning. Tæl kun gyldige, unikke felter, der svarer til fotoets genpar.

## 10. Byggerækkefølge til kodemodellen

Gennemfør ét trin ad gangen. Ret fejl ved hvert kontrolpunkt, før du fortsætter. Tiderne er vejledende. Brug beregningen af bedste par til rådet om dubletter, og brug de eksisterende postkort til kattenes vaner. Hvis tiden er knap, vis vanerne som stillbilleder og tænd lysene uden overgange. Bevar spillereglerne og en synlig forskel på alle 48 varianter.

| Tid | Arbejde | Kontrolpunkt |
| --- | --- | --- |
| 0–4 min. | Genetik, basisdata, album og sandsynligheder | Automatiske tests af arv, 48 felter og første kuld består |
| 4–8 min. | Kattetegner, café, klik, pleje, fødsel og lokal lagring | Åbn lokalt, få en killing, genindlæs og genkend de samme tre katte |
| 8–12 min. | Avlsmål, bedste par, butik, adoption og økonomi | Find et mål, opfyld Almas første ønske og køb en opgradering |
| 12–16 min. | Gæster, postkort, præstationer, sejr og sikkerhedskopi | Udløs flere præstationer og gennemfør et testspil ved 48/48 |
| 16–20 min. | Bevægelse, små skærme, fejltilstande og gennemspilning | Kontrollér listen nedenfor, ret fejl og åbn det færdige spil |

## 11. Acceptprøver før aflevering

Kør de følgende prøver mod de samme regler, som spillet bruger. Lav særskilte testdata til sjældne udfald. Spillets brugerflade må ikke indeholde en genvej til at tilføje en variant, vælge en killings gener eller fylde albummet.

| Prøve | Forventet resultat |
| --- | --- |
| 1. Nyt spil og gentagne køb | Miso og Kanel giver 2/48. Køb af alle fire skabeloner, også gentagelser, kan højst give 4/48. Herefter giver kun fødsler nye fotos. |
| 2. Første par | Miso × Kanel giver kun sorte stribede killinger. Kort pels med og uden sokker giver hver 37,5 %. Lang pels med og uden sokker giver hver 12,5 %. Ingen killing har dd. |
| 3. Recessive gener | Ll × Ll giver ll i 1 af 4 valg. LL × ll giver altid Ll. ll × ll giver altid ll. Ingen killing arver en allel, som begge forældre mangler. |
| 4. Hele udfaldsrummet | Trøffel × Dis giver fuld bærer i 256 af 1.024 tilfælde. Kryds to forskellige fulde bærere. De 1.024 veje giver 243 genotyper, alle 48 felt-ID'er og præcis ét tilfælde af bb dd aa ll ss. |
| 5. Samme foto | BB DD AA LL ss og Bb Dd Aa Ll ss giver samme felt. Kontrollér også, at pynt og adoption ikke ændrer antallet. |
| 6. Penge og historier | Få første killing og giv den til Alma. Der er nu 44 mønter, to voksne, 3/48 og ét postkort. Dobbeltklik betaler ikke igen. Forkert match og køb uden penge ændrer intet. |
| 7. Ingen blindgyde | Med 0 mønter og to voksne kan man avle og få 8 mønter. Ved fyldt café bruges ingen pleje. Med stor kurv og én ledig plads fødes kun én killing. Samme kat, en killing eller en manglende forælder afvises som par. |
| 8. Tid og lagring | Genåbn efter 30 sekunder. Killingen er voksen med uændrede gener. Indlæsning ændrer ingen tællere. Tjek eksport, import, ugyldig JSON og blokeret lager. |
| 9. Præstationer | Afprøv alle 16 krav med kontrollerede hændelser. Tjek flere på én gang, hvoraf én udløses af kuldets anden killing. Ingen dobbelt tildeling efter genindlæsning. |
| 10. Sejr | Start i isolerede testdata med 47 forskellige fotos. En dublet giver ingen sejr. Tilføj sidste manglende gennem en gyldig fødsel. Gentag med en manglende basisvariant via køb. Begge skal give præcis én sejr, selv med uafsluttede historier. |
| 11. Grafik | Vis alle 48 portrætter samlet i testsiden. Se efter ens varianter, usynlige striber, afklippede ører og tildækkede sokker. Tjek café, kort og album ved 1440 og 390 px bredde og med reduceret bevægelse. |
| 12. Lokal drift | Åbn index.html uden netværk. Spil en hel runde fra pleje til adoption og køb, luk og åbn igen. Ingen lyd, manglende filer, eksterne forespørgsler eller fejl i konsollen. |
| 13. En nyttig dublet | Brug Pjevs fra afsnit 4 med fotoet fundet på forhånd. Albummet får intet nyt felt. Kortet viser 0 % → 6,25 % med Trøffel. Ventetiden på 30 sekunder gælder stadig. Ved uændret chance eller opnået mål vises intet råd. |
| 14. Liv i caféen | Kontrollér alle tre vaner på katten og det gemte postkort. Genåbn efter adoption. Kortet er uændret. Kontrollér lyset ved 11/12, 23/24, 35/36 og 47/48 fotos. Alle fire lys forbliver tændt, når man spiller videre. |

**Aflevering.** Angiv filen, som starter spillet, hvordan testsiden åbnes, og hvilke prøver der faktisk er gennemført. Beskriv eventuelle mangler konkret. Aflever det fungerende spil og alle lokale filer samlet.
