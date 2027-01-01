// Quizspørgsmål. Skriv ALTID det rigtige svar først i listen "a".
// Rækkefølgen af svarene blandes automatisk, når quizzen kører.
var QUESTIONS = [
  { k: 'Nytår', q: 'Hvad gør mange danskere præcis ved midnat nytårsaften?', a: ['Hopper ned fra sofaen', 'Børster tænder', 'Klipper hår', 'Vasker bilen'], f: 'Man hopper ind i det nye år. Husk at finde en god sofaplads.' },
  { k: 'Dyr', q: 'Hvor mange ben har en edderkop?', a: ['8', '6', '10', '12'], f: 'Insekter har 6 ben, så en edderkop er slet ikke et insekt.' },
  { k: 'Mad', q: 'Hvilken kage hører til kl. 12 nytårsnat?', a: ['Kransekage', 'Fastelavnsbolle', 'Brunsviger', 'Æblekage'], f: 'Kransekage er lavet af marcipan, sukker og æggehvide.' },
  { k: 'Rummet', q: 'Hvilken planet kalder man den røde planet?', a: ['Mars', 'Jupiter', 'Venus', 'Saturn'], f: 'Den røde farve er rust. Mars er fuld af jern.' },
  { k: 'Tv', q: 'Hvad hedder butleren i 90-års fødselsdagen?', a: ['James', 'Alfred', 'Winston', 'Mr. Pommeroy'], f: 'James snubler igen og igen over hovedet på tigerskindet.' },
  { k: 'Dyr', q: 'Hvad hedder hestens unge?', a: ['Føl', 'Kid', 'Lam', 'Kalv'], f: 'Et føl kan rejse sig op allerede få timer efter fødslen.' },
  { k: 'Danmark', q: 'Hvad er navnet LEGO sat sammen af?', a: ['Leg godt', 'Lette goder', 'Leif og Gorm', 'Lerklodser og goder'], f: 'Navnet er fra 1930’erne, da firmaet lavede legetøj af træ.' },
  { k: 'Sikkerhed', q: 'Hvad skal alle have på, når der bliver fyret raketter af?', a: ['Sikkerhedsbriller', 'Solhat', 'Svømmevinger', 'Rulleskøjter'], f: 'Også dem, der bare kigger på. Er brillerne fundet frem?' },
  { k: 'Farver', q: 'Hvilken farve får du, når du blander blå og gul maling?', a: ['Grøn', 'Lilla', 'Orange', 'Brun'], f: 'Rød og gul giver orange, og rød og blå giver lilla.' },
  { k: 'Nytår', q: 'I hvilket land blev fyrværkeri opfundet?', a: ['Kina', 'Italien', 'USA', 'Danmark'], f: 'Det begyndte med krudt for omkring tusind år siden.' },
  { k: 'Dyr', q: 'Hvor mange hjerter har en blæksprutte?', a: ['3', '1', '2', '8'], f: 'Den har også blåt blod.' },
  { k: 'Bøger', q: 'Hvem skrev Den grimme ælling?', a: ['H.C. Andersen', 'Astrid Lindgren', 'Ole Lund Kirkegaard', 'Halfdan Rasmussen'], f: 'Han skrev også Den lille havfrue og Kejserens nye klæder.' },
  { k: 'Sport', q: 'Hvor mange spillere har et fodboldhold på banen?', a: ['11', '9', '10', '12'], f: 'Præcis lige så mange, som vi er i aften.' },
  { k: 'Danmark', q: 'I hvilken by kan man gå i en regnbue på taget af et museum?', a: ['Aarhus', 'Odense', 'Aalborg', 'Esbjerg'], f: 'Regnbuen ligger på toppen af kunstmuseet ARoS.' },
  { k: 'Dyr', q: 'Hvilken farve har huden under isbjørnens pels?', a: ['Sort', 'Hvid', 'Lyserød', 'Grå'], f: 'Hårene er heller ikke hvide, men gennemsigtige.' },
  { k: 'Mad', q: 'Hvad er boblerne i både sodavand og champagne lavet af?', a: ['Kuldioxid (CO₂)', 'Ilt', 'Helium', 'Brint'], f: 'Det er den samme luftart, som du selv puster ud.' },
  { k: 'Danmark', q: 'Hvornår holder kongen normalt sin nytårstale?', a: ['Kl. 18', 'Kl. 16', 'Kl. 20', 'Kl. 22'], f: 'Dronning Margrethe holdt også sin tale kl. 18.' },
  { k: 'Tal', q: 'Hvor mange dage er der i et skudår?', a: ['366', '365', '364', '360'], f: 'Den ekstra dag ligger i februar. Næste gang er i 2028.' },
  { k: 'Nytår', q: 'Hvilket af de her lande går først ind i det nye år?', a: ['Kiribati', 'Japan', 'Australien', 'Danmark'], f: 'Når det er midnat på de første øer, er klokken kun 11 om formiddagen i Danmark.' },
  { k: 'Nytår', q: 'Hvilket år siger vi goddag til ved midnat?', a: ['2027', '2026', '2028', '2072'], f: 'Godt nytår, når vi når så langt!' }
];

// Børnequizzen: 10 sjove spørgsmål, primært til børnene.
var KIDS = [
  { k: 'Vinter', q: 'Hvad bruger man tit som næse på en snemand?', a: ['En gulerod', 'En porre', 'En banan', 'En sok'], f: 'En gulerod er perfekt. Bare pas på sultne kaniner!' },
  { k: 'Dyr', q: 'Hvad smager en sommerfugl med?', a: ['Fødderne', 'Vingerne', 'Øjnene', 'Numsen'], f: 'Den lander på maden og smager på den med fødderne. Prøv det ikke ved bordet!' },
  { k: 'Gaming', q: 'Hvilken lyd laver en creeper i Minecraft, lige før den eksploderer?', a: ['Ssssss', 'Muuuh', 'Miav', 'Kykeliky'], f: 'Hører du den lyd bag dig, så LØB!' },
  { k: 'Dyr', q: 'Hvilken farve har en flamingounge?', a: ['Grå', 'Lyserød', 'Grøn', 'Blå'], f: 'Den bliver først lyserød senere, og det er på grund af maden.' },
  { k: 'Hjernevrider', q: 'Hvor mange ben har to hunde og en høne tilsammen?', a: ['10', '8', '12', '6'], f: '4 + 4 + 2 = 10. Hønen har kun to.' },
  { k: 'Dyr', q: 'Hvad gemmer kamelen i sin pukkel?', a: ['Fedt', 'Vand', 'Sand', 'Slik'], f: 'Mange tror, det er vand. Puklen er faktisk kamelens madpakke.' },
  { k: 'Nytår', q: 'Hvad hedder pinden, der gnistrer som små stjerner, når man tænder den?', a: ['Stjernekaster', 'Tandstikker', 'Trommestik', 'Fiskestang'], f: 'Husk handsker og sikkerhedsbriller, når I tænder dem.' },
  { k: 'Dyr', q: 'Hvad holder havoddere tit hinanden i, mens de sover?', a: ['Poterne', 'Ørerne', 'Næsen', 'Skægget'], f: 'Så driver de ikke væk fra hinanden på vandet.' },
  { k: 'Dyr', q: 'Hvor længe kan en koala sove på et døgn?', a: ['Omkring 20 timer', 'Omkring 1 time', 'Omkring 5 timer', 'Omkring 10 timer'], f: 'Og I må endda blive oppe til midnat i aften!' },
  { k: 'Lort', q: 'Hvilket dyr laver firkantede lorte?', a: ['Vombatten', 'Elefanten', 'Pingvinen', 'Hamsteren'], f: 'Vombatten bor i Australien, og dens lorte ligner små terninger. Helt sandt!' }
];

// Den frække quiz: 20 sjove og lidt frække spørgsmål.
var CHEEKY = [
  { k: 'Prutter', q: 'Hvor mange gange prutter et menneske typisk på en dag?', a: ['Omkring 14', 'Højst 1', 'Omkring 100', 'Omkring 500'], f: 'Og alligevel er det altid en anden, der har gjort det.' },
  { k: 'Sprog', q: 'Hvad betyder det svenske ord "rolig"?', a: ['Sjov', 'Stille', 'Fuld', 'Nøgen'], f: 'Så en rolig fest i Sverige kan godt være ret vild.' },
  { k: 'Uden tøj', q: 'Hvad kalder man en, der helst slapper af helt uden tøj?', a: ['Naturist', 'Turist', 'Florist', 'Solist'], f: 'Det kræver mod og en god solcreme.' },
  { k: 'Tis', q: 'Hvad hedder den berømte statue af en tissende dreng i Bruxelles?', a: ['Manneken Pis', 'Pis de Paris', 'Tisserman', 'Lille Splash'], f: 'Han har over 1.000 kostumer, men tisser stadig offentligt.' },
  { k: 'Skotland', q: 'Hvad har en skotte ifølge traditionen på under sin kilt?', a: ['Ingenting', 'Badebukser', 'Lange underhylere', 'Strømpebukser'], f: 'Pas på i blæsevejr!' },
  { k: 'Køer', q: 'Hvordan slipper det meste af koens metangas ud?', a: ['Den bøvser', 'Den prutter', 'Den nyser', 'Den sveder'], f: 'Koen har fået skyld for at prutte. Den er bare dårligt opdraget ved bordet.' },
  { k: 'Musik', q: 'Hvilken dansk gruppe hittede med Barbie Girl?', a: ['Aqua', 'Toy-Box', 'Shu-bi-dua', 'Gasolin’'], f: 'Nu har alle den på hjernen. Undskyld.' },
  { k: 'Dyr', q: 'Hvad gør nogle hanpandaer, når de tisser op ad et træ?', a: ['Står på hænder', 'Lukker øjnene', 'Klapper', 'Synger'], f: 'Jo højere stråle, jo større ser pandaen ud. Prøv det ikke hjemme.' },
  { k: 'Kaffe', q: 'Hvad har bønnerne i den dyre kaffe kopi luwak været igennem?', a: ['Et dyrs tarme', 'En vulkan', 'En vaskemaskine', 'En kirkeklokke'], f: 'Desmerkatten spiser bærrene og skider bønnerne ud. Velbekomme!' },
  { k: 'Kys', q: 'Hvilken plante skal man kysse under til jul?', a: ['Mistelten', 'Rosenkål', 'Kristtorn', 'Julestjerne'], f: 'Misteltenen er en snylter. Lidt ligesom gæsten, der aldrig har øl med.' },
  { k: 'Kroppen', q: 'Hvor sidder kroppens største muskel?', a: ['I numsen', 'I låret', 'I ryggen', 'I munden'], f: 'I sidder lige nu alle sammen på jeres største muskel.' },
  { k: 'Film', q: 'Hvordan vil James Bond have sin martini?', a: ['Rystet, ikke rørt', 'Rørt, ikke rystet', 'Med sugerør', 'Uden alkohol'], f: 'Han skal jo køre bil bagefter. Dårlig idé, James!' },
  { k: 'Lort', q: 'Hvad gør flodhesten, når den skider?', a: ['Spreder det med halen', 'Graver et hul', 'Løber baglæns', 'Gemmer sig'], f: 'Halen virker som en propel. Stå aldrig bag en flodhest!' },
  { k: 'Champagne', q: 'Hvad gør man, når man sabrerer?', a: ['Åbner champagne med sabel', 'Danser på bordet', 'Drikker af en sko', 'Kysser værten'], f: 'Det ser sejt ud, lige til nogen skal feje glasskår op.' },
  { k: 'Dyr', q: 'Hvem bliver gravid hos søhestene?', a: ['Hannen', 'Hunnen', 'Bedstemor', 'Ingen, de køber dem'], f: 'Han kan føde flere hundrede unger på én gang. Respekt!' },
  { k: 'Parfume', q: 'Hvor kommer ambra fra, som er blevet brugt i dyr parfume?', a: ['Kaskelothvalens tarme', 'Kamelens sved', 'Rosens rødder', 'Bjørnens ører'], f: 'Så dufter tante lidt af hval, er det måske med vilje.' },
  { k: 'Musik', q: 'Hvem vandt Eurovision for Danmark i år 2000?', a: ['Olsen Brothers', 'Aqua', 'Emmelie de Forest', 'Hot Eyes'], f: 'Fly on the Wings of Love. Nu skal alle synge med!' },
  { k: 'Dyr', q: 'Hvad har en almindelig snegl tusindvis af?', a: ['Tænder', 'Øjne', 'Ben', 'Kærester'], f: 'De er bittesmå og sidder på tungen. Snegle kysser sikkert elendigt.' },
  { k: 'Nytår', q: 'Hvad gør du med en raket, der ikke gik af?', a: ['Holder dig langt væk', 'Tænder den igen', 'Kigger ned i den', 'Tager den med i seng'], f: 'Rør ikke en fuser, heller ikke i morgen. Den kan stadig gå af.' },
  { k: 'I morgen', q: 'Hvad er det eneste, der helt sikkert kurerer tømmermænd?', a: ['Tid', 'En øl mere', 'Rå æg', 'Kold pizza'], f: 'Kold pizza hjælper ikke, men den smager bedst. Godt nytår!' }
];

// Kun for voksne: frække spørgsmål. Vælg den først, når børnene ikke er med.
var ADULTS = [
  { k: 'Klassiker', q: 'Hvilket land kommer Kama Sutra fra?', a: ['Indien', 'Kina', 'Grækenland', 'Frankrig'], f: 'Den handler faktisk også om at være en god ægtefælle. Den del springer de fleste over.' },
  { k: 'Norsk', q: 'Hvad betyder det norske ord "pule"?', a: ['At have sex', 'At sove', 'At støvsuge', 'At svømme'], f: 'Bed aldrig om en ekstra pude på norsk uden at tale tydeligt.' },
  { k: 'Tid', q: 'Hvor længe varer et samleje typisk ifølge en kendt undersøgelse med stopur?', a: ['Omkring 5 minutter', 'Omkring 20 minutter', 'Omkring 45 minutter', 'Omkring 2 timer'], f: 'Ja, nogen lå faktisk med et stopur. Alle i stuen siger nu 45.' },
  { k: 'Dyr', q: 'Hvilket dyr har en penis formet som en proptrækker?', a: ['Anden', 'Hesten', 'Hunden', 'Elefanten'], f: 'Så ved du det, næste gang du fodrer ænder i parken.' },
  { k: 'Danmark', q: 'Hvilket land gjorde som det første billedporno lovligt?', a: ['Danmark', 'Holland', 'Sverige', 'USA'], f: 'Det skete i 1969. Andre lande landede på månen, og vi gjorde vores.' },
  { k: 'Historie', q: 'Hvad lavede man ofte kondomer af i 1700-tallet?', a: ['Dyretarme', 'Tapet', 'Uld', 'Birkebark'], f: 'De blev vasket og brugt igen. Skål for gummiet!' },
  { k: 'Medicin', q: 'Hvad blev Viagra oprindeligt udviklet til at behandle?', a: ['Hjerteproblemer', 'Hårtab', 'Hikke', 'Søvnløshed'], f: 'Forsøgspersonerne opdagede en ret opløftende bivirkning.' },
  { k: 'Champagne', q: 'Hvad er det flade champagneglas formet efter ifølge myten?', a: ['Marie Antoinettes bryst', 'Napoleons hat', 'Kleopatras navle', 'Solkongens numse'], f: 'Det er kun en myte, men nu kigger I alle på glassene.' },
  { k: 'Dyr', q: 'Hvad har en hunkænguru tre af?', a: ['Vaginaer', 'Haler', 'Bryster', 'Ægtemænd'], f: 'Og hun hopper alligevel bare videre.' },
  { k: 'Film', q: 'Hvad hedder hr. Grey til fornavn i Fifty Shades of Grey?', a: ['Christian', 'Edward', 'Brian', 'Kaj'], f: 'Fifty Shades of Kaj havde solgt knap så godt.' },
  { k: 'Mad', q: 'Hvilken mad er berømt for at sætte gang i lysten?', a: ['Østers', 'Leverpostej', 'Makrelsalat', 'Boller i karry'], f: 'Virkningen er tvivlsom, men det er leverpostejens også.' },
  { k: 'Knald', q: 'Hvad er en knaldperle?', a: ['Lille fyrværkeri', 'Et sexlegetøj', 'En drink', 'Et øgenavn til en ekskæreste'], f: 'Den siger bang, når man kaster den. Hvad tænkte du på?' },
  { k: 'Græsk', q: 'Ordet gymnastik kommer af et græsk ord. Hvad betyder det?', a: ['Nøgen', 'Stærk', 'Svedig', 'Smidig'], f: 'De gamle grækere trænede uden tøj. Prøv det i Fitness World.' },
  { k: 'Aber', q: 'Hvad er bonoboaber kendt for at gøre for at løse konflikter?', a: ['Have sex', 'Danse', 'Dele bananer', 'Holde møde'], f: 'Måske noget for Folketinget. Eller måske ikke.' },
  { k: 'Leg', q: 'Hvad bruger man et safeword til?', a: ['At sige stop', 'At låse telefonen op', 'At bestille drinks', 'At logge på wi-fi'], f: 'Vælg et ord, der dræber stemningen. For eksempel "selvangivelse".' },
  { k: 'Læger', q: 'Hvad er G-punktet opkaldt efter?', a: ['En tysk læge', 'En gammel gud', 'En guldmedalje', 'En guitarakkord'], f: 'Han hed Gräfenberg. Mange leder stadig.' },
  { k: 'Tøj', q: 'Hvad er bikinien opkaldt efter?', a: ['En atol i Stillehavet', 'En stripper', 'En italiensk is', 'En cocktail'], f: 'USA prøvesprængte atombomber på Bikini i 1946. Bikinien var også en bombe.' },
  { k: 'Fobi', q: 'Hvad er man bange for, hvis man lider af gymnofobi?', a: ['Nøgenhed', 'Motionscentre', 'Gymnasieelever', 'Kys'], f: 'De har det nok svært lige nu i denne quiz.' },
  { k: 'I morgen', q: 'Hvad er en walk of shame?', a: ['Hjemturen i gårsdagens tøj', 'Turen over dansegulvet', 'Turen efter flere øl', 'Turen til svigermor'], f: 'Husk skoene. Begge to.' },
  { k: 'Vigtigst', q: 'Hvad skal der altid være styr på, før man hopper i kanen sammen?', a: ['Samtykke', 'Stearinlys', 'Barry White', 'Rene lagner'], f: 'Et ja er det frækkeste, der findes. Godt nytår!' }
];

// Megasjov: 10 helt tossede spørgsmål, som alle er sande.
var MEGA = [
  { k: 'Konger', q: 'Hvilken dansk konge er Bluetooth opkaldt efter?', a: ['Harald Blåtand', 'Erik Ladekabel', 'Gorm den Trådløse', 'Christian den Opladte'], f: 'Det er rigtigt! Logoet er hans forbogstaver i runer.' },
  { k: 'Krig', q: 'Hvilket dyr tabte Australien en krig mod i 1932?', a: ['Emuer', 'Koalaer', 'Får', 'Guldfisk'], f: 'Soldater med maskingeværer mod store fugle. Fuglene vandt.' },
  { k: 'Sport', q: 'Hvad vinder man ved VM i konebæring i Finland?', a: ['Konens vægt i øl', 'En ny kone', 'En skilsmisse', 'Rygmassage'], f: 'Pludselig er det helt fint, at hun tog to gange kransekage.' },
  { k: 'Høns', q: 'Hvor længe levede hanen Mike uden hoved?', a: ['18 måneder', '18 sekunder', '18 minutter', '18 timer'], f: 'Han turnerede som stjerne i USA. Mange klarer sig ellers fint uden hoved nytårsnat.' },
  { k: 'Danmark', q: 'Hvilken af de her danske byer findes rigtigt?', a: ['Tarm', 'Prutlev', 'Bøvserup', 'Numseballe'], f: 'Tarm ligger i Vestjylland. Ja, man kan godt sidde fast i Tarm.' },
  { k: 'Skotland', q: 'Hvad er Skotlands nationaldyr?', a: ['Enhjørningen', 'Fåret', 'Søuhyret', 'En våd hund'], f: 'Et helt land blev enige om et dyr, der ikke findes. Whisky forklarer meget.' },
  { k: 'Politik', q: 'Hvem var i mange år æresborgmester i byen Talkeetna i Alaska?', a: ['En kat', 'En elg', 'En snemand', 'En los med slips'], f: 'Katten hed Stubbs og sov sig igennem hele sin tid på posten.' },
  { k: 'Flyvning', q: 'Hvad fløj Larry Walters næsten 5 kilometer op i luften med i 1982?', a: ['En havestol med balloner', 'En paraply', 'En kæmpe raket', 'To meget sure måger'], f: 'Han havde en luftbøsse med til at skyde ballonerne i stykker. Og så tabte han den.' },
  { k: 'Tyve', q: 'Hvilken mad bliver ofte kaldt verdens mest stjålne?', a: ['Ost', 'Rosenkål', 'Rugbrød', 'Torskerogn'], f: 'Ingen har nogensinde stjålet en rosenkål med vilje.' },
  { k: 'Militær', q: 'Hvad er generalmajor Nils Olav i den norske garde?', a: ['En pingvin', 'En robot', 'En sæl', 'Et rensdyr'], f: 'Han bor i en zoo i Edinburgh, er slået til ridder og lugter af fisk.' }
];

// Quizzerne, som værten kan vælge imellem på styringssiden.
// read = sekunder til at læse spørgsmålet, før svarene kommer frem.
var QUIZZES = [
  { id: 'alle', name: 'Nytårsquizzen', about: 'For alle aldre', read: CFG.readSeconds, list: QUESTIONS },
  { id: 'fraek', name: 'Den frække quiz', about: 'Sjov og lidt fræk', read: CFG.readSeconds, list: CHEEKY },
  { id: 'mega', name: 'Megasjov', about: 'Tosset, men sandt', read: CFG.readSeconds + 1, list: MEGA },
  { id: 'born', name: 'Børnequizzen', about: 'Sjov for børn', read: CFG.readSeconds + 3, list: KIDS },
  { id: 'voksen', name: 'Kun for voksne', about: 'Rigtig fræk', read: CFG.readSeconds, list: ADULTS }
];
