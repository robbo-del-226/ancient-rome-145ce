/* Ancient Rome 145 CE  -  Interactive Photorealistic Walkthrough Engine */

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
        body: 'In 145 CE, the arena is completely intact - four stories of sun-baked Tivoli travertine, marble statues standing inside every second- and third-tier arch, crimson banners fluttering in the breeze, and 240 timber masts along the cornice holding the linen velarium awning.',
        detail: '76 numbered ground-floor arches funnel 50,000 spectators into their exact seating wedge in under 15 minutes. Imperial sailors from the fleet at Misenum rig the overhead shade sail.'
      },
      {
        id: 'colossus-sol',
        x: 19, y: 33,
        category: 'STATUE',
        title: 'The Colossus of Sol',
        latin: 'Colossus Solis',
        body: 'Towering over 100 feet tall on its marble plinth, this gilded bronze sun god wears a seven-rayed crown that catches the first morning light. Originally cast as Emperor Nero, Hadrian had 24 elephants haul it upright to this spot around 128 CE.',
        detail: 'Locals already refer to the adjacent Flavian Amphitheatre by the nickname of its colossal bronze neighbor - eventually giving us the word "Colosseum".'
      },
      {
        id: 'meta-sudans',
        x: 29, y: 57,
        category: 'FOUNTAIN',
        title: 'The Meta Sudans',
        latin: '"The Sweating Turning-Post"',
        body: 'Shaped like a circus turning-post, this tall conical marble fountain splashes chilled aqueduct water into a wide stone basin. Arena spectators, vendors, and muleteers crowd the rim to fill terracotta jugs and rinse off street dust.',
        detail: 'Notice the damp mineral crust and moss along the stone - and notice what is absent: the Arch of Constantine will not be built beside it for another 170 years.'
      },
      {
        id: 'venus-roma',
        x: 7, y: 35,
        category: 'TEMPLE',
        title: 'Temple of Venus and Roma',
        latin: 'Templum Veneris et Romae',
        body: 'Rising on a monumental terrace behind the Colossus is Emperor Hadrian\'s grand double temple - the largest in Rome - crowned with gleaming gilded bronze roof tiles.',
        detail: 'Dedicated in 135 CE and finished under Antoninus Pius, its dual cellae sit back-to-back, housing enthroned statues of Roma Aeterna and Venus Felix.'
      },
      {
        id: 'plaza-vendors',
        x: 59, y: 82,
        category: 'STREET LIFE',
        title: 'Arena Plaza Hawkers & Carts',
        latin: 'Institores et Tabernae',
        body: 'Before games begin, the travertine square buzzes with wooden stalls under canvas shades selling salted roasted chickpeas, dried figs, watered wine, betting tokens, and molded clay oil lamps stamped with star gladiators.',
        detail: 'Heavy supply carts are legally barred from Rome\'s streets during daylight by Julius Caesar\'s Lex Julia Municipalis - except for imperial construction, temples, and festival logistics.'
      }
    ],
    citizen: {
      name: 'Marcus, Clay Lamp Merchant',
      role: 'Stallholder near the Meta Sudans',
      opening: '"Fresh terracotta lamps! Get a Thraex or a Murmillo before the morning beast hunt starts! You look like a traveler from the provinces - heading up the Sacred Way?"',
      choices: [
        {
          label: '"Is the Emperor attending today\'s games?"',
          reply: '"Antoninus Pius rarely misses a major venatio, though he\'s quieter than Hadrian was. No foreign wars to celebrate right now - just grain ships arriving on time and the treasury full. Good for trade, bad for drama."'
        },
        {
          label: '"Why are sailors climbing the top of the arena?"',
          reply: '"Detachment from Misenum down by Naples! Nobody handles heavy linen rigging like navy men. By midday the sun cooks the upper wooden seats, so they haul out the velarium sails with capstans anchored to those stone bollards."'
        },
        {
          label: '"Where can I get a cheap hot meal later?"',
          reply: '"Skip the Forum unless you want to pay silver for watered wine. Walk through the cattle market, cross the Pons Aemilius into Transtiberim, and follow the smell of lentil stew and woodsmoke."'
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
        detail: 'Look at the crisp attic inscription: SENATVS POPVLVSQVE ROMANVS DIVO TITO DIVI VESPASIANI F VESPASIANO AVGVSTO - its incised letters originally inlaid with gleaming gilded bronze.'
      },
      {
        id: 'forum-vista',
        x: 49, y: 52,
        category: 'VISTA',
        title: 'Descent into the Forum Valley',
        latin: 'Forum Romanum',
        body: 'Framed straight through the archway, the Sacred Way slopes down into the packed civic valley between the Palatine and Capitoline hills - a dense skyline of red terracotta roofs, gilded bronze pediments, and towering colonnades.',
        detail: 'On the right just past the arch gleams the brand-new Temple of the Deified Faustina, dedicated only four years ago in 141 CE for Antoninus Pius\'s late wife.'
      },
      {
        id: 'senators-togas',
        x: 58, y: 73,
        category: 'CITIZENS',
        title: 'Senators in Toga Praetexta',
        latin: 'Ordo Senatorius',
        body: 'Two senior magistrates walk briskly toward the Curia wearing heavy woollen togas edged with a Tyrian purple border. Unlike Hollywood depictions, fewer than one in ten Romans on the street wears a toga - most wear practical belted tunics.',
        detail: 'The toga was hot, expensive, and required a slave to drape properly. Emperors periodically had to issue decrees forcing citizens to wear them inside the Forum.'
      },
      {
        id: 'basalt-road',
        x: 36, y: 78,
        category: 'INFRASTRUCTURE',
        title: 'Polygonal Basalt Paving & Pack Mule',
        latin: 'Silex (Leucitite Basalt)',
        body: 'Beneath your sandals lie massive interlocking blocks of dark volcanic basalt quarried near the Alban Hills - grooved by decades of iron-rimmed wheels and packed with dust, straw, and donkey droppings.',
        detail: 'During daylight hours, pack donkeys with woven panniers of oil amphorae and produce replace wheeled carts along the narrow ridge.'
      },
      {
        id: 'via-sacra-stalls',
        x: 11, y: 66,
        category: 'COMMERCE',
        title: 'Via Sacra Stalls & Luxury Shops',
        latin: 'Tabernae Sacrae Viae',
        body: 'Canvas-shaded stalls crowd the stepped curb selling figs, pomegranates, glassware, and household pottery, while the vaulted colonnades behind house pearl dealers, jewelers, and floral garland makers.',
        detail: 'Poet Ovid wrote that the Via Sacra was the premier place in Rome to buy small luxury gifts - and to be seen strolling.'
      }
    ],
    citizen: {
      name: 'Publius, Freedmen Scribe',
      role: 'Carrying wax tablets toward the Basilica Julia',
      opening: '"Mind the donkey, friend - that amphora oil ruins a clean tunic faster than a bad lawsuit. Heading down to hear the courts or change coin at the Basilica Aemilia?"',
      choices: [
        {
          label: '"How busy does the Forum get at midday?"',
          reply: '"Deafening. Four civil courts shout simultaneously inside the Basilica Julia, bankers hammer test-silver across the square, and idlers play dice right on the marble steps."'
        },
        {
          label: '"Are those carvings on the Arch painted?"',
          reply: '"Of course - bare white stone looks unfinished, like a mason died halfway through the contract. Rain fades the ochre every few winters, so the aediles send painters up on scaffolding to freshen the crimson and gold."'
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
        body: 'Lining the north flank stands Rome\'s great commercial exchange - its lower columns painted deep red to hide street grime and handprints, its interior paved in colored marbles from Phrygia, Numidia, and Greece.',
        detail: 'Behind the ground-floor portico sit the tabernae argentariae - moneychangers and bankers weighing silver denarii and issuing credit notes across the Mediterranean.'
      },
      {
        id: 'temple-saturn',
        x: 62, y: 30,
        category: 'TREASURY',
        title: 'Temple of Saturn',
        latin: 'Templum Saturni & Aerarium',
        body: 'Towering at the western foot of the Capitoline Hill, the Temple of Saturn is far more than a shrine - its locked podium chambers house the Aerarium, the state treasury of the Roman Empire, guarded by soldiers.',
        detail: 'Inside sit iron-bound chests of gold bullion, provincial tax ledgers, military standards, and bronze tablets recording Senate decrees.'
      },
      {
        id: 'rostra',
        x: 57, y: 56,
        category: 'POLITICS',
        title: 'The Rostra',
        latin: 'Rostra Augusti',
        body: 'At the foot of the Capitoline rises the elevated marble speakers\' platform, faced with bronze naval rams captured from enemy warships. From here emperors, consuls, and magistrates address public assemblies.',
        detail: 'Just beside its left edge stands the Milliarium Aureum - the Golden Milestone from which road distances across Italy and the empire are formally reckoned.'
      },
      {
        id: 'curia-julia',
        x: 45, y: 41,
        category: 'SENATE',
        title: 'Curia Julia & Capitoline Slope',
        latin: 'Curia Iulia',
        body: 'To the right of the temple backdrop rises the brick-and-stucco Senate House begun by Julius Caesar and finished by Augustus, where 600 senators debate behind massive bronze doors.',
        detail: 'The doors always remain open while the Senate is in session so citizens gathered outside can hear the roar of debate.'
      },
      {
        id: 'forum-crowd',
        x: 26, y: 82,
        category: 'DAILY LIFE',
        title: 'Forum Crowds & Street Stalls',
        latin: 'Populus Romanus',
        body: 'Far from an empty archaeological park, the midday Forum is a tight, echoing canyon of stone packed with litigants, clients escorting wealthy patrons, scribes, and Greek or Syrian merchants negotiating contracts.',
        detail: 'Notice the earthy palette of everyday clothing - undyed wool, ochre, russet, and faded indigo - punctuated by the occasional crisp white toga.'
      }
    ],
    citizen: {
      name: 'Gaius Petronius, Moneychanger',
      role: 'Argentarius under the Basilica Aemilia portico',
      opening: '"Silver denarii tested on the touchstone! Need Egyptian tetradrachms changed, or a letter of credit for Ostia? Keep your purse close - the Forum draws pickpockets as fast as lawyers."',
      choices: [
        {
          label: '"How strong is the silver coin right now?"',
          reply: '"Steady enough under Antoninus - about four-fifths pure silver. Not quite what Augustus minted, mind you, so we still weigh every stack before stamping a receipt."'
        },
        {
          label: '"What is all that shouting from the steps opposite?"',
          reply: '"A disputed olive estate in Campania! The younger advocate hired thirty claqueurs at three denarii each just to cheer every time he waves his arm. Better theatre than the Pompey."'
        },
        {
          label: '"Which way down to the river docks?"',
          reply: '"Slip past the southwest corner of the Basilica Julia down the Vicus Tuscus - follow the smell of frankincense, silk dye, and river mud straight into the Forum Boarium."'
        }
      ]
    }
  },
  {
    id: 'tiber',
    num: '04',
    shortName: 'Tiber Docks',
    title: 'Forum Boarium & Tiber Docks',
    latin: 'Forum Boarium · Portus Tiberinus',
    time: 'EARLY AFTERNOON · 14:30',
    image: 'station-4-tiber.jpg',
    audioFile: 'audio-4.mp3',
    soundProfile: 'tiber',
    dustColor: 'rgba(245, 226, 178, 0.38)',
    initialPanX: 0.52,
    back: { x: 14, y: 84, label: 'Back to Forum', target: 2 },
    forward: { x: 78, y: 45, label: 'Cross Bridge to Transtiberim', target: 4 },
    hotspots: [
      {
        id: 'hercules-victor',
        x: 22, y: 28,
        category: 'TEMPLE',
        title: 'Temple of Hercules Victor',
        latin: 'Aedes Herculis Victoris',
        body: 'This elegant circular temple of Greek Pentelic marble honors Hercules - patron protector of olive-oil merchants and long-distance traders who vow a tenth of their profits here after safe voyages.',
        detail: 'Built around 120 BCE, it is the oldest surviving marble building in Rome - still standing in the modern city today.'
      },
      {
        id: 'temple-portunus',
        x: 45, y: 35,
        category: 'TEMPLE',
        title: 'Temple of Portunus',
        latin: 'Aedes Portuni',
        body: 'Beside Hercules rises the rectangular temple of Portunus, Roman god of keys, doors, and river harbors. Its tufa and travertine walls are coated in crisp stucco trimmed with painted terracotta.',
        detail: 'River pilots and barge captains burn incense at its altar before towing grain cargoes up the treacherous bends from Ostia.'
      },
      {
        id: 'treadwheel-crane',
        x: 66, y: 46,
        category: 'ENGINEERING',
        title: 'Timber Treadwheel Crane',
        latin: 'Polyspastos (Calcatorium)',
        body: 'Two dockworkers walk steadily inside a giant wooden hamster-wheel, turning a geared windlass and block-and-tackle pulley that lifts heavy nets of terracotta olive oil amphorae straight off moored river barges.',
        detail: 'Using compound pulleys, a Roman treadwheel crane could hoist several tons smoothly with just a handful of men.'
      },
      {
        id: 'tiber-barges',
        x: 86, y: 69,
        category: 'SUPPLY CHAIN',
        title: 'Ostia Grain & Olive Oil Barges',
        latin: 'Naves Caudicariae',
        body: 'Because ocean-going freighters are too deep for the shallow Tiber, cargo is transshipped at Portus and Ostia onto flat-bottomed barges towed twenty miles upriver by oxen or teams of haulers.',
        detail: 'Rome consumes roughly 200,000 tons of imported grain and tens of millions of liters of Spanish and African olive oil every year - most of it landed along this bank and the Emporium just south.'
      },
      {
        id: 'pons-aemilius',
        x: 84, y: 41,
        category: 'BRIDGE',
        title: 'Pons Aemilius',
        latin: 'Rome\'s First Stone Bridge',
        body: 'Spanning the muddy ochre current ahead are the travertine arches of the Pons Aemilius, linking the commercial riverfront directly to the crowded tenements of Transtiberim on the west bank.',
        detail: 'Every autumn flood tests its cutwater piers - today only a single ruined arch ("Ponte Rotto") remains mid-river.'
      },
      {
        id: 'boarium-porters',
        x: 19, y: 75,
        category: 'LABOR',
        title: 'Sack Carriers & Handcarts',
        latin: 'Saccarii',
        body: 'Members of the licensed porters\' guild shoulder 60-pound sacks of Egyptian wheat and wheel straw-packed Spanish Dressel 20 oil amphorae toward massive riverfront warehouses (horrea).',
        detail: 'Notice the straw cushioning the amphorae in the handcart - empty oil jars cannot be cleaned of rancid residue, so millions are smashed and dumped downstream on the growing artificial mound of Monte Testaccio.'
      }
    ],
    citizen: {
      name: 'Lucius, Guild Porter (Saccarius)',
      role: 'Unloading Baetican olive oil at the quay',
      opening: '"Watch your toes! Six hundred jars off a single barge from Hispalis and the wharf clerk wants them tallied before dusk. Never seen the Tiber this busy?"',
      choices: [
        {
          label: '"What happens to all these terracotta jars once emptied?"',
          reply: '"Oil soaks straight into the clay - you can\'t reuse them for wine or water. We smash them down south behind the Emporium warehouses. That scrap heap is already higher than a four-story tenement!"'
        },
        {
          label: '"Is it safe to cross into Transtiberim this late?"',
          reply: '"Perfectly fine before dark - noisy, smelly near the tanneries, and crowded with Syrian traders and boatmen, but the best lentil stew in Rome sits two alleys past the bridge."'
        }
      ]
    }
  },
  {
    id: 'transtiberim',
    num: '05',
    shortName: 'Transtiberim',
    title: 'Transtiberim Alley & Insulae',
    latin: 'Regio XIV Transtiberim · West Bank',
    time: 'LATE AFTERNOON · 17:15',
    image: 'station-5-transtiberim.jpg',
    audioFile: 'audio-5.mp3',
    soundProfile: 'transtiberim',
    dustColor: 'rgba(255, 198, 128, 0.5)',
    initialPanX: 0.5,
    back: { x: 52, y: 54, label: 'Back to Tiber Docks', target: 3 },
    hasInsulaModal: true,
    hotspots: [
      {
        id: 'insula-tenements',
        x: 43, y: 26,
        category: 'HOUSING',
        title: 'Five-Story Brick & Timber Insulae',
        latin: 'Insulae (Apartment Blocks)',
        body: 'Over 90% of Rome\'s million residents live vertically in multi-story tenements like these. Lower levels are sturdy brick-faced concrete; upper floors switch to lighter, cheaper timber framing that sways, cracks, and burns fiercely.',
        detail: 'Tap the 🏛️ button in the top bar (or explore the cross-section) to inspect every floor from spacious 1st-floor apartments to stifling 5th-floor garrets.'
      },
      {
        id: 'thermopolium',
        x: 22, y: 67,
        category: 'STREET FOOD',
        title: 'Thermopolium Hot-Food Counter',
        latin: 'Thermopolium / Popina',
        body: 'Because upper-floor apartments have no kitchens or chimneys, working families eat here every evening. Deep terracotta dolia jars sunk into a masonry L-shaped counter keep lentil porridge, chickpea stew, pork sausages, and spiced warm wine ready to ladle.',
        detail: 'A hot bowl of puls (wheat porridge) with garlic, herbs, and a cup of diluted wine costs only a couple of bronze asses.'
      },
      {
        id: 'pistrinum-bakery',
        x: 86, y: 66,
        category: 'FOOD & TRADE',
        title: 'Neighborhood Bakery (Pistrinum)',
        latin: 'Pistrinum',
        body: 'Woodsmoke drifts out of the vaulted brick oven as bakers pull round, eight-scored panis quadratus loaves onto the stone counter. Inside the dim back room, a blindfolded mule turns a volcanic-stone mill grinding wheat into flour.',
        detail: 'Each loaf is scored into eight wedges for easy snapping - and often stamped with the baker\'s mark to guarantee honest weight.'
      },
      {
        id: 'laundry-graffiti',
        x: 55, y: 36,
        category: 'URBAN TEXTURE',
        title: 'Drying Linen & Red-Ochre Graffiti',
        latin: 'Dipinti & Alley Life',
        body: 'Linen tunics dry on ropes slung between overhanging wooden balconies while faded red-ochre painted notices (dipinti) on the chipped ground-floor stucco advertise apartment rentals, lost copper pots, and gladiator bills.',
        detail: 'Notice the dark red wainscot painted along the base of the walls - practical Roman urban design to hide mud splashes and dog urine.'
      },
      {
        id: 'water-carriers',
        x: 54, y: 67,
        category: 'DAILY CHORES',
        title: 'Water Carriers & Wet Cobblestones',
        latin: 'Aqua Traiana Supply',
        body: 'Upper tenements have no indoor plumbing. Every afternoon residents haul heavy terracotta jugs from the neighborhood stone fountain fed by the Aqua Traiana up four flights of dark wooden stairs.',
        detail: 'Without indoor drains, tenants carry chamber pots down to street cesspits - or, risking heavy fines from the night watch (Vigiles), occasionally empty them from upper windows after dark.'
      }
    ],
    citizen: {
      name: 'Livia, Thermopolium Keeper',
      role: 'Ladling lentil & fennel stew on the west bank',
      opening: '"Evening! Fresh lentil stew with garum, roasted pork belly, and warm honeyed wine - don\'t bother lighting a smoky charcoal brazier upstairs when a bronze coin buys dinner right here."',
      choices: [
        {
          label: '"What is living on the top floor of an insula like?"',
          reply: '"Cheap - until August turns the roof tiles into a baking oven, or your neighbor knocks over an oil lamp. My brother pays a third of what the first-floor tailor pays, but he hauls every drop of water up eighty creaking steps."'
        },
        {
          label: '"Who lives in Transtiberim?"',
          reply: '"Everyone who actually keeps Rome fed! River boatmen, dock porters, tanners, Jewish spice merchants, Syrian glassblowers. Senators look down their noses from the Palatine - until their grain barge is late."'
        },
        {
          label: '"Inspect the 5-Story Insula Cross-Section →"',
          action: 'openInsula',
          reply: 'Opening architectural cross-section...'
        }
      ]
    }
  }
];

const INSULA_FLOORS = [
  {
    floor: '5th Floor  -  Garret (Sub Tegulis)',
    rent: '~300 sesterces / yr · Cheapest',
    desc: 'Directly beneath uninsulated terracotta roof tiles. Sweltering in summer, freezing in winter, reached by narrow steep wooden ladders. Home to day-laborers and single dockworkers. Highest risk of collapse or fire escape failure.'
  },
  {
    floor: '4th Floor  -  Small Cenacula',
    rent: '~500 sesterces / yr · Low',
    desc: 'Tiny partitioned timber rooms shared by whole families. No running water, no kitchen, wooden shutters instead of glass. Heated by portable charcoal braziers that fill the room with smoke and keep the Vigiles (fire brigade) busy.'
  },
  {
    floor: '3rd Floor  -  Artisan Flats',
    rent: '~900 sesterces / yr · Moderate',
    desc: 'Better daylight from street-facing wooden balconies where laundry hangs. Occupied by shoemakers, clerks, and skilled craftsmen. Water still carried up from the neighborhood Aqua Traiana fountain.'
  },
  {
    floor: '2nd Floor  -  Piano Nobile Apartments',
    rent: '~2,000+ sesterces / yr · Prosperous',
    desc: 'High ceilings, plastered walls with painted fresco panels, glazed or mica-paned windows, and occasionally a private lead water pipe. Rented by successful merchants, doctors, or prosperous freedmen.'
  },
  {
    floor: 'Ground Floor  -  Tabernae & Thermopolium',
    rent: 'Commercial lease · Loudest',
    desc: 'Wide masonry arches opening straight onto the cobblestone lane: bakeries, cobblers, fullers, and hot-food bars (thermopolia). Shopkeepers often sleep on a wooden mezzanine loft right above their counter.'
  }
];

const GLOSSARY = [
  ['Velarium', 'Retractable linen sun-awning rigged over the Colosseum by imperial sailors from the fleet at Misenum.'],
  ['Via Sacra', 'The Sacred Way - Rome\'s oldest ceremonial basalt road running from the Colosseum ridge through the Forum to the Capitoline.'],
  ['Basilica', 'Not a church in 145 CE, but a vast colonnaded civic hall for law courts, banking, and commercial contracts.'],
  ['Rostra', 'The speakers\' platform in the Forum, decorated with bronze naval rams (rostra) captured from enemy warships.'],
  ['Saccarii', 'Licensed guild of dockside sack-porters who unloaded Egyptian grain and Spanish olive oil along the Tiber.'],
  ['Insula', 'Literally "island" - a multi-story Roman brick-and-timber tenement apartment block housing ordinary urban families.'],
  ['Thermopolium', 'A walk-up street-food counter with terracotta jars (dolia) embedded in masonry for hot stews and spiced wine.'],
  ['Garum', 'Fermented fish sauce - the ubiquitous salty umami seasoning of Roman cooking, traded in specialized amphorae.']
];

// --- State ---
const state = {
  stationIdx: 0,
  visited: (() => { try { return new Set(JSON.parse(localStorage.getItem('rome145_visited') || '[]')); } catch (_) { return new Set(); } })(),
  audioOn: false,
  hudHidden: false,
  scale: 1,
  minScale: 1,
  maxScale: 2.4,
  panX: 0,
  panY: 0,
  imgW: 1344,
  imgH: 756,
  isDragging: false,
  dragMoved: false,
  lastX: 0,
  lastY: 0,
  velX: 0,
  velY: 0,
  pinchDist: 0
};

// --- DOM Refs ---
const $ = (id) => document.getElementById(id);
const viewport = $('viewport');
const stage = $('stage');
const sceneImg = $('scene-img');
const hotspotsLayer = $('hotspots-layer');
const portalLayer = $('portal-layer');
const missingBanner = $('missing-banner');
const missingFilename = $('missing-filename');
const curtain = $('transition-curtain');
const panHint = $('pan-hint');
const detailDrawer = $('detail-drawer');
const citizenModal = $('citizen-modal');
const insulaModal = $('insula-modal');
const tabletModal = $('tablet-modal');

// --- Spatial / Layered Ambient Audio Engine (MP3 auto-upgrade + procedural fallback) ---
class RomeAudioEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.currentNodes = [];
    this.mp3Audio = null;
    this.enabled = false;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.001;
      this.master.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
  }

  setEnabled(on, station) {
    this.enabled = on;
    if (on) {
      this.init();
      this.master.gain.cancelScheduledValues(this.ctx.currentTime);
      this.master.gain.setTargetAtTime(0.45, this.ctx.currentTime, 0.35);
      this.playStation(station);
    } else {
      if (this.master && this.ctx) {
        this.master.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.25);
      }
      if (this.mp3Audio) {
        this.mp3Audio.pause();
        this.mp3Audio = null;
      }
      setTimeout(() => this.stopProcedural(), 300);
    }
  }

  stopProcedural() {
    this.currentNodes.forEach((n) => {
      try { n.stop && n.stop(); } catch (_) {}
      try { n.disconnect && n.disconnect(); } catch (_) {}
    });
    this.currentNodes = [];
  }

  createNoiseBuffer(seconds = 3) {
    const length = this.ctx.sampleRate * seconds;
    const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + 0.04 * white) / 1.04;
      lastOut = data[i];
      data[i] *= 2.4;
    }
    return buffer;
  }

  playFootstepTransition() {
    if (!this.enabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    [0, 0.24, 0.48].forEach((offset) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(115 + Math.random() * 25, now + offset);
      osc.frequency.exponentialRampToValueAtTime(42, now + offset + 0.08);
      gain.gain.setValueAtTime(0.14, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.09);
      osc.connect(gain);
      gain.connect(this.master);
      osc.start(now + offset);
      osc.stop(now + offset + 0.1);
    });
  }

  playStation(station) {
    if (!this.enabled) return;
    this.init();
    this.stopProcedural();
    if (this.mp3Audio) {
      this.mp3Audio.pause();
      this.mp3Audio = null;
    }

    // Attempt to load optional real MP3 track if uploaded by user; silently fall back to procedural soundscape
    const audio = new Audio(station.audioFile);
    audio.loop = true;
    audio.volume = 0.55;
    let mp3Worked = false;
    audio.addEventListener('canplaythrough', () => {
      if (!this.enabled) return;
      mp3Worked = true;
      this.stopProcedural();
      audio.play().catch(() => {});
      this.mp3Audio = audio;
    }, { once: true });
    audio.addEventListener('error', () => {
      if (!mp3Worked && this.enabled) this.startProcedural(station.soundProfile);
    }, { once: true });
    // Start procedural immediately so there is zero silence while probing optional MP3
    this.startProcedural(station.soundProfile);
  }

  startProcedural(profile) {
    this.stopProcedural();
    if (!this.ctx || !this.enabled) return;

    const addBand = (freq, q, gainVal, modFreq = 0.18, modDepth = 0.2) => {
      const src = this.ctx.createBufferSource();
      src.buffer = this.createNoiseBuffer(4);
      src.loop = true;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = freq;
      filter.Q.value = q;

      const gain = this.ctx.createGain();
      gain.gain.value = gainVal;

      const lfo = this.ctx.createOscillator();
      lfo.frequency.value = modFreq;
      const lfoGain = this.ctx.createGain();
      lfoGain.gain.value = gainVal * modDepth;
      lfo.connect(lfoGain);
      lfoGain.connect(gain.gain);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.master);
      src.start();
      lfo.start();
      this.currentNodes.push(src, lfo, filter, gain, lfoGain);
    };

    if (profile === 'colosseum') {
      // Crowd murmur + splashing Meta Sudans fountain + airy open plaza
      addBand(320, 1.4, 0.22, 0.25, 0.3);
      addBand(1650, 2.2, 0.14, 0.65, 0.35);
      addBand(680, 1.8, 0.12, 0.12, 0.25);
    } else if (profile === 'viasacra') {
      // Crisp sunlit breeze + dense market chatter + basalt street rumble
      addBand(420, 1.6, 0.2, 0.32, 0.35);
      addBand(920, 2.5, 0.1, 0.45, 0.28);
      addBand(180, 1.2, 0.12, 0.15, 0.2);
    } else if (profile === 'forum') {
      // Resonant marble colonnade crowd + distant echoing voice cadence
      addBand(380, 2.4, 0.24, 0.28, 0.38);
      addBand(760, 3.0, 0.14, 0.55, 0.42);
      addBand(190, 1.5, 0.1, 0.1, 0.2);
    } else if (profile === 'tiber') {
      // Flowing muddy river current + lapping wharf water + harbor bustle
      addBand(240, 0.9, 0.28, 0.14, 0.25);
      addBand(1250, 1.5, 0.15, 0.38, 0.35);
      addBand(520, 1.8, 0.12, 0.22, 0.25);
    } else if (profile === 'transtiberim') {
      // Warm crackling oven & sizzling stew + intimate alley chatter
      addBand(480, 1.7, 0.19, 0.4, 0.35);
      addBand(2200, 3.5, 0.08, 1.3, 0.5);
      addBand(210, 1.3, 0.15, 0.2, 0.2);
    }
  }
}

const audioEngine = new RomeAudioEngine();

// --- Atmospheric Sunlit Dust Motes Canvas ---
const canvas = $('atmosphere-canvas');
const ctx2d = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  particles = Array.from({ length: 34 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.8 + 0.6,
    vx: (Math.random() - 0.3) * 0.28,
    vy: (Math.random() - 0.5) * 0.18,
    a: Math.random() * 0.65 + 0.15
  }));
}

function animateAtmosphere() {
  ctx2d.clearRect(0, 0, canvas.width, canvas.height);
  const dustColor = STATIONS[state.stationIdx].dustColor;
  ctx2d.fillStyle = dustColor;
  for (const p of particles) {
    p.x += p.vx;
    p.y += p.vy;
    if (p.x < 0) p.x = canvas.width;
    if (p.x > canvas.width) p.x = 0;
    if (p.y < 0) p.y = canvas.height;
    if (p.y > canvas.height) p.y = 0;
    ctx2d.globalAlpha = p.a;
    ctx2d.beginPath();
    ctx2d.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx2d.fill();
  }
  ctx2d.globalAlpha = 1;

  // Inertial pan glide
  if (!state.isDragging && (Math.abs(state.velX) > 0.15 || Math.abs(state.velY) > 0.15)) {
    state.panX += state.velX;
    state.panY += state.velY;
    state.velX *= 0.91;
    state.velY *= 0.91;
    clampAndApplyTransform();
  }
  requestAnimationFrame(animateAtmosphere);
}

// --- Viewport Transform & Pan/Zoom ---
function computeStageLayout(resetPosition = false) {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const imgRatio = state.imgW / state.imgH;
  const viewRatio = vw / vh;

  // Fit stage height to viewport height (or wider so there is always generous horizontal pan on mobile & desktop)
  let baseW, baseH;
  if (viewRatio < imgRatio) {
    // Portrait or narrow screen: fill full height, image extends horizontally for smooth street pan
    baseH = vh;
    baseW = vh * imgRatio;
  } else {
    // Ultrawide desktop: scale 1.18x so user still gets immersive drag-to-pan feel
    baseW = vw * 1.18;
    baseH = baseW / imgRatio;
    if (baseH < vh) {
      baseH = vh;
      baseW = vh * imgRatio;
    }
  }

  stage.style.width = `${baseW}px`;
  stage.style.height = `${baseH}px`;
  state.baseW = baseW;
  state.baseH = baseH;
  state.minScale = Math.max(vw / baseW, vh / baseH, 1);

  if (resetPosition) {
    state.scale = state.minScale;
    const st = STATIONS[state.stationIdx];
    const scaledW = baseW * state.scale;
    const scaledH = baseH * state.scale;
    state.panX = -(scaledW - vw) * (st.initialPanX ?? 0.5);
    state.panY = -(scaledH - vh) * 0.5;
  }
  clampAndApplyTransform();
}

function clampAndApplyTransform() {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const scaledW = state.baseW * state.scale;
  const scaledH = state.baseH * state.scale;

  const minX = Math.min(0, vw - scaledW);
  const minY = Math.min(0, vh - scaledH);

  state.panX = Math.max(minX, Math.min(0, state.panX));
  state.panY = Math.max(minY, Math.min(0, state.panY));

  stage.style.transform = `translate3d(${state.panX}px, ${state.panY}px, 0) scale(${state.scale})`;
}

function zoomAroundCenter(factor) {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const prevScale = state.scale;
  const nextScale = Math.max(state.minScale, Math.min(state.maxScale, prevScale * factor));
  if (nextScale === prevScale) return;

  const cx = (vw / 2 - state.panX) / prevScale;
  const cy = (vh / 2 - state.panY) / prevScale;
  state.scale = nextScale;
  state.panX = vw / 2 - cx * nextScale;
  state.panY = vh / 2 - cy * nextScale;
  clampAndApplyTransform();
}

// --- Load Station ---
function loadStation(idx, withTransition = true) {
  state.stationIdx = idx;
  const st = STATIONS[idx];
  closeAllOverlays();

  const applyStation = () => {
    $('station-time').textContent = st.time;
    $('station-title').textContent = st.title;
    $('station-latin').textContent = st.latin;
    $('btn-insula').classList.toggle('hidden', !st.hasInsulaModal);

    missingBanner.classList.add('hidden');
    missingFilename.textContent = st.image;

    sceneImg.onload = () => {
      state.imgW = sceneImg.naturalWidth || 1344;
      state.imgH = sceneImg.naturalHeight || 756;
      missingBanner.classList.add('hidden');
      computeStageLayout(true);
    };
    sceneImg.onerror = () => {
      missingBanner.classList.remove('hidden');
      computeStageLayout(true);
    };
    sceneImg.src = st.image;

    renderHotspots(st);
    renderPortals(st);
    renderRouteBar();
    updateMapHighlight();

    if (state.audioOn) audioEngine.playStation(st);
  };

  if (withTransition) {
    audioEngine.playFootstepTransition();
    curtain.classList.add('active');
    setTimeout(() => {
      applyStation();
      setTimeout(() => curtain.classList.remove('active'), 180);
    }, 340);
  } else {
    applyStation();
  }
}

function renderHotspots(st) {
  hotspotsLayer.innerHTML = '';
  st.hotspots.forEach((h) => {
    const btn = document.createElement('button');
    btn.className = 'hotspot' + (state.visited.has(h.id) ? ' visited' : '');
    btn.style.left = `${h.x}%`;
    btn.style.top = `${h.y}%`;
    btn.innerHTML = `
      <span class="hotspot-dot"></span>
      <span class="hotspot-label">${h.title}</span>
    `;
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (state.dragMoved) return;
      openLandmark(h, btn);
    });
    hotspotsLayer.appendChild(btn);
  });
}

function renderPortals(st) {
  portalLayer.innerHTML = '';
  if (st.forward) {
    const btn = document.createElement('button');
    btn.className = 'portal-btn';
    btn.style.left = `${st.forward.x}%`;
    btn.style.top = `${st.forward.y}%`;
    btn.innerHTML = `<span>${st.forward.label}</span><span class="portal-arrow">→</span>`;
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!state.dragMoved) loadStation(st.forward.target, true);
    });
    portalLayer.appendChild(btn);
  }
  if (st.back) {
    const btn = document.createElement('button');
    btn.className = 'portal-btn';
    btn.style.left = `${st.back.x}%`;
    btn.style.top = `${st.back.y}%`;
    btn.innerHTML = `<span class="portal-arrow">←</span><span>${st.back.label}</span>`;
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!state.dragMoved) loadStation(st.back.target, true);
    });
    portalLayer.appendChild(btn);
  }
}

function renderRouteBar() {
  const track = $('route-track');
  track.innerHTML = '';
  STATIONS.forEach((st, idx) => {
    const pill = document.createElement('button');
    pill.className = 'route-pill' + (idx === state.stationIdx ? ' active' : '');
    pill.innerHTML = `<span class="rp-num">STATION ${st.num}</span><span class="rp-name">${st.shortName}</span>`;
    pill.addEventListener('click', () => {
      if (idx !== state.stationIdx) loadStation(idx, true);
    });
    track.appendChild(pill);
    if (idx === state.stationIdx) {
      pill.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  });
}

// --- Landmark Drawer ---
function openLandmark(h, btnEl) {
  state.visited.add(h.id);
  try { localStorage.setItem('rome145_visited', JSON.stringify([...state.visited])); } catch (_) {}
  if (btnEl) btnEl.classList.add('visited');
  updateDiscoveryCount();

  $('drawer-category').textContent = h.category;
  $('drawer-title').textContent = h.title;
  $('drawer-latin').textContent = h.latin;
  $('drawer-body').textContent = h.body;
  $('drawer-detail').textContent = h.detail;
  detailDrawer.classList.remove('hidden');
}

function updateDiscoveryCount() {
  const total = STATIONS.reduce((sum, s) => sum + s.hotspots.length, 0);
  const countStr = `${state.visited.size}/${total}`;
  $('discover-count').textContent = countStr;
  $('log-count').textContent = countStr;
}

// --- Citizen Encounter ---
function openCitizenModal() {
  const c = STATIONS[state.stationIdx].citizen;
  $('citizen-name').textContent = c.name;
  $('citizen-role').textContent = c.role;
  $('citizen-quote').textContent = c.opening;

  const choicesEl = $('citizen-choices');
  choicesEl.innerHTML = '';
  c.choices.forEach((ch) => {
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.textContent = ch.label;
    btn.addEventListener('click', () => {
      if (ch.action === 'openInsula') {
        citizenModal.classList.add('hidden');
        openInsulaModal();
      } else {
        $('citizen-quote').textContent = ch.reply;
      }
    });
    choicesEl.appendChild(btn);
  });
  citizenModal.classList.remove('hidden');
}

// --- 5-Story Insula Modal ---
function openInsulaModal() {
  const stack = $('insula-stack');
  const readout = $('insula-readout');
  stack.innerHTML = '';

  const selectFloor = (idx) => {
    Array.from(stack.children).forEach((el, i) => el.classList.toggle('active', i === idx));
    const f = INSULA_FLOORS[idx];
    readout.innerHTML = `<strong>${f.floor}</strong><br><span style="color:#dfa844;font-size:12px;">${f.rent}</span><p style="margin:8px 0 0;">${f.desc}</p>`;
  };

  INSULA_FLOORS.forEach((f, idx) => {
    const btn = document.createElement('button');
    btn.className = 'insula-floor';
    btn.innerHTML = `<span>${f.floor}</span><span class="floor-rent">${f.rent.split('·')[0]}</span>`;
    btn.addEventListener('click', () => selectFloor(idx));
    stack.appendChild(btn);
  });
  selectFloor(0);
  insulaModal.classList.remove('hidden');
}

// --- Wax Tablet Modal ---
function openTabletModal() {
  updateMapHighlight();
  const list = $('discovery-list');
  list.innerHTML = '';
  STATIONS.forEach((s) => {
    s.hotspots.forEach((h) => {
      const found = state.visited.has(h.id);
      const item = document.createElement('div');
      item.className = 'log-item' + (found ? ' found' : '');
      item.innerHTML = `
        <div class="log-item-head">
          <span>${found ? '✓' : '○'} ${h.title}</span>
          <span style="color:#b9a789;font-size:11px;">${s.shortName}</span>
        </div>
        <div style="color:#b9a789;font-size:12px;">${found ? h.latin : 'Unexplored  -  visit ' + s.shortName}</div>
      `;
      list.appendChild(item);
    });
  });

  const gloss = $('glossary-list');
  if (!gloss.children.length) {
    GLOSSARY.forEach(([term, def]) => {
      const g = document.createElement('div');
      g.className = 'gloss-item';
      g.innerHTML = `<span class="gloss-term">${term}:</span> ${def}`;
      gloss.appendChild(g);
    });
  }
  tabletModal.classList.remove('hidden');
}

function updateMapHighlight() {
  document.querySelectorAll('.map-node').forEach((node) => {
    node.classList.toggle('current', Number(node.dataset.station) === state.stationIdx);
  });
}

function closeAllOverlays() {
  detailDrawer.classList.add('hidden');
  citizenModal.classList.add('hidden');
  insulaModal.classList.add('hidden');
  tabletModal.classList.add('hidden');
}

// --- Pointer & Touch Controls (Pan + Pinch Zoom) ---
let activePointers = new Map();

viewport.addEventListener('pointerdown', (e) => {
  if (e.target.closest('.hotspot') || e.target.closest('.portal-btn')) return;
  viewport.setPointerCapture(e.pointerId);
  activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

  if (activePointers.size === 1) {
    state.isDragging = true;
    state.dragMoved = false;
    state.lastX = e.clientX;
    state.lastY = e.clientY;
    state.velX = 0;
    state.velY = 0;
    viewport.classList.add('dragging');
  } else if (activePointers.size === 2) {
    const pts = [...activePointers.values()];
    state.pinchDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
  }
});

viewport.addEventListener('pointermove', (e) => {
  if (!activePointers.has(e.pointerId)) return;
  activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

  if (activePointers.size === 2) {
    const pts = [...activePointers.values()];
    const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
    if (state.pinchDist > 0) {
      zoomAroundCenter(dist / state.pinchDist);
    }
    state.pinchDist = dist;
    state.dragMoved = true;
    return;
  }

  if (!state.isDragging) return;
  const dx = e.clientX - state.lastX;
  const dy = e.clientY - state.lastY;
  if (Math.abs(dx) > 3 || Math.abs(dy) > 3) state.dragMoved = true;

  state.panX += dx;
  state.panY += dy;
  state.velX = dx * 0.7;
  state.velY = dy * 0.7;
  state.lastX = e.clientX;
  state.lastY = e.clientY;
  clampAndApplyTransform();
});

const endPointer = (e) => {
  activePointers.delete(e.pointerId);
  if (activePointers.size < 2) state.pinchDist = 0;
  if (activePointers.size === 0) {
    state.isDragging = false;
    viewport.classList.remove('dragging');
    setTimeout(() => { state.dragMoved = false; }, 50);
  }
};

viewport.addEventListener('pointerup', endPointer);
viewport.addEventListener('pointercancel', endPointer);

viewport.addEventListener('wheel', (e) => {
  e.preventDefault();
  zoomAroundCenter(e.deltaY < 0 ? 1.12 : 0.89);
}, { passive: false });

// --- UI Wiring ---
function enterWalkthrough(withSound) {
  $('splash').classList.add('fade-out');
  setTimeout(() => $('splash').classList.add('hidden'), 560);
  if (withSound) {
    state.audioOn = true;
    $('btn-audio').textContent = '🔊';
    $('btn-audio').classList.add('active');
    audioEngine.setEnabled(true, STATIONS[state.stationIdx]);
  }
  panHint.classList.add('visible');
  setTimeout(() => panHint.classList.remove('visible'), 4600);
}

$('btn-enter-audio').addEventListener('click', () => enterWalkthrough(true));
$('btn-enter-silent').addEventListener('click', () => enterWalkthrough(false));

$('btn-audio').addEventListener('click', () => {
  state.audioOn = !state.audioOn;
  $('btn-audio').textContent = state.audioOn ? '🔊' : '🔇';
  $('btn-audio').classList.toggle('active', state.audioOn);
  audioEngine.setEnabled(state.audioOn, STATIONS[state.stationIdx]);
});

$('btn-citizen').addEventListener('click', openCitizenModal);
$('btn-insula').addEventListener('click', openInsulaModal);
$('btn-tablet').addEventListener('click', openTabletModal);

$('btn-hud-toggle').addEventListener('click', () => {
  document.body.classList.add('hud-hidden');
  $('btn-restore-hud').classList.remove('hidden');
  closeAllOverlays();
});

$('btn-restore-hud').addEventListener('click', () => {
  document.body.classList.remove('hud-hidden');
  $('btn-restore-hud').classList.add('hidden');
});

$('btn-zoom-in').addEventListener('click', () => zoomAroundCenter(1.25));
$('btn-zoom-out').addEventListener('click', () => zoomAroundCenter(0.8));
$('btn-zoom-reset').addEventListener('click', () => computeStageLayout(true));

$('btn-close-drawer').addEventListener('click', () => detailDrawer.classList.add('hidden'));
$('btn-close-citizen').addEventListener('click', () => citizenModal.classList.add('hidden'));
$('btn-close-insula').addEventListener('click', () => insulaModal.classList.add('hidden'));
$('btn-close-tablet').addEventListener('click', () => tabletModal.classList.add('hidden'));

[citizenModal, insulaModal, tabletModal].forEach((m) => {
  m.addEventListener('click', (e) => {
    if (e.target === m) m.classList.add('hidden');
  });
});

document.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
    btn.classList.add('active');
    $(`tab-${btn.dataset.tab}`).classList.add('active');
  });
});

document.querySelectorAll('.map-node').forEach((node) => {
  node.addEventListener('click', () => {
    const idx = Number(node.dataset.station);
    tabletModal.classList.add('hidden');
    loadStation(idx, true);
  });
});

window.addEventListener('resize', () => {
  resizeCanvas();
  computeStageLayout(false);
});

// Ensure mobile tap responsiveness on splash
if ($('splash')) $('splash').style.touchAction = 'manipulation';

// Boot
resizeCanvas();
updateDiscoveryCount();
loadStation(0, false);
animateAtmosphere();
