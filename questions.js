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

// Quizzerne, som værten kan vælge imellem på styringssiden.
// read = sekunder til at læse spørgsmålet, før svarene kommer frem.
var QUIZZES = [
  { id: 'alle', name: 'Nytårsquizzen', about: 'For alle aldre', read: CFG.readSeconds, list: QUESTIONS },
  { id: 'born', name: 'Børnequizzen', about: 'Sjov for børn', read: CFG.readSeconds + 3, list: KIDS }
];
