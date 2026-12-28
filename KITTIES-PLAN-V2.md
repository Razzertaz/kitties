# Kitties 2 – røde katte, nye gæster og bedre balance

**Byg en engelsksproget udvidelse af Kitties.** Start en ny café med to katte og 2/120 fotos. Caféen skal kunne rumme op til 100 katte fordelt på ti rum. Vis ét rum ad gangen. Genbrug udsigten over havnen, og giv hvert rum sit eget møbelpar, som kattene kan sidde og sove på. Giv spilleren et tidligt valg mellem lettere pleje, en ny kat og legetøj. Lad større køb følge opdagelserne i albummet. Caféen skal føles beboet, også når spilleren bare ser på en kat, der sover.

**Til kodemodellen.** Læs planen og de aktuelle filer. Byg videre på spillet i mappen. Bevar lokal drift ved dobbeltklik, egen SVG-grafik, eksport og import af version 2, reduceret bevægelse og et helt lydløst spil. Den gamle plan beskriver version 1. Denne plan har forrang. Vejledningen er på dansk. Al tekst i det færdige spil skal være på engelsk.

## 1. De første minutter i Harbor Café

1. Start med 30 mønter, seks pladser, Miso som hankat og Cinnamon som hunkat. Alle voksne har samme størrelse på scenen. Vis “Feed and pet Miso and Cinnamon to welcome your first kitten.”
2. Tryk på “Feed”, og hold “Pet” nede, mens katten lukker øjnene og hjertet fyldes. Første kuld matcher altid Almas første ønske om en stribet killing.
3. En adoption hos Alma giver 14 mønter. Med urørte startpenge har spilleren nu præcis 44 og kan købe “Grooming Brush”. Vis knappen “View in Shop”. Købet er frivilligt. Der uddeles ingen gratis børste.
4. Spilleren kan også spare op til “Yarn Ball” eller købe Saffron. Saffron sammen med en af de fire oprindelige basiskatte af modsat køn giver altid skildpaddefarvede killinger.
5. Når Alma får sin tredje kat, kommer en ny gæst straks ind på hendes plads. Hendes tre hilsner ligger fortsat i “Postcards”.

## 2. Rød, creme og skildpaddefarvet pels

**Ét nyt genpar.** Tilføj O sidst i den eksisterende rækkefølge, så den bliver `B D A L S O`. De fem gamle genpar bevarer deres regler. Køn gemmes separat. Begge køn kan have alle farver. Dette er spillets egen arveregel. Farvebetegnelserne tager inspiration fra [Cat Fanciers’ Associations oversigt over pelsfarver](https://cfa.org/coat-color-descriptions/).

| O-par | Normal farvestyrke, DD eller Dd | Fortyndet farve, dd |
| --- | --- | --- |
| oo | Sort ved BB/Bb, chokolade ved bb | Blågrå ved BB/Bb, lilla ved bb |
| OO | Rød uanset B | Creme uanset B |
| Oo | Sort/rød eller chokolade/rød | Blågrå/creme eller lilla/creme |

Ved `OO` skjules grundfarven B kun i udseendet. Den skal stadig gemmes og nedarves. Ved `Oo` ses begge farver som adskilte, ujævne pletter. `OO × oo` giver 100 % `Oo`. `Oo × Oo` giver 25 % `oo`, 50 % `Oo` og 25 % `OO`. `Oo × oo` og `Oo × OO` giver hver to mulige udfald med 50 % til hvert.

**Køb og avl.** Brug fem basislinjer til 12 mønter stykket. Kun disse fem udseender kan købes. De resterende 115 kræver avl. Ingen gæster, gaver eller opgraderinger giver katte eller ændrer gener.

| Basislinje | Genpar i fast rækkefølge | Farve i butikken |
| --- | --- | --- |
| Miso | BB DD aa Ll ss oo | Black |
| Cinnamon | bb DD AA Ll Ss oo | Chocolate |
| Truffle | bb DD aa Ll ss oo | Chocolate |
| Mist | BB dd AA Ll Ss oo | Blue |
| Saffron | bb DD aa Ll ss OO | Red |

**Alle kombinationer.** Hver farve findes med eller uden striber, kort eller lang pels og tre grader af hvidt. Det giver 12 felter pr. farve. Brug “Tortoiseshell” til blandet pels, “Torbie” ved striber og “Calico” ved hvid blis, hvidt bryst og hvide poter. Ved både striber og blis bruges “Patched Tabby & White”. Bevar sokker som særskilt tekst, når de er eneste hvide tegning. Navnene beskriver kombinationerne og giver ingen ekstra felter.

| Farveindeks | Engelske farvenavne i fast rækkefølge | Interne ID'er | Fotos |
| --- | --- | --- | ---: |
| 0–3 | Black, Chocolate, Blue, Lilac | 0–47 | 48 |
| 4–5 | Red, Cream | 48–71 | 24 |
| 6–9 | Black & Red, Chocolate & Red, Blue & Cream, Lilac & Cream | 72–119 | 48 |
| Alle | Ti farver med 12 felter hver | 0–119 | **120** |

**Feltnøgle.** Brug uændret `farve × 12 + stribet × 6 + lang × 3 + hvid`. Stribet og lang er 0 eller 1. Hvid er 0 for ss, 1 for Ss og 2 for SS. Vis ID + 1 i spillet. Fx er `bb dd Aa ll SS Oo` lilla/creme, stribet, langhåret og trefarvet. Den hører til felt 119, vist som foto 120. To røde katte, der kun er forskellige ved B, deler foto.

**Grafik.** Udvid `cat()` i `cats.js`. Brug varm rødorange og en tydeligt mørkere creme end den hvide blis. Læg farvepletter på kind, flanke og hale inden for pelsens kontur. Læg striber oven på pletterne og hvidt oven på begge. Frihold øjne, snude og tilbehør. Lad samme felt have samme tegning i café, prognose, album og postkort. Brug entydige SVG-id'er ved genbrug af masker.

## 3. Beregn chancerne og bevis, at albummet kan fyldes

I `genetics.js` ændres `loci`, `traits`, `bases`, `validGenes`, `parts`, `field`, `paths`, `odds`, `requirements`, `bestPair` og `percent` samlet. Afled antal genpar, felter og mulige veje fra de fælles definitioner. Der er nu 4⁶ = 4.096 lige sandsynlige veje pr. par. Beregn kun den fulde fordeling i avlspanelet for det valgte, gyldige par, når hints er slået til. Optæl efter synligt felt, så skjulte B-varianter samles. Afrund først ved visning. Én vej ud af 4.096 vises fx som `0.02%`.

**Mål og blokeringer.** Beskriv hvert mål med krav til de enkelte genpar. For rød og creme er B frit og springes over, så der er fem relevante krav. For de øvrige farver er der seks. Test hvert krav mod de fire mulige kombinationer ved det pågældende gen. Brug samme krav til prognoser, avlsråd og listen over bærere. Erstat farvegenvejene i `guide()`. Den nuværende test `col >= 2` ville fejlagtigt regne fx rød som fortyndet.

**Kontrolkrydsning.** Saffron × Mist giver altid `Bb Dd Aa` og `Oo`. Halvdelen får `Ll`, og halvdelen får `Ss`. Samlet bliver 1/4 fulde bærere med `Bb Dd Aa Ll Ss Oo`. To af disse med modsat køn kan give alle 729 genotyper og 120 fotos. Ved køb af Saffron og Mist kan spilleren selv vælge modsatte køn. Der tilføjes ingen slægtskabsregel.

**Fordeling til automatisk kontrol.** For to fulde bærere skal de ti farver i tabelrækkefølge have henholdsvis 576, 192, 192, 64, 768, 256, 1.152, 384, 384 og 128 veje. Tallene er summen af vejene til hver farves 12 fotos. De summerer til 4.096.

**Første par.** Miso × Cinnamon giver stadig kun sorte, stribede killinger. De fire synlige udfald har chancerne 37,5 %, 37,5 %, 12,5 % og 12,5 %. Genbrug chancerne pr. killing til kuld via `1 − (1 − p)ⁿ`. Begræns cachen for fulde fordelinger, fx til de seneste 256 par.

**Find bedste par blandt 100 katte.** Ved 50 voksne af hvert køn kan der være 2.500 par. Brug kun det valgte albummål i `bestPair` og rådet om en nyttig dublet. Tæl for hvert genpar, hvor mange af de fire lige sandsynlige kombinationer der opfylder kravet. Husk gentagne bogstaver. Gang de seks antal sammen, og del med 4.096. Et frit B-gen tæller som fire. Ved 2.500 par kræver det højst 60.000 sammenligninger af enkeltgener i stedet for at gennemløbe 10.240.000 fulde arveveje.

Brug samme metode til at tælle opfyldte krav ved 0 % chance. Ved samme positive chance prioriteres færrest manglende plejehandlinger og derefter laveste ID'er. Genberegn ved nyt mål, ændret bestand, opvækst eller ændret pleje. Et rumskift, en søgning eller en animation ændrer ikke det bedste par.

## 4. Køn og gyldige par

- Gem `sex` på hver levende kat som `male` eller `female`. Vis tekst og symbol i profilen, “My Cats”, forældrevalg, butik og fødselskort. Vælg frit ved køb til samme pris. Lad kønsvælgeren foreslå den partner, caféen har færrest af. En nyfødt har 50 % chance for hvert køn. Hold lodtrækningen for køn adskilt fra lodtrækningen for gener, så valg af køn og navne aldrig flytter de tilfældige tal i arvetesten.
- Et par kræver to forskellige voksne i caféen, én han og én hun. Rækkefølge og rumnummer er ligegyldige. Hunkattens hviletid, pleje og plads kontrolleres derudover ved selve fødslen. Køn påvirker ingen gener, farver, fotos, gæsteønsker, priser eller belønninger.
- Del kontrollen af alder, identitet og køn mellem `pairError`, forældrevalg, bedste par, fælles pleje af et valgt avlspar og fødsel. Ved en prognose for en nyfødt må kun alderskravet på denne ene killing tilsidesættes. Fjern antagelsen om, at en bestemt kat har det højeste ID. Fjern kun spejlede dubletter, når alle par undersøges.
- Ved start, indlæsning eller adoption vælges et gyldigt standardpar, hvis det tidligere valg er væk. Bevar et gyldigt eksisterende valg. Hvis ingen matcher, vis grunden uden at læse felter på et tomt resultat. En afvist handling ændrer ingen værdier.
- Udvid den nuværende beskyttelse af de sidste to voksne. En adoption skal efterlade mindst én voksen af hvert køn. Forklar fx “Keep one adult female until another grows up.”. Kontrollér igen ved bekræftelse. Så kan et par altid skaffe en ny killing med gratis pleje, også med nul mønter.

### 15 sekunders hvile efter et kuld

**Kun moren holder pause.** Start 15 sekunders hvile i det øjeblik, kuldet er født, før det første fødselskort vises. Et kuld på én, to eller tre killinger giver samme pause. Hankatten kan få et nyt kuld med en anden hunkat, så snart de øvrige krav er opfyldt.

**Kontrollér ved fødslen.** Find moren ud fra `sex` uanset rækkefølgen. Afvis i `breed()` via `pairError`, hvis `now < restUntil`, før der bruges pleje eller trækkes tilfældige tal. Sæt kun morens `restUntil = now + 15000` én gang ved en vellykket fødsel. Afviste forsøg, partnerskift, rumskift og adoption af killinger ændrer ikke fristen.

**Vis ventetiden.** Vis fx “Resting · 12s” ved moren i “My Cats”, på kattekortet og i “Breeding”, også med “Breeding Hints” slået fra. Rund de resterende sekunder op. Hold knappen til et nyt kuld inaktiv, og opdatér den ved udløb uden et ekstra klik. Et nyt kuld kræver altid et aktivt valg.

**Brug ventetiden.** Spilleren kan fortsat vælge par, fodre og kæle. Pleje tæller til næste kuld og forkorter ikke pausen. Moren tæller stadig som voksen ved adoption. Bevar prognoser og rangeringen af bedste par, når hints er slået til. Vis resttiden, hvis den anbefalede hunkat hviler.

## 5. Gæsterne skifter efter tre adoptioner

Behold tre samtidige pladser. Alma, Ben og Liv starter med de oprindelige ønsker i engelsk udgave. Ved tredje opfyldte ønske arkiveres de tre postkort, og en ny gæst overtager straks netop den plads. De andre gæster beholder deres fremskridt. Vis en kort velkomst og den nye gæsts første ønske. Der er ingen sidste gæst.

| Gæst og erhverv | Ønske 1 | Ønske 2 | Ønske 3 |
| --- | --- | --- | --- |
| Alma · Bookseller | Tabby | Tabby with socks | Long-haired tabby |
| Ben · Potter | Short hair | Chocolate | Chocolate with a blaze |
| Liv · Lighthouse keeper | No white markings | Blue | Lilac |
| Rosa · Baker, efter Alma | Long hair | Red | Red with socks |
| Finn · Boatbuilder, efter Ben | White socks | Any tortoiseshell mix | Torbie |
| Hazel · Gardener, efter Liv | White blaze | Cream | Blue & Cream with a blaze |

**Stabile identiteter.** Behold numeriske gæste-ID'er. Lad ID være `plads + 3 × runde`, hvor pladserne er 0–2 og første runde er 0. Efter Alma med ID 0 kommer Rosa med ID 3, derefter ID 6. Gæster med ID 1 og 2 skifter uafhængigt. Hold styr på den viste plads i `guestTab`. Udled dens aktive gæst af de sammenhængende afsluttede forløb i `cards`. Tæl trin pr. gæste-ID. Genindlæsning må aldrig give nye ønsker.

**Fra ID 6.** Generér gæstens navn, erhverv og tre ønsker ud fra et fast spilfrø og gæstens ID. Brug fx en liste med fornavne og en med efternavne i blandet rækkefølge, så samme fulde navn ikke optræder to gange i de tre aktive pladser eller ved direkte udskiftning. Brug fx blomsterbinder, fisker, urmager, fotograf, konditor og bibliotekar med tre korte replikker pr. erhverv. Første ønske gælder ét mønster, én pelslængde eller én hvidtegning. Andet ønske gælder en farve eller farvefamilie. Tredje ønske kombinerer den med et andet synligt træk. Variér ønskerne fra forgængeren på samme plads.

Vælg kun ønsker, som matcher mindst ét af de 120 felter. Genbrug én sammenligning for ønsketekst, liste, fødselskort og betaling. “Any tortoiseshell mix” dækker indeks 6–9, også med hvidt eller striber. Finns sidste ønske kræver striber og en af farverne 6–9 uden stor blis. Ønsker om Red, Cream og de fire klassiske farver refererer kun til den præcise farvefane. Undgå identiske ønsker i samme forløb. Brug et fast katalog og en deterministisk rotation, så heller ikke fravalg af et gentaget ønske kræver ubegrænset søgning. Gem de tildelte gæsters navn, job og ønsker med deres ID, så snart de bliver aktive. Vis brugerdata som ren tekst.

**Adoption.** Kun katte født i caféen opfylder bestillinger. På fødselskortet foreslås det bedst betalte aktive match. Ved lighed vælges laveste pladsnummer. Giv også adgang til de øvrige match. Uden match vises “Find a home · 8 coins” uden gæstenavn. Kontrollér katte-ID, gæste-ID, aktivt trin og match ved bekræftelse. En gammel besked må aldrig aflevere til en efterfølger eller udløse en ekstra betaling.

**Postkort.** Behold kattens navn, foto, vane og den oprindelige tekst. Gruppér arkivet efter gæste-ID med navn og job. Vis seneste afsluttede forløb først, fx ti pr. side. Kort må aldrig overskrives ved udskiftning. Hold almindelige adoptioner uden for gæsteforløbet. Et kort fra Alma kan fx lyde “The book club has a new member. Clover fell asleep on page two.”

## 6. Pleje, køb og tempo

**Før børsten.** Giv mad med ét klik. Hold “Pet” nede i 1,8 sekunder på den valgte kat. Et hjerte fyldes i tre trin à 0,6 sekund. Ørerne vipper, øjnene lukker, og til sidst viser kortet “Petted ✓”. Med reduceret bevægelse bruges tre faste hjertefelter. Understøt mus, touch og mellemrum eller Enter. Tre separate korte tryk kan også fylde hjertet.

Bevar hele trin på det åbne kort, når spilleren slipper. Ét kort tryk tæller for ét trin. Et langt tryk tæller kun for de trin, der faktisk blev fuldført. Opsnap efterfølgende klik, så samme input aldrig tæller dobbelt. Afbryd ved skift af kat eller rum, mistet fokus, annulleret berøring eller skjult fane. En gammel timer må aldrig pleje næste kat. Andre killingers opvækst må ikke nulstille igangværende pleje.

Kun et fuldt hjerte sætter `love` og øger tælleren én gang. Pleje er altid gratis. En ejet “Grooming Brush” giver fuldt hjerte med ét tryk pr. kat. Efter et kuld tømmes mad og hjerte som før. Ingen betaling pr. brug og ingen slid på tingene.

**Forslag til butikken.** Vis pris og eventuelle fotokrav fra start. Kræv både pengene og de viste betingelser ved køb. Køb hver fast vare én gang. Basiskatte kan genkøbes, og “Add a Room” gentages op til ni gange. Det er altid muligt at slå legetøj og pynt fra og til uden at betale igen.

| Vare | Mønter | Betingelse | Virkning |
| --- | ---: | --- | --- |
| Grooming Brush | 44 | Fra start | Ét tryk for fuldt hjerte |
| Yarn Ball | 60 | Fra start | En fælles bold, som kattene kan lege med |
| Pair Care Tray | 180 | 8 fotos og børsten | Giv begge valgte forældre mad og kæl med ét klik |
| Window Bench | 360 | 16 fotos | Udvid første rum fra 6 til 10 pladser og åbn for køb af flere rum |
| Large Basket | 720 | 24 fotos | Vælg 1 eller op til 3 killinger efter ledige pladser |

Behold de fire små køb “Red Bow”, “Mint Scarf”, “Sun Rug” og “Hanging Plant” som billige valg til henholdsvis 6, 6, 10 og 10 mønter. En almindelig adoption giver 8. De tre ønsker pr. gæst giver 14, 20 og 28. Betalinger lægges aldrig sammen for samme kat.

**Hvor hurtigt kan man få børsten?** Med 30 fra start rækker ét match hos Alma eller to almindelige adoptioner. Med startparret er der mindst 15 sekunder mellem de to fødsler. Køber spilleren først Saffron og Mist for 24, er der 6 tilbage. Så rækker fem almindelige adoptioner. Børsten skal stadig købes, uanset hvor mange kuld der er født.

## 7. Langsigtet progression i havnen

**Forslag til en ekstra fane i butikken.** “Harbor Projects” viser næste projekt, fotokrav, saldo og et lille billede af resultatet. Gør projekterne uafhængige, medmindre tabellen angiver et krav. Spilleren kan spare op til sin favorit uden at købe alle tidligere projekter. Kun albummet afgør sejren.

| Projekt | Fotos | Mønter | Hvad spilleren får |
| --- | ---: | ---: | --- |
| Pair Journal | 12 | 240 | Gem tre selvvalgte par og vælg dem igen med ét klik. Markér et par som utilgængeligt, hvis en kat flytter. |
| Postcard Rail | 24 | 460 | Hæng op til tre valgte gæstekort på cafévæggen. Valget kan ændres. |
| Café Care Kit | 40 | 800 | Kræver Pair Care Tray. Giv alle katte i caféen den manglende pleje med ét klik. Tæl kun reelt fyldte skåle og hjerter. |
| Golden Hour | 60 | 1.200 | Vælg en varm solnedgang over havnen med længere skygger. |
| Cozy Corner | 80 | 1.800 | En polstret soveplads med valgfrit tæppe. En sovende kat kan ligge her uden at få en ekstra plads i bestanden. |
| Starlit Harbor | 100 | 2.400 | Vælg en nattehimmel med stjerner, vindueslys og rolige spejlinger. |

Tilføj et lille stempel på hver af de ti fulde farvesider. Ved 5, 15 og 30 helt afsluttede gæsteforløb låses der op for henholdsvis “Harbor Blue”, “Peach” og “Moonlight” som ekstra farver til bolden. De kan optjenes før køb af bolden. Kun én bold er aktiv ad gangen. Ingen af disse belønninger ændrer avlschancer eller skaber nye pligter.

### Flere rum i caféen

Efter “Window Bench” viser butikken én knap, “Add a Room”, med næste pris, fotokrav og kapacitet efter købet. Vis fx “10 → 20 spaces · 400 coins · 20 photos”. Vis også det næste rums navn og en lille tegning af dets to møbler. Hvert køb åbner ét nyt rum med ti pladser og møblerne inkluderet. Brug samme handling og samme beregning på alle trin. Spillerens køb af rum er frivillige og indgår ikke i sejrskravet.

| Nyt rum | Samlet kapacitet | Krav til album | Pris i mønter |
| --- | ---: | ---: | ---: |
| 2 | 20 | 20 | 400 |
| 3 | 30 | 25 | 450 |
| 4 | 40 | 30 | 500 |
| 5 | 50 | 35 | 550 |
| 6 | 60 | 40 | 600 |
| 7 | 70 | 45 | 650 |
| 8 | 80 | 50 | 700 |
| 9 | 90 | 55 | 750 |
| 10 | **100** | **60** | **800** |

Det sidste rum kan åbnes halvvejs gennem albummet, hvis spilleren har sparet op. Kræv de foregående rum, og kontrollér forventet rumnummer, pris, fotos og saldo ved bekræftelse. Et dobbeltklik må aldrig købe to trin. Vis “All 10 rooms open” ved maksimal kapacitet.

### Økonomi med og uden tilbygninger

De fem køb i afsnit 6 og de seks havneprojekter koster tilsammen 8.264 mønter. De ni ekstra rum koster 5.400 i alt. Med alle rum bliver det **13.664 mønter** før katte og småting. “Window Bench” er allerede medregnet én gang.

Ni almindelige adoptioner og én gæsts tre ønsker giver 134 mønter pr. 12 adoptioner. Med 30 fra start og 36 til de tre øvrige basislinjer rækker 62 hele runder til alle de nævnte køb uden tilbygninger. Med alle tilbygninger rækker 103 runder. Eksemplerne forudsætter, at fotokravene også er nået.

| Tid pr. adoption | Uden tilbygninger, 744 adoptioner | Med alle rum, 1.236 adoptioner |
| --- | ---: | ---: |
| 5 sekunder | 1 t 2 min | 1 t 43 min |
| 10 sekunder | 2 t 4 min | 3 t 26 min |
| 20 sekunder | 4 t 8 min | 6 t 52 min |
| 30 sekunder | 6 t 12 min | 10 t 18 min |

**Tempo med én hunkat.** Over længere tid kan én hunkat højst få fire kuld i minuttet. Ved én killing pr. kuld kræver tabellens hurtigste tempo flere hunkatte. Med “Large Basket” kan én hunkat give tre killinger hvert 15. sekund, svarende til fem sekunder pr. adoption, hvis alle tre får nye hjem med det samme.

**Afprøv tempoet.** Tabellen er et regneeksempel. En killing kan adopteres straks. De 30 sekunders væksttid sætter ingen nedre grænse for indtjeningen. Mål mønter, nye fotos og gennemførte ønsker pr. 10 minutters aktivt spil med og uden kurv. Sammenlign én hunkat med flere, der skiftes til at få kuld. Prøv både almindelige adoptioner, målrettede gæsteønsker og hurtige kuld på tre. Sammenlign også spillere, der beholder mange katte, med dem, der hurtigt finder nye hjem. Hvis en fyldt café længe blokerer spillerens fremskridt, så afprøv lavere krav til de første rum.

Målet er, at spilleren hurtigt kan vælge børsten, at der stadig er attraktive køb efter 60 fotos, og at der er et synligt mål ved 100 fotos. Hvis penge hober sig op, justér de sene projektpriser før de tidlige. Hvis der kun mangler mønter i lange perioder, sænk de dyreste priser eller forbedr betalingen for tredje ønske. Bevar gratis pleje og fri adgang til selve avlen.

## 8. Boldleg, zoomies og hvile

**En lille scene.** I “Reading Nook” har en voksen kat krøllet sig sammen i den grønne lænestol. En killing følger garnbolden fra toppen af bogreolen, sætter af med bagbenene og lander på gulvet. Den slår til bolden og løber efter den. Den sovende kat bliver liggende. En vågen kat i nærheden spidser ører.

**Bolden.** Før køb er der ingen bold i caféen. Efter køb ligger én blød garnbold på gulvet med en lille skygge. Den følger med til det synlige rum og ligger stille ved ankomst. Kun synlige katte reagerer. Et klik eller et tryk på bolden sender den en kort tur. En ledig kat kan følge efter. Vælg en vågen killing først. Uden en ledig kat ruller bolden alene. Et nyt tryk under rulningen starter ingen ekstra bold eller kø. “Put away” og “Bring out” findes i butikken.

**Bevægelse.** Bolden skal først få fart ved kontakt med poten. Lad den rotere i rulleretningen, bremse gradvist og højst studse én gang med lavere fart. Hold ruten på det frie gulv og uden for faste møbler. Lad katten skifte mellem afsæt, løb, opbremsning og retur til sin plads. Den skal kunne vælges, hvor den befinder sig. Dens faste plads og kattens ID bevares.

**Rytme for hele rummet.** Styr adfærden i det synlige rum samlet, så ti katte ikke sætter ti uafhængige animationer i gang. Disse værdier er forslag til spiltest. Afgør chancer pr. begivenhed, aldrig pr. billedramme.

| Situation | Forslag til hyppighed | Synlig handling |
| --- | --- | --- |
| Nyt kuld med mindst én beholdt killing | 75 % chance én gang pr. kuld efter 3–7 synlige sekunder i caféen | Én killing får zoomies i 2–3 sekunder. Er bolden fremme, indgår den i 80 % af spurterne. Uden bold tager killingen en kort løbetur. |
| Voksen leger selv | Hvert 75.–120. sekund med bolden fremme, 25 % chance for hele rummet | Én vågen voksen giver et roligt poteslag og følger bolden et par skridt. |
| Voksen bliver forskrækket | 20 % chance for højst én vågen voksen tæt på en forbipasserende killing | Et lille hop, rejste ører og store øjne i under ét sekund. Samme kat har mindst 60 sekunders pause. |
| Rolig aktivitet | Hvert 15.–30. sekund vælges højst én ledig kat, og halvdelen af gangene sker ingenting | Vælg én handling, fx at sætte sig på et ledigt møbel, strække sig, vaske ansigtet, se efter en måge eller ælte en pude. |
| Søvn | Hvert 25.–45. sekund kan én ledig voksen falde i søvn i 30–80 sekunder. Højst halvdelen af kattene sover samtidig. | En rigtig sammenrullet sovestilling med langsom vejrtrækning. |

**Ro har forrang.** Når en ny killing kommer frem på gulvet, regnes tiden fra lukning af fødselskortene. Tjek, at spilleren stadig har killingen. Hold mindst 20 sekunder mellem spontane spurter og boldlege på tværs af alle rum. Et skift af rum udløser ikke et nyt forsøg. Lad højst én kat løbe og én i nærheden reagere. Stop større baggrundsbevægelser under leg. Vælg kun en killing, som stadig er killing, er i det synlige rum og kan afslutte spurten, før den bliver voksen efter 30 sekunder. Udløbne muligheder bortfalder. Gå glip af en spurt frem for at afspille flere oven i hinanden.

**Sovestilling.** Tegn en særskilt SVG-positur med lav, buet ryg, foldede ben, hoved på forpoterne, lukkede øjne og halen rundt om kroppen. Bevar pelslængde, pletter, striber, hvidtegning og udstyr. Vis et roligt åndedrag i brystkassen og en sjælden ørebevægelse. Udskift den nuværende lodrette sammenpresning og den faste 26-sekunders gangcyklus. En vågen kat kan sidde stille med små blink og lejlighedsvis halespidsbevægelse.

**Spilleren kan altid handle.** Mad, kæl og valg af kat har prioritet. En sovende kat vågner roligt, og spillet behandler input straks. Leg giver hverken mønter, pleje, ændret trivsel eller bedre gener. Ved rumskift, adoption, dialog, skjult fane, fjernet bold eller ny café afsluttes relevante bevægelser sikkert. Afspil aldrig opsparede begivenheder ved tilbagekomst. Alder følger stadig virkelig tid.

**Reduced Motion.** Lad kattene sidde og sove på møblerne uden hop eller glidende overgange. Vis en hvilende bold og en kort stillestående pote- eller ørepositur ved interaktion. Ingen automatiske løbeture, hop, pulserende bevægelser eller kamerarystelser. Alle funktioner skal stadig virke uden lyd.

## 9. Hele spillet på engelsk

**Ét sprog.** Brug naturligt amerikansk engelsk overalt fra første åbning. Sæt begge HTML-filer til `lang="en"`. Brug `en-US` til datoer, tal og procenter, fx “6.25%” og “1,200 coins”. Håndtér ental og flertal, fx “1 kitten” og “2 kittens”. Saml genbrugte beskeder ét sted. Spillet skal ikke have en sprogvælger.

| Område | Engelsk indhold og eksempler |
| --- | --- |
| Titel og navigation | Kitties · Harbor Café, My Cats, Breeding, Guests, Shop, Album, Achievements, Settings |
| Kort og handlinger | Male, Female, Adult, Kitten, Feed, Pet, Petted, Keep Kitten, Find a Home, Adopt, Choose Pair |
| Genetik og hjælp | Coat Color, Dilution, Pattern, Coat Length, White Markings, Orange, Breeding Goal, Show Carriers |
| Indstillinger og lager | Breeding Hints, Reduced Motion, Export Save, Import Save, New Game, Cancel |
| Verden | BAKERY på SVG-skiltet, Fed ved madskålen, engelske vaner, ønsker, postkort og butiksbeskrivelser |
| Alt øvrigt | Engelske præstationer, knaptilstande, fejl, tip, sejrsbillede, bekræftelser, tilgængelige navne, CSS-tekst og testsiden |

Gennemgå også `title`, `aria-label`, `content`, `toLocaleString` og dynamisk genererede tekster. Skriv hele sætninger, som fungerer med alle kattens navne og begge køn. Brug fx “I bought Clover a bed. The box won.” ved en kat, der elsker papkasser.

**Engelsk navnegenerator.** Erstat listen med syv navne og tal. Behold navnene Miso, Cinnamon, Truffle, Mist og Saffron på første eksemplar af hver linje. Giv senere køb et selvstændigt kaldenavn, fx “Pippin · Saffron”. Lad hankatte og hunkatte dele navnepulje.

- Brug korte engelske kælenavne fra håndvalgte kombinationer som Pip + pin, Wil + low, Pop + py, Clo + ver og Bon + nie. Giv hver begyndelse en kort liste af passende endelser, så generatoren undgår tilfældige bogstavkæder.
- Kombinér også korte engelske ord fra naturen, havnen og køkkenet, fx Snow + drop, Moon + beam, Blue + bell og Honey + bee. Skriv navnene samlet med ét stort begyndelsesbogstav. Brug fx 60 førsteled og 30 sidsteled som råmateriale. Lad de korte navne dominere i starten.
- Afvis samme led gentaget, tre ens bogstaver i træk, uheldige ord og navne over 12 bogstaver. Gennemgå resultaterne og kræv mindst 1.000 unikke godkendte navne efter filtrering. Navnene skal kunne siges højt uden at stave sig igennem dem.
- Bland puljerne med et fast frø uafhængigt af arven. Gem tildelte navne og næste position. Spring reserverede eller brugte navne over, også inden for samme kuld. Ved udtømning genbruges først det ældste navn, som ingen aktiv kat har. Der må aldrig tilføjes løbenumre. Gæstenavne har en selvstændig engelsk pulje.

## 10. Breeding Hints i Settings

Tilføj “Breeding Hints” ved siden af “Reduced Motion”. Den er som udgangspunkt slået til. Gem ændringen straks uden genstart. Bevar spillerens avlsmål, valgte par og manuelt gemte par.

| Indhold | Til | Fra |
| --- | --- | --- |
| Køn, alder, udseende, egne genpar og trivsel | Vis | Vis |
| Manuelle genfiltre i My Cats | Vis | Vis |
| Valgt albummål, manglende fotos og opnået mål | Vis | Vis |
| Resttid efter et kuld samt fejl om alder, køn, pleje, samme kat og pladsmangel | Vis | Vis |
| Bedste par, vælg parret, forslag til bærere og genetiske blokeringer | Vis | Skjul |
| Prognoser, procenter, mulige killinger og tips om dubletter | Vis | Skjul |
| Avlsråd på forsiden og anbefalinger om køb af bestemte katte | Vis | Skjul |
| Frivillig hjælp til genetik | Regler og eksempler | Kun generelle regler |

Når kontakten er slået fra, springes de unødvendige beregninger over. Fjern også skjulte genveje til valg af bedste par. Gem ingen gamle tip i en åben dialog. Advarsler, der forhindrer tab af det sidste gyldige par, skal altid vises. Vis fortsat Pair Journal med spillerens egne par uden rangering eller procenttal, når hjælpen er slået fra.

## 11. Én café med plads til 100 katte

**Vis ét rum ad gangen.** Behold gulvet, havneudsigten og kattestørrelsen. Hver af de ti caféstuer har sit eget engelske navn, to brugbare møbler og en lille detalje, som gør rummet genkendeligt. Navn og indretning ligger fast fra første besøg. Alle møbler følger med rummet, også de to i startrummet.

**Sådan finder man rundt.** Når rum 2 åbner, vises en smal række over scenen med en venstrepil, en rumvælger og en højrepil. Vis eksempelvis “4 · Boathouse · 8/10” lokalt og “83/100 cats” øverst i spillet. Vælgeren viser alle åbne rum med navn og belægning. Gå direkte til et rum eller blad ét til siden med pile, tastatur eller et vandret strøg på frit gulv. Et strøg må ikke samtidig aktivere bold, kat eller lodret rulning.

Skift indholdet i den samme scene med en kort indglidning på højst 180 ms. Skift straks ved “Reduced Motion”. Undlad at oprette ti skjulte scener. Kattene går frit mellem relevante punkter i deres eget rum og vender tilbage til deres plads. De skifter kun rum, når spilleren flytter dem. Det holder katten let at genfinde og sparer beregning af ruter mellem rum.

**Find en kat fra hele caféen.** “My Cats” viser katte på tværs af rum. Tilføj søgning på navn og filtre for rum, alder, køn og genpar. Vis rumnummer ved navnet. Vælg fx “Willow · Captain’s Cabin” for at åbne rum 8 og markere Willow. Vis højst 12 portrætter pr. side i kattelister og gæstevalg. Filtrér hele bestanden før opdeling. I avl kan man bruge en tekstliste med navn og rum og kun tegne de to valgte forældre.

**Flyt en kat.** “Move to Room” på kattekortet tilbyder de øvrige rum med mindst én ledig plads. Flyt gratis til første frie plads, og følg katten. Genbrug samme rumvælger. Ingen flytning ændrer kattens ID, trivsel, gener, udstyr eller valgte partner. Ved skift til et tomt rum vises “This room is ready for cats” og “My Cats” i stedet for et tomt kattekort.

### Genfiltre i My Cats

**Find katte med bestemte anlæg.** Fold “Gene Filters” ud over listen. Vis én række pr. gen med tre knapper, som spilleren kan slå til og fra. Vis valgene med både flueben og farve, og brug `aria-pressed` på knapperne.

| Gen | Mulige valg |
| --- | --- |
| Coat Color | BB, Bb, bb |
| Dilution | DD, Dd, dd |
| Pattern | AA, Aa, aa |
| Coat Length | LL, Ll, ll |
| White Markings | SS, Ss, ss |
| Orange | OO, Oo, oo |

**Flere valg i samme række.** Ét af valgene skal passe. Vælg `Ll` for at finde korthårede katte, der bærer genet for lang pels. Vælg også `ll` for at finde alle, der kan give `l` videre. En tom række tillader alle tre genpar.

**Valg på tværs af rækker.** Katten skal opfylde alle aktive rækker samt navn, rum, alder og køn. Sammenlign hvert genpar i `c.g` direkte med valgene i rækkefølgen B, D, A, L, S, O. Skeln mellem store og små bogstaver. Så finder `OO` sammen med `bb` de røde og cremefarvede katte, hvis grundfarve er chokolade.

**Resultater.** Vis aktive valg og fx “3 of 100 cats”, også når panelet er lukket. Fremhæv de valgte genpar på kattekortene. Ved nul fund vises “No cats match these filters.” Brug “Clear genes” til kun at rydde genpar og “Clear all” til at rydde alle filtre og navnesøgningen.

**Bevar søgningen.** Gå til side 1 ved filterændringer. Når spilleren besøger en kat og vender tilbage, skal listen huske filtre og side. Opdatér fund ved ændringer i bestanden, og gå om nødvendigt til sidste gyldige side. Gem kun valgene i den aktuelle session, og ryd dem ved nyt spil eller import.

**Uafhængigt af avlshints.** Lad altid spilleren vælge genpar manuelt. Udfyld aldrig filtrene ud fra avlsmålet. Filtrene påvirker kun “My Cats” og ændrer hverken valgte forældre eller gæsternes udvalg.

### Ti rum med fem møbeltyper

Tegn en lænestol, en lav reol, en lille sofa, en trækiste og en rund puf. Brug alle ti kombinationer af to forskellige møbler. Placeringen i tabellen er set fra spilleren. Giv hvert rum en lille detalje med eksisterende former, fx en bogryg, et stykke reb eller et stjernemotiv. Hold begge siddeflader fri.

| Rum | Til venstre | Til højre | Kendetegn |
| --- | --- | --- | --- |
| 1 · Harbor Café | Karamelfarvet lænestol | Rund puf i blå uld | Et kaffekopmotiv på skiltet |
| 2 · Reading Nook | Lav bogreol i eg | Skovgrøn lænestol | Bøger med farvede rygge og et bogmærke |
| 3 · Sunroom | Gul puf | Lys sofa med stribede puder | En sol på den ene pude |
| 4 · Boathouse | Blå trækiste | Lav reol i drivtømmer | Oprullet reb i reolen |
| 5 · Yarn Loft | Lavendelfarvet puf | Flettet kiste | Broderede garnnøgler på låget |
| 6 · Tea Room | Rosa sofa | Cremefarvet lænestol | Et lille blomstermønster på ryglænet |
| 7 · Map Room | Lav kortreol | Cognacfarvet læderpuf | Sammenrullede søkort og en kompasrose |
| 8 · Captain’s Cabin | Marineblå lænestol | Skibskiste med messingbeslag | Et anker på kistens front |
| 9 · Garden Lounge | Salviegrøn sofa | Lav plantereol | En ranke ned langs reolens side |
| 10 · Starlight Lounge | Mørk trækiste med måner | Midnatsblå fløjlssofa | Gyldne stjerner på ryglænet |

**Sådan bruger kattene møblerne.** En vågen kat kan under en rolig pause gå hen til et ledigt møbel, sætte af, lande med forpoterne først og sætte sig. På en reol eller kiste kan den kigge ud ad vinduet med halen hængende ned over kanten. På lænestol, puf og sofa kan den ælte stoffet, før den krøller sig sammen. Brug de eksisterende vaner og sovestillinger. Ved leg går katten ned på gulvet, før den jagter bolden.

**Rolig rytme.** Ved første åbning må én kat allerede sidde på et møbel, hvis rummet er beboet. Lad en kat blive siddende i 20–60 sekunder, eventuelt længere under søvn. Lad møbelbesøg erstatte en af de rolige aktiviteter i afsnit 8. Brug ingen ekstra timer pr. møbel. Spillerens klik, fodring og kæl virker straks, også midt i et hop.

**Placering.** Definér én oversigt over rummene i `cats.js`. For hvert rum angives navn, møbeltype på hver side, farver og en lille detalje. Hver møbeltype angiver ét punkt på sædet og sin bredde. Genbrug disse oplysninger i butik, baggrund og katteplacering. Lad `currentRoom` og synlige køb indgå i `viewKey` i `ui.js`, så møblerne skifter korrekt, selv om albumtallet er det samme.

**Én kat pr. møbel.** Brug to faste områder langs bagvæggen med fri plads til en voksen kat ovenover. Tilpas især de bagerste gulvpositioner og kurvens placering én gang i den fælles scene, så møblerne er brugbare i et fuldt rum. Hold midten fri til “Window Bench” og gulvet foran til bolden. Reservér sædet til kattens ID, før den hopper. Hvis det er optaget, eller katten vil dække en anden kat, vælg det andet møbel eller lad katten blive, hvor den er. Katten beholder sin faste `seat`. Flyt dens eksisterende figur og klikflade sammen. Frigiv sædet ved nedstigning, flytning, adoption eller rumskift.

**Tegn kontakt med sædet.** Placér poterne eller den sovende kats underside på siddefladen med en lille skygge. Beregn positionen fra kattens faktiske størrelse, så også en killing sidder rigtigt og bliver på sædet, når den vokser. Tegn møbelryggen bag katten. En eventuel forkant må kun dække det nederste af poterne og må aldrig opfange klik.

**Samspil med køb.** “Window Bench” giver fortsat fire nye pladser i første rum og må bruges som udsigtspost ved midtervinduet. “Cozy Corner” giver fortsat en særskilt polstret soveplads med valgfrit tæppe. Almindelig møbelsøvn er tilgængelig fra starten. Hold den store kurv, madbakken, postkortene og den valgfri pynt fri af siddefladerne. Ingen møbler, puder eller hvilesteder giver ekstra kapacitet ud over de købte rum og bænken.

### Pladser, kuld og fælles spilregler

**Ét nummer pr. kat.** Gem et stabilt heltal `seat` på hver kat. Plads 0–9 hører til rum 1, 10–19 til rum 2 og 90–99 til rum 10. Brug resten ved division med 10 til den lokale position. En adoption frigiver kun den pågældende plads. Hold `s.cats` som én fælles liste. Lad `capacity(s)` returnere 6 før bænken og derefter 10 gange antal åbnede rum, højst 100.

**Placér nye katte.** Brug først det viste rum, hvis hele kuldet kan være der. Ellers vælg det første rum, der kan rumme hele kuldet. Kun hvis det er nødvendigt, fordeles kuldet over flere rum med ledige pladser, begyndende i det viste rum. Brug samme regel for køb af én kat. Vis rumnummer på fødselskortet. Efter sidste kort åbnes rummet med den første beholdte killing. Bliv i det aktuelle rum, hvis hele kuldet er adopteret.

**Ét fælles loft.** Beregn kuldets størrelse som det mindste af spillerens valg og alle caféens ledige pladser. Ved 98/100 og ønske om tre killinger fødes to. Ved 100/100 blokeres køb af katte og fødsler uden tab af mønter eller pleje. Når hele den købte kapacitet er i brug, vises “Café full · Find a home” og en genvej til næste udvidelse, hvis en sådan findes. Spillerens fotos bliver i albummet, også når en kat bliver adopteret. Derfor kan man få alle 120 fotos med højst 100 levende katte.

**Spillet gælder alle rum.** En hankat i rum 1 og en hunkat i rum 10 kan få killinger sammen uden flytning. Avlsmål, gæstematch, beskyttelsen af det sidste voksne par, Pair Journal og Café Care Kit omfatter hele caféen. Ændr heller ikke valgte forældre ved rumskift. Vis kun en samlet besked ved pleje af hele caféen.

**Begræns arbejdet til det synlige.** Lad `renderScene()` kun oprette katte for det åbne rum. Fjern udflyttede og skjulte figurer, stop deres animationer, og behold deres data. Skift ikke rum under en almindelig opdatering. Brug fortsat `adultAt` på tværs af alle rum og opdatér relevante lister, når en killing bliver voksen. Skjulte katte skal hverken animeres eller have hver sin timer. Brug den fælles tidskontrol i `tick()` til både `adultAt` og `restUntil`. Opdatér synlige nedtællinger og knapper uden at afbryde et igangværende kæl. Tjek også fristerne, når fanen igen bliver synlig.

### Ens størrelse på alle pladser

**Årsag.** I `ui.js` ved `slots` og `renderScene()` er de to første bredder 24 %, mens resten er 16–18 %. En killing på første plads kan derfor være 16,8 % bred og overgå en voksen på 16 %. Fejlen følger pladsen og kan også ramme nyindkøbte katte.

**Rettelse.** Lad pladserne indeholde x og y. Brug samme visuelle bredde på 17 % af scenen for alle voksne og 70 % af den bredde for alle killinger. Ved 30 sekunders alder skal katten vokse på sin nuværende plads. Hold det synlige SVG-portræt adskilt fra knappens trykflade på mindst 44 × 44 px. Kontrollér både den globale knapregel og mobilreglen for `.pet` i `style.css`.

Bevar fri adgang til alle ti pladser i hvert rum, også med lange navne, tilbehør og fuld café. Lad retningsskift ske i ét trin, så spejlvendingen i gangcyklussen ikke kortvarigt gør katten flad. Mål faste størrelser med reduceret bevægelse. Kontrollér derefter gang og retningsskift med bevægelse slået til.

## 12. Nyt spil, lagring og sejr

**Ren start i version 2.** Brug kun `kitties.v2`. Mangler den, opret en ny café med standardværdierne fra afsnit 1 og gem den. Ignorér `kitties.v1` helt, også hvis der ligger et vundet eller beskadiget spil. Undlad at slette eller ændre det. Der skal ingen konvertering til. Næste gang hentes spillerens version 2-café.

**Egne data.** Gem `version: 2`, katte med køn, seks genpar, forældrehistorik, voksentidspunkter, hvilefrister (`restUntil`), pleje, udstyr, mønter, unikke fotos, avlsmål, indstillinger, navnefrø og navneforbrug, gæster, postkort, tællere, præstationer og `wonAt`. Gem købte ting og projekter ét sted. Udled adgang til børste og bold af køb. Gem også om bolden er fremme, dens valgte farve, valgte postkort, gemte par og aktiv havnestemning. Gem også antal åbnede rum (`roomCount`, fra 1), det viste rum (`currentRoom`, fra 1) og hver kats pladsnummer (`seat`, fra 0). Brug entydige ID'er til valg og henvisninger. Et pladsnummer er kun kattens placering.

Hold midlertidige møbelvalg, pladsreservationer på møbler, bevægelser, animationstimere, boldens fart og ufærdigt kæl uden for gemmefilen. Efter indlæsning starter rummet roligt med bolden i hvile. En killing bliver stadig voksen efter 30 sekunders virkelig tid, også i en lukket fane.

Hunkattens hvile følger også virkelig tid. Gem `restUntil` som et absolut tidspunkt i millisekunder, med 0 som startværdi. Genåbning og import bruger den oprindelige frist. Er den udløbet, er der ingen ventetid.

**Validering.** Tillad kun version 2 ved import. En anden version giver “This save is from a different version of Kitties. Your current café is unchanged.” Kontrollér blandt andet køn, afstamning, genpar, foto-ID'er, aktive gæster, indkøb, beløb, gyldige henvisninger og mindst én voksen af hvert køn. Kræv et sikkert, ikke-negativt heltal for `restUntil`. En aktiv frist må kun gælde en voksen hunkat og højst ligge 15 sekunder fremme. Stop en ugyldig import inden erstatning. Bevar advarsler ved blokeret lager og muligheden for at hente beskadigede data. Gem og eksportér kun det aktuelle spil. Kræv mellem 1 og 10 åbnede rum, et lovligt aktivt rum og en unik heltalsplads pr. kat inden for den købte kapacitet. Afvis mere end ét rum uden Window Bench. Afvis import med dubletpladser eller kat nummer 101 uden at ændre det aktive spil.

**Præstationer.** Genbrug de første 12 mål i engelsk udgave med tilpassede krav. Nr. 03 omfatter fem basisudseender, nr. 06 alle seks blandede genpar, og nr. 07 kræver farveindeks 3, Lilac. Nr. 10 kræver tre forskellige afsluttede gæsteforløb. Nr. 11 gælder køb af Grooming Brush, Pair Care Tray, Window Bench og Large Basket. Bolden, ekstra rum og havneprojekterne er valgfrie.

**Slutmål.** Nr. 13–16 udløses ved 12, 30, 60 og 90 fotos. Brug de samme fire grænser til lyset i bageriet, på kajen, i bådene og i fyrtårnet. Nr. 17 “Every Color in the Harbor” og den eneste sejr gives ved 120/120. Vis “You completed the album!” med “View Album” og “Keep Playing”. Tildel kun én gang. Der er intet særskilt mål ved 48 og ingen krav om at købe hele butikken.

## 13. Byggerækkefølge

1. **Start med den nye model.** Kør de eksisterende 14 prøver som reference. Indfør den isolerede lagernøgle, engelske betegnelser, køn og 120 felter i `genetics.js`, `game.js` og testdata. Kontrollér arv, par og genåbning først.
2. **Forbind økonomien.** Implementér stabile pladser, kapacitet, rumkøb, gæsteskift, navne, købskrav, pleje, præstationer, fotogrænser og validering i `game.js`. Del altid én pris og én købskontrol mellem visning og spilregler.
3. **Gør caféen spilbar.** Indfør rumskift og søgning. Filtrér hele bestanden i `catList()` før sideinddeling, og brug `geneRow()` til at fremhæve valgte genpar. Ret størrelsen i `ui.js` og `style.css`. Opdatér `index.html`, alle dialoger, indstillinger, prognoser, arkiv, butik, projekter, album og sejr. Giv seks genpar og ti farvefaner plads på små skærme. Gennemgå alle engelske tekster.
4. **Tegn og animér.** Byg farvelag, separate kattepositurer og fem møbler i `cats.js`. Genbrug møblerne i de ti kombinationer fra afsnit 11. Animér kun det viste rum. Hold styringen af scener adskilt fra spilreglerne, fx i `scene.js`. Brug billedrammer til bevægelse og et særskilt ur til alder. Sørg for, at gentegning og den nuværende halve sekunds opdatering ikke genstarter adfærd eller afbryder kæl.
5. **Afprøv og aflever.** Udvid `tests.js` og `tests.html`. Brug isolerede testdata, styrbart ur og uafhængige kilder til tilfældighed for genetik, køn, navne og animationer. Vis det faktiske antal tests og alle 120 billeder. Aflever de ændrede spilfiler og faktiske testresultater. Hvis spillet pakkes, opret en ny version 2-zipfil.

## 14. Acceptprøver

Bevar dækningen fra de 14 nuværende prøver, hvor reglerne stadig gælder. Opdatér forventede værdier, oplevelsen ved første start og testenes sprog. Brug følgende som tjekliste til automatisk og manuel afprøvning.

| Kontrol | Forventet resultat |
| --- | --- |
| 1. Køb | Alle fem linjer købt som begge køn giver højst fem fotos. Kun Saffron har OO. Gentagne køb får forskellige navne. |
| 2. Gammel arv | Tilføj oo til hver af de 243 gamle genotyper. Alle beholder præcis deres gamle foto-ID. Miso og Cinnamon har uændrede chancer. |
| 3. Nye farver | Test alle seks uordnede kombinationer af oo, Oo og OO. BB og bb smelter sammen i røde og cremefarvede fotos. B dukker korrekt op igen i afkom. |
| 4. Hele albummet | Saffron × Mist giver fuld bærer i 1.024 af 4.096 tilfælde. To fulde bærere giver 729 genotyper, 120 forskellige ID'er og 4.096 veje. Hvert felt med positiv chance opfylder alle relevante genkrav og omvendt. |
| 5. Køn | Samme køn, samme ID og umodne katte afvises uden ændringer. Byt køn på et gyldigt par med samme gener. Hele fordelingen er uændret. Hints vælger kun mulige par. |
| 6. Sidste par | Prøv at aflevere sidste voksne af hvert køn på alle adoptionsveje. Afvis begge. Efter en relevant killing bliver voksen, kan adoptionen gå igennem. Kontrollér også fuld café og nul mønter. |
| 7. Gæsteskift | Fuldfør Almas tredje ønske før de andre. Rosa står straks på 0/3. Ben og Liv er uændrede. Alle gamle kort kan læses. En gammel bekræftelse afvises. |
| 8. Langt spil | Gennemfør mindst 30 gæsteskift fordelt ujævnt. Alle ønsker kan matches af mindst ét felt. Efter eksport og import er personer, ønsker, fremskridt og kort identiske. |
| 9. Fødselskort | Flere match giver korrekt højeste pris og gæst. Intet match giver 8 uden gæstenavn. To hurtige bekræftelser giver kun én betaling. Genberegn før næste killing i samme kuld. |
| 10. Kæl | Ved et nyt ubrudt hold på 1,79 sekund er hjertet endnu ikke fuldt. Ved 1,8 sekund tælles én gang. Test afbrydelse, tastatur, touch og tre tryk. Hverken andet eller tiende kuld giver en gratis børste. |
| 11. Køb | 30 + 14 giver præcis råd til børsten. Efter køb står der 0, og ét tryk fylder hjertet. Test 43 mønter, dobbeltklik, to almindelige adoptioner og to tidlige basiskøb. Genåbning bevarer køb. |
| 12. Navne | Dan 1.000 nye kattenavne i en frisk test. Alle er forskellige, bruger engelske navneled og har ingen cifre. Kontrollér en næsten tom navnepulje og 30 navne læst højt. |
| 13. Hints | Skift både med og uden aktivt mål, genindlæs og importér. Intet råd slipper igennem i slukket tilstand. Gener, faktiske udfald og mål forbliver ens. |
| 14. Størrelser | Vis samme voksne kat på alle ti lokale pladser i rum 1 og 10 ved 390 og 1440 px. Højst 1 px forskel i synlig SVG-bredde. Killinger har 70 % af voksenbredden inden for 1 px. Prøv flytning, genkøb og opvækst på pladserne 1 og 2. |
| 15. Portrætter | Se alle 120 portrætter i både stort og lille format. Tjek især creme mod hvidt, striber på blandet pels, sokker mod blis og pletter under tilbehør. Forskellige SVG-tekster alene er utilstrækkeligt. |
| 16. Ny start | Med kun et gammelt gemt spil, både gyldigt og beskadiget, starter version 2 på 2/120 og 30 mønter. Den gamle nøgle er urørt. Anden åbning fortsætter version 2. Test eksport, gyldig og ugyldig import, beskadiget JSON samt blokeret lager. |
| 17. Slutmål | Ved 48 fotos er spillet fortsat i gang. Ved 119/120 giver en dublet ingen sejr. Sidste felt ved køb eller fødsel giver én sejr og præstation 17, også uden købte projekter. |
| 18. Projekter | Test ét foto for lidt og én mønt for lidt for hver betingelse. Bekræft virkningen af alle seks køb. Gem og genåbn. Tjek gemte par efter adoption, kort på væggen, plejetællere og valg af havnestemning. |
| 19. Bold | Ingen bold før køb. Efter køb findes præcis én. Test rulning, poteslag, opbremsning, gentagne klik, fjernelse under leg samt genåbning. Kontrollér de tre farvebelønninger før og efter køb. |
| 20. Zoomies | Fremtving både leg, fravalg og en forskrækket voksen med et testur. Test tre søskende i et fuldt rum i en café med 100 katte. Kun én løber, højst én reagerer, og der startes ingen ny spontan spurt i pausen. Ingen forsinket spurt efter opvækst. |
| 21. Søvn og ro | Kontrollér den sammenrullede kats silhuet, farver, hale, udstyr og rolig opvågning. Test kæl under søvn og anden kats opvækst. Se en fuld café i to minutter med og uden bold. Der skal være rolige perioder uden større bevægelse. |
| 22. Afbrydelser | Test rumskift, adoption under aktivitet, skjult fane, dialog, reduceret bevægelse og ny café. Der må hverken være efterladte katte, løbende timere eller ændringer i gener og økonomi fra animationer. |
| 23. Engelsk | Gennemgå alle skærme, ønsker, postkort, hjælp, skilte, fejl, datoer, procenter, tilgængelige navne og testsiden. Der må ikke være rester af dansk tekst, heller ikke ved fejl og tomme lister. |
| 24. Lokal drift og tempo | Åbn spillet offline, også på en smal skærm. Kør de tre forløb fra afsnit 7. Notér observerede købstidspunkter og perioder med stilstand. Test tastatur, lydløs drift og konsolfejl. |
| 25. Udvidelser | Gå fra 6 til 10 og videre til 100. Kontrollér pris, fotokrav, saldo og belægning ved alle ni rumkøb. Dobbeltklik, manglende bænk og køb af rum 11 afvises. |
| 26. Plads til kuld | Et fuldt rum blokerer ikke fødsel med ledig plads andetsteds. Prøv tre sammen, tre fordelt på flere rum samt 98, 99 og 100 optagne pladser. Ved helt fyldt café kan adoption frigive en plads. |
| 27. Find og flyt | Find en kat i rum 10 fra rum 1, flyt den og genåbn. Prøv tomt rum og adoption på plads 0. Ingen anden kat skifter plads. Afvis import med ugyldige rum, pladskollision eller 101 katte. |
| 28. Fælles handlinger | Avl på tværs af rum, gæst med match i skjult rum, samlet pleje og opvækst uden for billedet skal virke. Skift rum under leg. Der må kun findes én aktiv bold. |
| 29. Avl med 100 katte | Brug 50 voksne af hvert køn. Sammenlign målberegningen med den fulde fordeling på udvalgte par for alle 120 felter, også skjult B og blandet pels. Tjek bedste par og lighed. Ved slukkede hints må søgningen efter bedste par ikke køre. |
| 30. Visning og ro | Med 100 katte og efter gentagne rumskift findes højst ti kattefigurer i scenen. Tjek at antal timere ikke vokser, at højst én kat spurter, og at pile, rumvælger, tastatur og touch virker ved 390 og 1440 px. |
| 31. Indretning | Kontrollér, at ti rum giver ti forskellige møbelpar, også når venstre og højre ombyttes. Skift mellem rum med samme albumtal. Butikken, rumvælgeren og scenen skal vise den samme indretning, også efter genåbning. |
| 32. Siddepladser og søvn | Afprøv alle fem møbeltyper med en voksen, en killing og en sovende kat. Kontrollér opvækst, poter, skygge og klik. To katte må ikke få samme sæde. Flyt eller bortadoptér en kat midt i et hop, og tjek at sædet kan bruges igen. |
| 33. Fuldt møbleret café | Prøv alle rum med ti katte, alle køb, aktiv bold og begge bevægelsesindstillinger ved 390 og 1440 px. Alle katte kan vælges. Gulvet har plads til leg, de to møbler kan bruges, og kapaciteten forbliver 100. |
| 34. Genpar | Vælg Bb og bb sammen med dd, Female og Adult. Kun voksne hunkatte med Bb dd eller bb dd må vises. Prøv alle seks rækker. Ryd genvalgene, og tjek at køn og alder stadig gælder. |
| 35. Skjulte anlæg | Giv to røde katte samme udseende, men henholdsvis BB og bb. Vælg OO og bb. Kun den sidste vises. Gentag med Breeding Hints slået fra, og tjek at der ingen avlsråd er. |
| 36. Filtre i en fuld café | Placér 13 match blandt 100 katte på tværs af ti rum, herunder den sidste kat. Tjek 12 + 1 resultater og retur fra den sidste kats rum til side 2. Skift til et valg uden fund, ryd alt, og tjek at side 1 igen viser 12 af 100. |
| 37. Hviletid | Brug et styret ur. Giv fuld pleje igen efter fødslen. Ved 14.999 ms afvises et nyt kuld uden tab af pleje eller forlænget ventetid. Ved 15.000 ms virker knappen og et nyt forsøg lykkes. Gentag med kuld på én, to og tre killinger og begge forældrerækkefølger. |
| 38. Samme mor | Skift han, flyt moren, åbn et gemt par og bortadoptér killingerne. Fristen består. Den første han kan efter pleje få et kuld med en anden klar hun. En afvist fødsel ved fuld café starter ingen hvile. |
| 39. Nedtælling | Gem og eksportér straks efter fødslen. Genåbn eller importér efter 6 sekunder og tjek 9 sekunders resttid, også uden hints. Ved retur efter 15 sekunder er pausen slut. Pleje undervejs bevares, og der fødes ingen killinger automatisk. |

**Færdigkriterium.** Rapportér særskilt, hvilke automatiske og manuelle prøver der er udført, og hvilke der mangler. Sammenhold målt spiltempo med regneeksemplet, før priserne betragtes som endeligt balancerede.
