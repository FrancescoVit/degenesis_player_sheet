// Italian names for the catalog, used when the interface is in Italian.
// Names, groups, quality names and calibers follow the official Italian edition
// (Katharsys, Wyrd Edizioni): only the names are taken, no text from the book.
// The `effect` notes and the prerequisites are our own short notes, translated.
// Pages: every table of the Italian Katharsys is 6 pages before the English one
// (checked table by table), so the Italian page is computed as page - 6.
// The English name stays known: sheets saved with English names still match.
var CATALOG_IT = {
  pageOffset: -6,

  names: {
    weapons: {
      // Lotta
      "Bite": "Morso", "Kick": "Calcio", "Blow": "Pugno", "Brass Knuckles": "Tirapugni",
      "Streamer Glove": "Guanto dello Streamer", "Blade Bracelet": "Lama da Polso",
      // Mischia
      "Butt stock": "Calcio del fucile", "Flail": "Mazzafrusto", "Pitchfork": "Forcone", "Shard dagger": "Scheggia di vetro",
      "Club": "Randello", "Stiletto": "Stiletto", "Grapple": "Rampino", "Chain of blades": "Catena di lame",
      "Knife": "Coltello", "Spade": "Vanga", "Hand axe": "Accetta", "Spear": "Lancia", "Stone axe": "Ascia di pietra",
      "Sledgehammer": "Martello da demolizione", "Riding Pick": "Mazzapicco", "Mace": "Mazza ferrata",
      "Morning star": "Mazza chiodata", "Pickaxe": "Piccone", "Saber": "Sciabola", "Sword": "Spada",
      "Battle axe": "Ascia da guerra", "Splayer": "Divaricatore", "Surgical tools": "Strumenti chirurgici",
      "Injector Gun": "Pistola Iniettrice", "Preservalis Sword": "Spada Preservalis", "Shocker": "Fulminatore",
      "Judgment Hammer": "Martello del Giudizio", "Crusher": "Devastatore",
      "Iron Club of the Cockroach Kings": "Randello di ferro dei Re degli Scarafaggi", "Khopesh": "Khopesh",
      "Ammit Sickle": "Falce di Ammit", "Curved dagger": "Pugnale ricurvo", "Ancestor spear": "Lancia dell'antenato",
      "Scourge": "Flagello", "Scimitar": "Scimitarra", "Ram staff": "Bastone dell'ariete", "Horn": "Corno",
      "Damascene Saber": "Sciabola di acciaio di Damasco", "Koumaya dagger": "Pugnale Koumaya",
      "Steel cotters": "Aculei di acciaio", "Ibis staff": "Bastone dell'Ibis", "Flyssa": "Flyssa",
      "Warflail": "Mazzafrusto pesante", "Bidenhander": "Bidenhander",
      // Armi da lancio
      "Stone": "Pietra", "Sling": "Fionda", "Bola": "Bolas", "Shuriken": "Shuriken", "Net": "Rete",
      "Throwing knife": "Pugnale da lancio", "Harpoon": "Arpione", "Atlatl": "Atlatl", "Throwing axe": "Accetta da lancio",
      // Archi / balestre
      "Blow gun": "Cerbottana", "Bow": "Arco", "Crossbow": "Balestra", "Heavy Crossbow": "Balestra pesante",
      "Composite bow": "Arco composito", "Repeating Crossbow": "Balestra a ripetizione", "Harpoon Crossbow": "Balestra ad Arpione",
      // Pistole
      "Signal Pistol": "Pistola segnalatrice", "Pistol": "Pistola", "Revolver": "Revolver",
      "Automatic Pistol": "Pistola automatica", "Heavy Pistol": "Pistola di grosso calibro",
      "Stubbed Trailblazer (HF-full jacket)": "Avanguardia a canna corta (AF completamente incamiciato)",
      "Stubbed Trailblazer (HF-hollow point)": "Avanguardia a canna corta (AF punta cava)",
      "Flintlock Pistol": "Pistola Flintlock", "Grinder": "Trituratore", "Submachine Gun": "Pistola mitragliatrice",
      // Fucili
      "Hunting rifle": "Fucile da caccia", "Shotgun": "Shotgun", "Pumpgun": "Fucile a pompa",
      "Sniper rifle": "Fucile di precisione", "Light MG": "Mitragliatore leggero", "Fungicide Rifle": "Fucile Fungicida",
      "Trailblazer (HF-full jacket)": "Avanguardia (AF completamente incamiciato)",
      "Trailblazer (HF-hollow point)": "Avanguardia (AF punta cava)", "Trailblazer (Buckshot)": "Avanguardia (Pallettoni)",
      "Judges' musket": "Moschetto dei Giudici", "Marvel": "Portento", "Assault rifle": "Fucile d'assalto",
      "Hunting rifle (Neolibyan)": "Fucile da caccia (Neolibici)", "Masterpiece rifle": "Capolavoro della balistica",
      "Sagur-72": "Sagur-72", "Flechette rifle": "Spara-dardi", "Soul burner": "Bruciatore d'Anime",
      // Armi pesanti
      "Grenade launcher": "Lanciagranate", "Rocket launcher": "Lanciarazzi", "Heavy MG": "Mitragliatore pesante",
      "Cartridge launcher": "Spara-Cartucce", "Pneumo Hammer": "Pneumartello", "Spitfire": "Sputafuoco",
      // Esplosivi
      "Black powder": "Polvere da sparo", "TNT": "TNT", "Explosives": "Esplosivi", "Explosive bottles": "Bottiglie esplosive",
      // Armi soniche
      "Vocoder": "Vocoder", "Cascader": "Cascader",
    },

    armor: {
      "Salted clothing": "Indumenti coperti di sale", "Fur cape": "Mantello di pelliccia",
      "Mammoth hide wrap": "Fasce di cuoio di mammuth", "Leather coat": "Cappotto di pelle",
      "Leather armor": "Armatura di pelle", "Chain mail": "Cotta di maglia", "Rubber harness": "Imbracatura di gomma",
      "Scrapper armor": "Armatura Scrapper", "Reinforced metal plate armor": "Armatura di piastre di metallo rinforzate",
      "Kevlar jacket": "Giubbotto in kevlar", "AMSUMO casing": "Telaio AMSUMO", "Spitalian suit": "Tuta da Spitaliano",
      "Hygienist suit": "Tuta da Igienista", "Preservist variety": "Variante da Preservista",
      "Chroniclers' suit": "Tuta da Cronista", "Harness": "Imbracatura", "Spotter Harness": "Imbracatura da Vedetta",
      "Heavy Duty Harness": "Imbracatura Pesante", "Judge's hat and coat": "Cappello e cappotto",
      "Druschinnik silk armor": "Armatura di seta dei Druschinnik",
      "Flak jacket and helmet": "Giubbotto antiproiettile ed elmetto",
      "Flak jacket and lion helmet": "Giubbotto antiproiettile ed elmo leonino",
      "Ram helmet (Arianoi)": "Elmo da ariete (Arianoi)", "Black fleece (Arianoi)": "Vello Nero (Arianoi)",
      "Ceramic fiber weave": "Fibre composite di ceramica", "Composite armor": "Armatura composita",
      "Graph combat suit": "Divisa da combattimento di grafene",
      "Sheet metal shield": "Lastra di metallo", "Plastic shield": "Scudo di plastica",
      "Oval shield": "Scudo ovale", "Tunnel Shield": "Scudo da trincea",
    },

    items: {
      "Fishing gear": "Attrezzatura da pesca", "Flask": "Fiaschetta", "Cooking equipment": "Attrezzatura per cucinare",
      "Water filter": "Filtro per l'acqua",
      "Pitfall": "Fossa", "Tripwire": "Filo da inciampo", "Bear trap": "Tagliola", "Mine": "Mina",
      "Torch": "Torcia", "Lamp oil": "Olio per lampada", "Flint and tinder": "Pietra focaia e stoppa",
      "Matches": "Fiammiferi", "Oil lamp": "Lampada a olio", "Lighter": "Accendino", "Sunburst": "Bagliore",
      "Cyclops Eye": "Occhio del Ciclope",
      "Regional map": "Mappa della regione", "Compass": "Bussola", "Noumenon Vocalizer": "Vocalizzatore Noumenico",
      "Gauging material": "Sostanze di calibrazione", "Tracker": "Localizzatore", "Binocular": "Binocolo",
      "Pathfinder": "Navigatore", "Transponder bracelet": "Braccialetto trasmettitore", "Astrolabe": "Astrolabio",
      "Atlas": "Atlante", "RG Atlas": "Atlante della RG",
      "10 m of rope": "Corda 10 m", "Climbing harness": "Imbrago",
      "Blanket / sleeping bag": "Coperta / sacco a pelo", "Camo net": "Rete mimetica", "Insect net": "Rete per gli insetti",
      "Tent": "Tenda",
      "Backpack": "Zaino", "Sleigh": "Slitta", "Carrying rig": "Attrezzatura da trasporto",
      "Camo paint": "Pitture mimetiche", "Lock pick": "Grimaldello", "Periscope": "Periscopio", "Key ring": "Portachiavi",
      "Sesamite": "Sesamista",
      "Bugs and surveillance equipment": "Cimici e microspie", "Draft printer": "Stampante di Draft",
      "Stream drones + display": "Droni dello Stream + schermo", "Forager Uplink": "Uplink del Furiere",
      "Pneumatic metal shears": "Cesoie pneumatiche di metallo", "Toolkit": "Kit di attrezzi",
      "Electronics tools": "Strumenti elettronici", "Throwing Pulsor": "Granata Pulsor", "Smoke Grenade": "Fumogeno",
      "Shock Grenade": "Granata shock",
      "Phaeton": "Fetonte", "Cataract": "Cateratta", "Orbital": "Orbitale", "Arbiter": "Arbiter", "Quantum": "Quantum",
      "Quasar": "Quasar",
      "Source": "Fonte", "Fumor": "Fumigatore", "Dome of rays": "Cupola di raggi", "Greenlight": "Luceverde",
      "Discharge": "Scarica", "Screamer": "Stridio", "Freon": "Freon",
      "Heavyweight": "Sollevamento", "Cutting tool": "Fresa", "Cooling aggregate": "Dissipatore",
      "Arc welder": "Saldatore ad arco", "Tunnel Driller": "Trivella",
      "Codex": "Codex", "Codex, Special Edition": "Codex, Edizione Speciale", "Judgment tools": "Attrezzi del giudizio",
      "Clan tattoos": "Tatuaggi dei Clan", "Body paint": "Pitture per il corpo", "Anubis mask": "Maschera di Anubi",
      "Anubis finger": "Dito di Anubi", "Soul stones": "Pietre dell'anima", "Scourger mask": "Maschera da Flagellatore",
      "Balancer": "Libromastro", "Balancer: pocket calculator": "Libromastro: calcolatrice portatile",
      "Balancer: lock": "Libromastro: serratura", "Balancer: trap": "Libromastro: trappola",
      "Apocalyptic Tarot": "Tarocchi degli Apocalittici", "Icons": "Icone",
      "Jehammed's Teachings": "Insegnamenti di Jehammed",
      "Jehammed's Will / Aries's Blessing": "Testamento di Jehammed / Benedizione di Aries",
      "Seal stone": "Pietra del sigillo", "Jehammed's Star": "Stella di Jehammed", "Grim sun": "Sole cupo",
      "Radio": "Radio", "Portable Uplink": "Uplink portatile", "Radio Backpack": "Zaino Radio",
      "Breathing cloth": "Panno umido", "Charcoal absorber": "Filtro al carbone", "Breathing apparatus": "Respiratore",
      "SP 4016TH": "SP 4016TH", "Pheromone marker": "Segnalatore feromonico", "Irritant": "Irritante",
      "EX-Aerosol / EG-1": "EX-Aerosol / EG-1", "Fire dust": "Polvere infiammabile", "Black band": "Banda nera",
      "Chlorine gas": "Cloro gassoso",
      "Bandage": "Bende", "Field kit": "Kit medico", "Apothecarium": "Apothecarium",
      "Surgical tools (medical)": "Strumenti chirurgici (medici)", "Sequencer": "Sequenziatore", "Crucible": "Crogiolo",
      "Distillate, 1 l": "Distillato, 1 litro", "Healing herbs": "Erbe guaritrici", "Antidote": "Antidoto",
      "Stimulants": "Stimolanti", "Pain killers": "Antidolorifici", "Narcotics": "Narcotici", "Antibiotics": "Antibiotici",
      "EX": "EX", "Duat Blood": "Sangue di Duat", "Duat fruit": "Frutto di Duat", "Marduk oil": "Olio di Marduk",
      "Blood of Aries": "Sangue di Aries",
      "Perat": "Perat", "Hiddekel": "Hiddekel", "Gehon": "Gehon", "Pischon": "Pischon", "Styx": "Stige", "Acheron": "Acheronte",
    },

    potentials: {
      // Comuni
      "Asceticism": "Asceticismo", "Brainwave": "Lampo di genio", "Elephant Skin": "Pelle di elefante",
      "Ether Call": "Richiamo dell'etere", "Moving Mountains": "Spostare le montagne", "Danger Sense": "Senso del pericolo",
      "Could Be Worse": "Potrebbe andare peggio", "Marathon": "Maratona", "Number Cruncher": "Mente matematica",
      "Sleek": "Slanciato", "Unyielding": "Inflessibile",
      // Spitaliani
      "Kranzler's Teachings": "Insegnamenti di Kranzler", "Last Bastion": "Ultimo bastione", "Phalanx": "Falange",
      "Preservalis": "Preservalis", "Splaying": "Combattimento chirurgico", "The Last Farewell": "L'ultimo addio",
      // Cronisti
      "Dead End": "Vicolo cieco", "Download": "Download", "Fractal Memory": "Memoria frattale", "Nova": "Nova",
      "Tesla": "Tesla", "Upload": "Upload",
      // Hellvetici ("Morale" non c'è nell'edizione italiana: resta il nome inglese)
      "Assault": "Assalto", "Discipline": "Disciplina", "Forced March": "Marcia forzata", "Infiltration": "Infiltrazione",
      "Shield Wall": "Muro di scudi",
      // Giudici
      "Fiat Lux": "Fiat Lux", "Hammer Blow": "Colpo di martello", "Janus Face": "Volto di Giano", "Lynch Law": "Linciaggio",
      "Stampede": "Carica", "Steel Thunder": "Tuono d'acciaio",
      // Scrapper
      "Darwin": "Darwin", "Nitro": "Nitro", "Rat": "Ratto", "The Mob": "La folla", "Tough Dog": "Mastino",
      "Truffle Pig": "Maiale da tartufo",
      // Neolibici
      "At Eye Level": "Faccia a faccia", "Inspiration": "Ispirazione", "Lion's Share": "La parte del leone",
      "Marksman": "Cecchino", "Nine Lives": "Nove vite", "Wheel of Fortune": "Ruota della fortuna",
      // Flagellatori
      "Elder Blood": "Sangue degli anziani", "Hyena's Laughter": "Risata della iena", "Simba's Prey": "Preda del Simba",
      "The Lion's Revenge": "La vendetta del leone", "Trial of the Hero": "Prova dell'eroe",
      "Wild Dog Run": "Corsa del cane pazzo",
      // Anubiani
      "Ammit's Feast": "Banchetto di Ammit", "Eye of Horus": "Occhio di Horus", "Gaze of Fate": "Sguardo del destino",
      "Mercy of Anubis": "Pietà di Anubi", "Navel of Nefertem": "Ombelico di Nefertem", "Sekhmet's Slumber": "Sonno di Sekhmet",
      // Jehammediani
      "Call of Jehammed": "Richiamo di Jehammed", "Fleece of Aries": "Vello di Aries",
      "Iconide's Blessing": "Benedizione degli Iconidi", "Iconide's Curse": "Maledizione degli Iconidi",
      "Ire of Jehammed": "Collera di Jehammed", "Oracle": "Oracolo",
      // Apocalittici
      "1,000 Ways": "1.000 modi", "All-In": "All-In", "Black Omen": "Presagio oscuro", "Card of Destiny": "Carte del destino",
      "Crow's Nest": "Nido del corvo", "Mirror": "Specchio",
      // Anabattisti
      "Fisherman's Blood": "Sangue del pescatore", "Killing Joke": "Battuta finale", "Pneuma": "Pneuma",
      "Realm of Emanations": "Reame delle emanazioni", "Torchbearer": "Portatore di luce", "Zealot": "Zelota",
      // Pallidi
      "Alias": "Alias", "Chosen": "Prescelto", "Lament": "Lamento", "Midnight Sun": "Sole di mezzanotte",
      "Nightmare": "Incubo", "Suggestor": "Sussurrante",
    },
  },

  groups: {
    "Brawl": "Lotta", "Melee": "Mischia", "Thrown": "Armi da lancio", "Projectiles": "Archi / balestre",
    "Handguns": "Pistole", "Rifles": "Fucili", "Heavy weapons": "Armi pesanti", "Explosives": "Esplosivi",
    "Sonic": "Armi soniche", "Armor": "Armature", "Shields": "Scudi",
    "Getting food": "Procacciarsi il cibo", "Traps": "Trappole", "Light / fire": "Fonti di luce / fuoco",
    "Orienteering": "Orientamento", "Climbing": "Arrampicata", "Overnight": "Per la notte",
    "Transportation": "Per il trasporto", "Shadows": "Tra le ombre", "Technology": "Tecnologia",
    "Sun discs": "Dischi solari", "Chronicler suit modules": "Moduli tuta da Cronista",
    "Heavy duty modules": "Moduli imbracatura pesante", "Talismans": "Talismani", "Communication": "Comunicazioni",
    "Gas masks": "Maschere antigas", "Agents": "Agenti chimici", "Medical": "Strumenti medici",
    "Pharmaceutics": "Farmaci", "Elysian oils": "Olii elisi",
  },

  calibers: {
    "Arrows": "Frecce", "Black powder": "Polvere da sparo", "Bolt": "Dardi", "Bolt / Coal": "Bullone / Carbone",
    "Buckshot": "Pallettoni", "Cal. 12": "12 mm", "Cal. 12 Buckshot": "12 mm Pallettoni", "Cartridges": "Cartucce",
    "E-Cube": "Cubo-E", "4x E-Cube": "4x Cubi-E", "Flechettes": "Dardi Cacciatore", "Grenades": "Granate",
    "HF-full jacket": "AF completamente incamiciato", "HF-hollow point": "AF punta cava", "Harpoon": "Arpioni",
    "Lead bullet": "Proiettili di piombo", "Lead bullets": "Proiettili di piombo", "Missile": "Razzo", "Nails": "Aghi",
    "Special": "Speciale", "5x30 mm Caseless": "5x30 mm senza cassa",
  },

  // Quality names, longest first. "T" (triggers) becomes "I" (Inneschi).
  qualities: [
    ["Special Damage", "Danno Speciale"], ["Smooth Running", "Serie di Colpi"], ["Out of Control", "Fuori Controllo"],
    ["Thunder Strike", "Tonante"], ["Double Barreled", "Canna Doppia"], ["Muzzle Loader", "Avancarica"],
    ["Armor Piercing", "Sfondacorazze"], ["Biometrically Encoded", "Codifica Biometrica"],
    ["Fire Hazardous", "Incendiaria"], ["Fire Resistant", "Ignifuga"], ["First Impression", "Prima Impressione"],
    ["Area Damage", "Danno ad Area"], ["Bulletproof", "Antiproiettile"], ["Terrifying", "Terrificante"],
    ["Entangled", "Avvinghiato"], ["Deviation", "Deviazione"], ["Explosive", "Esplosiva"], ["Respected", "Rispettata"],
    ["Insulated", "Isolata"], ["Sensitive", "Sensibile"], ["Talisman", "Talismano"], ["Standard", "Stendardo"],
    ["Unstable", "Improvvisata"], ["Piercing", "Perforante"], ["Cutting", "Tagliente"], ["Massive", "Massiccia"],
    ["Salvoes", "Raffica"], ["Jamming", "Inceppata"], ["Scatter", "Rosata"], ["Sealed", "Ermetica"],
    ["Special", "Speciale"], ["Fragile", "Fragile"], ["Blunt", "Contundente"], ["Dazed", "Frastornato"],
    ["Camo", "Mimetica"], ["Fatal", "Fatale"], ["Defense", "Difesa"], ["Attack", "Attacco"],
    ["for Anabaptists", "per gli Anabattisti"], ["Psychonauts", "Psiconauti"], ["Patients", "Pazienti"],
    ["Attacks", "agli Attacchi"], ["damage", "danni"],
  ],

  // Our own short notes (not from the book), in Italian.
  effects: {
    "INS+Survival +1D": "IST+Sopravvivenza +1D",
    "Water for (2) days": "Acqua per (2) giorni",
    "Hidden 2C": "Nascosta 2C", "Hidden 5C": "Nascosto 5C", "Hidden 4C": "Nascosta 4C",
    "Hidden 4C, (8) Damage": "Nascosta 4C, (8) Danni",
    "Darkness penalty -1D, (30) min": "Malus buio -1D, (30) min",
    "(10) uses": "(10) usi",
    "Darkness penalty -2D, (2) hours": "Malus buio -2D, (2) ore",
    "Darkness penalty -2D": "Malus buio -2D",
    "INS+Orienteering +1D": "IST+Orientamento +1D",
    "Range (100) m": "Portata (100) m",
    "INS+Perception +4D (from afar)": "IST+Percezione +4D (da lontano)",
    "INS+Orienteering +4D": "IST+Orientamento +4D",
    "Range (20) m": "Portata (20) m",
    "INS+Orienteering +1D x Level (1-3)": "IST+Orientamento +1D x Livello (1-3)",
    "INS+Orienteering +2D": "IST+Orientamento +2D",
    "With rope: BOD+Athletics +1D": "Con corda: COR+Atletica +1D",
    "+1 Flesh Wound recovered per night": "+1 Ferita Superficiale recuperata a notte",
    "+2C to stay hidden": "+2C per restare nascosti",
    "Attached items Enc -1 x Level (1-3)": "Oggetti agganciati Ing. -1 x Livello (1-3)",
    "AGI+Stealth +2D": "AGI+Furtività +2D",
    "AGI+Stealth +2D (difficult terrain)": "AGI+Furtività +2D (terreno difficile)",
    "Lock picking: AGI+Dexterity +1D": "Scassinare: AGI+Destrezza +1D",
    "Lock picking: AGI+Dexterity +3D": "Scassinare: AGI+Destrezza +3D",
    "AGI+Stealth (+2) Successes when placing": "AGI+Furtività (+2) Successi nel piazzarle",
    "INS+Perception +1D": "IST+Percezione +1D",
    "BOD+Force +4D (metal obstacles)": "COR+Forza +4D (ostacoli di metallo)",
    "AGI+Crafting / AGI+Dexterity +1D x Level (1-3)": "AGI+Artigianato / AGI+Destrezza +1D x Livello (1-3)",
    "+1D on electrical devices": "+1D sui dispositivi elettrici",
    "-4D to sight Actions, (5) m radius": "-4D alle Azioni con la vista, raggio (5) m",
    "(5) m radius": "Raggio (5) m",
    "INT+Artifact Lore +2D": "INT+Erudizione +2D",
    "Passive Defense +1 x Level": "Difesa Passiva +1 x Livello",
    "Social interaction +1D x Level (superstition)": "Interazioni sociali +1D x Livello (superstiziosi)",
    "Attack AGI+Projectiles, Handling +2D": "Attacco AGI+Balistica, Maneggevolezza +2D",
    "BOD+Force +6D, 2 slots": "COR+Forza +6D, 2 Slot",
    "3 slots": "3 Slot", "1 slot": "1 Slot",
    "+1 Ego Point (1 Round of meditation)": "+1 Punto Ego (1 Round di meditazione)",
    "+1 Ego Point (meditation); CHA+Expression +2D": "+1 Punto Ego (meditazione); CAR+Espressione +2D",
    "PSY+Faith/Willpower +1D": "PSI+Fede/Volontà +1D",
    "PSY+Faith/Willpower +2D": "PSI+Fede/Volontà +2D",
    "Social interactions with Africans +1D": "Interazioni sociali con gli africani +1D",
    "Social interaction with believers +1D": "Interazioni sociali con i credenti +1D",
    "Mental attacks: PSY+Faith/Willpower +2D": "Attacchi mentali: PSI+Fede/Volontà +2D",
    "Math: INT+Engineering +4D": "Calcoli: INT+Ingegneria +4D",
    "Lock picking AGI+Dexterity (5)": "Scassinare AGI+Destrezza (5)",
    "Poison Potency (5)": "Veleno, Intensità (5)",
    "Raven: CHA+Leadership +1D": "Corvo: CAR+Comando +1D",
    "+2D to the foreseen Action": "+2D all'Azione prevista",
    "Social interactions within the Cult +2D": "Interazioni sociali nel Culto +2D",
    "Social interactions within the Cult +4D": "Interazioni sociali nel Culto +4D",
    "Authority (+1)": "Autorità (+1)",
    "Saraeli: Renown (+2)": "Saraeli: Fama (+2)",
    "Mental defense: PSY+Faith/Willpower +1D": "Difesa mentale: PSI+Fede/Volontà +1D",
    "Range (5) km": "Portata (5) km",
    "INT+Legends +2D, INT+Engineering +1D": "INT+Leggende +2D, INT+Ingegneria +1D",
    "Range (200) km": "Portata (200) km",
    "Level 1: +1S": "Livello 1: +1S", "Level 2: +2S": "Livello 2: +2S",
    "Level 3: +3S, oxygen for (1) hour": "Livello 3: +3S, ossigeno per (1) ora",
    "Poisoned (4C, -2D, 1 day)": "Venefico (4C, -2D, 1 giorno)",
    "Poisoned (5C, -3D)": "Venefico (5C, -3D)",
    "Fire damage (8)": "Danni da fuoco (8)",
    "Narcotic (6C, 6 Ego)": "Narcotico (6C, 6 Ego)",
    "Poisoned (5C, 1 Trauma per Round)": "Venefico (5C, 1 Trauma a Round)",
    "Recover (1) Flesh Wound right after the wound": "Recupera (1) Ferita Superficiale subito dopo la ferita",
    "INT+Medicine +2D, (5) doses": "INT+Medicina +2D, (5) dosi",
    "INT+Science +1S x Level, (10) doses": "INT+Scienza +1S x Livello, (10) dosi",
    "Treating Trauma: INT+Medicine +1D x Level": "Curare Trauma: INT+Medicina +1D x Livello",
    "(+2) Potency on the target": "(+2) Intensità sul bersaglio",
    "INT+Science +1D": "INT+Scienza +1D",
    "INT+Medicine +1D, (1) dose": "INT+Medicina +1D, (1) dose",
    "Resistance to poison +2D x Level": "Resistenza ai veleni +2D x Livello",
    "PSY+Reaction +1D x Level": "PSI+Reattività +1D x Livello",
    "Trauma penalty -2 x Level": "Malus Trauma -2 x Livello",
    "Surgeon: INT+Medicine +1D x Level": "Chirurgo: INT+Medicina +1D x Livello",
    "Resistance to bacterial infections +2S x Level": "Resistenza alle infezioni batteriche +2S x Livello",
    "Spore infestation -1D": "Contaminazione della Spora -1D",
    "Resistance rolls +1S x Level": "Tiri di resistenza +1S x Livello",
    "Vs pheromantic influence +4S, (1) hour": "Contro l'influenza feromantica +4S, (1) ora",
    "Regenerate (1) Flesh Wound per hour; addictive": "Rigenera (1) Ferita Superficiale all'ora; dà dipendenza",
    "PSY+Faith/Willpower, INS+Perception +1D x Level": "PSI+Fede/Volontà, IST+Percezione +1D x Livello",
    "INS+Primal, PSY+Reaction +1D x Level": "IST+Impulsività, PSI+Reattività +1D x Livello",
    "INT+Focus +1D x Level, Trauma penalty -1D x Level": "INT+Concentrazione +1D x Livello, Malus Trauma -1D x Livello",
    "CHA+Expression, PSY+Faith +1D x Level": "CAR+Espressione, PSI+Fede +1D x Livello",
  },

  prerequisites: {
    "Arianoi; black fleece": "Arianoi; Vello Nero",
    "At least Elysian or Furor": "Almeno Elisio o Furor",
    "BOD+Toughness 6": "COR+Tenacia 6",
    "Demagogue": "Demagogo",
    "Faith": "Fede",
    "Faith; Raven, Albatross or Buzzard": "Fede; Corvo, Albatro o Poiana",
    "Focus": "Concentrazione",
    "Halo": "Aureola",
    "Iconide or Oracle rank": "Rango Iconide o Oracolo",
    "Melee only": "Solo Mischia",
    "Oracle rank": "Rango Oracolo",
    "PSY+Cunning 6": "PSI+Astuzia 6",
    "PSY+Faith 8": "PSI+Fede 8",
    "Preservist": "Preservista",
    "Primal": "Impulsività",
    "Renown 4": "Fama 4",
    "Willpower": "Volontà",
  },
};

// Returns the row (an object with the catalog columns) in Italian; keeps the
// English name in `nameEn` so old sheets still find it.
function localizeCatalogRow(kind, row) {
  const it = CATALOG_IT;
  const names = it.names[kind === "shields" ? "armor" : kind] || {};
  const out = { ...row, nameEn: row.name, groupEn: row.group };
  if (names[row.name]) out.name = names[row.name];
  if (row.group && it.groups[row.group]) out.group = it.groups[row.group];
  if (row.caliber && it.calibers[row.caliber]) out.caliber = it.calibers[row.caliber];
  if (row.effect && it.effects[row.effect]) out.effect = it.effects[row.effect];
  if (row.prerequisite && it.prerequisites[row.prerequisite]) out.prerequisite = it.prerequisites[row.prerequisite];
  if (row.properties) {
    let p = String(row.properties);
    it.qualities.forEach(([en, tr]) => { p = p.replace(new RegExp(`\\b${en}\\b`, "g"), tr); });
    out.properties = p.replace(/\((\d+)T\b/g, "($1I");
  }
  if (row.damage) out.damage = String(row.damage).replace(/\+T\b/, "+I").replace(/\bTrauma\b/, "Traumi");
  // Words inside the values ("Special", "x Level", "Belt", "Unique").
  ["damage", "mag", "value", "res"].forEach((k) => {
    if (out[k]) out[k] = String(out[k]).replace(/\bSpecial\b/g, "Speciale").replace(/\bLevel\b/g, "Livello")
      .replace(/\bBelt\b/g, "Cart.").replace(/\bUnique\b/g, "Unico");
  });
  if (typeof row.page === "number") out.page = kind === "potentials" && row.name === "Morale" ? "" : row.page + it.pageOffset;
  return out;
}
