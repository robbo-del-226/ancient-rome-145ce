/* Ancient Rome 145 CE — Interactive Photorealistic Walkthrough Engine */

const STATIONS = [
  {
    id: 'colosseum',
    num: '01',
    shortName: 'Colosseum',
    title: 'The Colosseum Valley',
    latin: 'Vallis Amphitheatri · Regio III',
    time: 'MORNING · 08:30',
    image: 'station-1-colosseum.jpg',
    audioFile: 'audio-1.mp3',
    soundProfile: 'colosseum',
    dustColor: 'rgba(255, 232, 185, 0.45)',
    initialPanX: 0.48,
    forward: { x: 49, y: 66, label: 'Walk West up Via Sacra', target: 1 },
    hotspots: [
      {
        id: 'flavian-amphitheatre',
        x: 74, y: 34,
        category: 'MONUMENT',
        title: 'Flavian Amphitheatre (Colosseum)',
        latin: 'Amphitheatrum Flavium',
        body: 'In 145 CE, the arena is completely intact—four stories of sun-baked Tivoli travertine, marble statues standing inside every second- and third-tier arch, crimson banners fluttering in the breeze, and 240 timber masts along the cornice holding the linen velarium awning.',
        detail: '76 numbered ground-floor arches funnel 50,000 spectators into their exact seating wedge in under 15 minutes. Imperial sailors from the fleet at Misenum rig the overhead shade sail.'
      },
      {
        id: 'colossus-sol',
        x: 19, y: 33,
        category: 'STATUE',
        title: 'The Colossus of Sol',
        latin: 'Colossus Solis',
        body: 'Towering over 100 feet tall on its marble plinth, this gilded bronze sun god wears a seven-rayed crown that catches the first morning light. Originally cast as Emperor Nero, Hadrian had 24 elephants haul it upright to this spot around 128 CE.',
        detail: 'Locals already refer to the adjacent Flavian Amphitheatre by the nickname of its colossal bronze neighbor—eventually giving us the word "Colosseum".'
      },
      {
        id: 'meta-sudans',
        x: 29, y: 57,
        category: 'FOUNTAIN',
        title: 'The Meta Sudans',
        latin: '"The Sweating Turning-Post"',
        body: 'Shaped like a circus turning-post, this tall conical marble fountain splashes chilled aqueduct water into a wide stone basin. Arena spectators, vendors, and muleteers crowd the rim to fill terracotta jugs and rinse off street dust.',
        detail: 'Notice the damp mineral crust and moss along the stone—and notice what is absent: the Arch of Constantine will not be built beside it for another 170 years.'
      },
      {
        id: 'venus-roma',
        x: 7, y: 35,
        category: 'TEMPLE',
        title: 'Temple of Venus and Roma',
        latin: 'Templum Veneris et Romae',
        body: 'Rising on a monumental terrace behind the Colossus is Emperor Hadrian’s grand double temple—the largest in Rome—crowned with gleaming gilded bronze roof tiles.',
        detail: 'Dedicated in 135 CE and finished under Antoninus Pius, its dual cellae sit back-to-back, housing enthroned statues of Roma Aeterna and Venus Felix.'
      },
      {
        id: 'plaza-vendors',
        x: 59, y: 82,
        category: 'STREET LIFE',
        title: 'Arena Plaza Hawkers & Carts',
        latin: 'Institores et Tabernae',
        body: 'Before games begin, the travertine square buzzes with wooden stalls under canvas shades selling salted roasted chickpeas, dried figs, watered wine, betting tokens, and molded clay oil lamps stamped with star gladiators.',
        detail: 'Heavy supply carts are legally barred from Rome’s streets during daylight by Julius Caesar’s Lex Julia Municipalis—except for imperial construction, temples, and festival logistics.'
      }
    ],
    citizen: {
      name: 'Marcus, Clay Lamp Merchant',
      role: 'Stallholder near the Meta Sudans',
      opening: '“Fresh terracotta lamps! Get a Thraex or a Murmillo before the morning beast hunt starts! You look like a traveler from the provinces—heading up the Sacred Way?”',
      choices: [
        {
          label: '“Is the Emperor attending today’s games?”',
          reply: '“Antoninus Pius rarely misses a major venatio, though he’s quieter than Hadrian was. No foreign wars to celebrate right now—just grain ships arriving on time and the treasury full. Good for trade, bad for drama.”'
        },
        {
          label: '“Why are sailors climbing the top of the arena?”',
          reply: '“Detachment from Misenum down by Naples! Nobody handles heavy linen rigging like navy men. By midday the sun cooks the upper wooden seats, so they haul out the velarium sails with capstans anchored to those stone bollards.”'
        },
        {
          label: '“Where can I get a cheap hot meal later?”',
          reply: '“Skip the Forum unless you want to pay silver for watered wine. Walk through the cattle market, cross the Pons Aemilius into Transtiberim, and follow the smell of lentil stew and woodsmoke.”'
        }
      ]
    }
  },
  {
    id: 'via-sacra',
    num: '02',
    shortName: 'Via Sacra',
    title: 'Via Sacra & Arch of Titus',
    latin: 'Summa Sacra Via · Velian Ridge',
    time: 'LATE MORNING · 10:15',
    image: 'station-2-via-sacra.jpg',
    audioFile: 'audio-2.mp3',
    soundProfile: 'viasacra',
    dustColor: 'rgba(255, 240, 205, 0.4)',
    initialPanX: 0.5,
    back: { x: 16, y: 84, label: 'Back to Colosseum', target: 0 },
    forward: { x: 49, y: 58, label: 'Enter Roman Forum', target: 2 },
    hotspots: [
      {
        id: 'arch-of-titus',
        x: 50, y: 28,
        category: 'TRIUMPHAL ARCH',
        title: 'The Arch of Titus',
        latin: 'Arcus Titi (81 CE)',
        body: 'Crowning the crest of the Velian ridge, the single-bay Pentelic marble arch honors the deified Emperor Titus and the 70 CE Judaean triumph. Inside the vault, reliefs of soldiers carrying the seven-branched menorah are painted in ochre, vermilion, Egyptian blue, and gold leaf.',
        detail: 'Look at the crisp attic inscription: SENATVS POPVLVSQVE ROMANVS DIVO TITO DIVI VESPASIANI F VESPASIANO AVGVSTO—its incised letters originally inlaid with gleaming gilded bronze.'
      },
      {
        id: 'forum-vista',
        x: 49, y: 52,
        category: 'VISTA',
        title: 'Descent into the Forum Valley',
        latin: 'Forum Romanum',
        body: 'Framed straight through the archway, the Sacred Way slopes down into the packed civic valley between the Palatine and Capitoline hills—a dense skyline of red terracotta roofs, gilded bronze pediments, and towering colonnades.',
        detail: 'On the right just past the arch gleams the brand-new Temple of the Deified Faustina, dedicated only four years ago in 141 CE for Antoninus Pius’s late wife.'
      },
      {
        id: 'senators-togas',
        x: 58, y: 73,
        category: 'CITIZENS',
        title: 'Senators in Toga Praetexta',
        latin: 'Ordo Senatorius',
        body: 'Two senior magistrates walk briskly toward the Curia wearing heavy woollen togas edged with a Tyrian purple border. Unlike Hollywood depictions, fewer than one in ten Romans on the street wears a toga—most wear practical belted tunics.',
        detail: 'The toga was hot, expensive, and required a slave to drape properly. Emperors periodically had to issue decrees forcing citizens to wear them inside the Forum.'
      },
      {
        id: 'basalt-road',
        x: 36, y: 78,
        category: 'INFRASTRUCTURE',
        title: 'Polygonal Basalt Paving & Pack Mule',
        latin: 'Silex (Leucitite Basalt)',
        body: 'Beneath your sandals lie massive interlocking blocks of dark volcanic basalt quarried near the Alban Hills—grooved by decades of iron-rimmed wheels and packed with dust, straw, and donkey droppings.',
        detail: 'During daylight hours, pack donkeys with woven panniers of oil amphorae and produce replace wheeled carts along the narrow ridge.'
      },
      {
        id: 'via-sacra-stalls',
        x: 11, y: 66,
        category: 'COMMERCE',
        title: 'Via Sacra Stalls & Luxury Shops',
        latin: 'Tabernae Sacrae Viae',
        body: 'Canvas-shaded stalls crowd the stepped curb selling figs, pomegranates, glassware, and household pottery, while the vaulted colonnades behind house pearl dealers, jewelers, and floral garland makers.',
        detail: 'Poet Ovid wrote that the Via Sacra was the premier place in Rome to buy small luxury gifts—and to be seen strolling.'
      }
    ],
    citizen: {
      name: 'Publius, Freedmen Scribe',
      role: 'Carrying wax tablets toward the Basilica Julia',
      opening: '“Mind the donkey, friend—that amphora oil ruins a clean tunic faster than a bad lawsuit. Heading down to hear the courts or change coin at the Basilica Aemilia?”',
      choices: [
        {
          label: '“How busy does the Forum get at midday?”',
          reply: '“Deafening. Four civil courts shout simultaneously inside the Basilica Julia, bankers hammer test-silver across the square, and idlers play dice right on the marble steps.”'
        },
        {
          label: '“Are those carvings on the Arch painted?”',
          reply: '“Of course—bare white stone looks unfinished, like a mason died halfway through the contract. Rain fades the ochre every few winters, so the aediles send painters up on scaffolding to freshen the crimson and gold.”'
        }
      ]
    }
  },
  {
    id: 'forum',
    num: '03',
    shortName: 'Roman Forum',
    title: 'Heart of the Roman Forum',
    latin: 'Forum Romanum · Civic Core',
    time: 'MIDDAY · 12:15',
    image: 'station-3-forum.jpg',
    audioFile: 'audio-3.mp3',
    soundProfile: 'forum',
    dustColor: 'rgba(255, 245, 220, 0.35)',
    initialPanX: 0.5,
    back: { x: 82, y: 84, label: 'Back to Via Sacra', target: 1 },
    forward: { x: 38, y: 63, label: 'Walk to Tiber Riverfront', target: 3 },
    hotspots: [
      {
        id: 'basilica-julia',
        x: 20, y: 36,
        category: 'LAW COURTS',
        title: 'Basilica Julia',
        latin: 'Basilica Iulia',
        body: 'This monumental two-story travertine hall flanks the south side of the plaza. Beneath its cool vaulted aisles, the Centumviral Court tries inheritance and property disputes while crowds lean over the upper galleries to heckle or applaud advocates.',
        detail: 'Look closely at the sunny marble steps below the arches: bored citizens scratch circular tabula lusoria game boards directly into the stone to play dice between verdicts.'
      },
      {
        id: 'basilica-aemilia',
        x: 86, y: 44,
        category: 'BANKING HALL',
        title: 'Basilica Aemilia',
        latin: 'Basilica Paulli',
        body: 'Lining the north flank stands Rome’s great commercial exchange—its lower columns painted deep red to hide street grime and handprints, its interior paved in colored marbles from Phrygia, Numidia, and Greece.',
        detail: 'Behind the ground-floor portico sit the tabernae argentariae—moneychangers and bankers weighing silver denarii and issuing credit notes across the Mediterranean.'
      },
      {
        id: 'temple-saturn',
        x: 62, y: 30,
        category: 'TREASURY',
        title: 'Temple of Saturn',
        latin: 'Templum Saturni & Aerarium',
        body: 'Towering at the western foot of the Capitoline Hill, the Temple of Saturn is far more than a shrine—its locked podium chambers house the Aerarium, the state treasury of the Roman Empire, guarded by soldiers.',
        detail: 'Inside sit iron-bound chests of gold bullion, provincial tax ledgers, military standards, and bronze tablets recording Senate decrees.'
      },
      {
        id: 'rostra',
        x: 57, y: 56,
        category:
