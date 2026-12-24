// Interface labels in Italian, same keys as js/testi-en.js.
// The game terms (attributes, skills, Backgrounds, Cults, tracks, combat) follow
// the official Italian edition (Wyrd Edizioni); only the names are taken from
// it, no text. Pages refer to the Italian Katharsys.
const TEXT_IT = {
  appTitle: "DEGENESIS — Scheda del personaggio",

  tabs: {
    play: "Gioco",
    combat: "Combattimento",
    character: "Personaggio",
    possessions: "Possedimenti",
    other: "Altro",
  },

  summary: { name: "Nome", money: "Draft", xp: "PE", cult: "Culto", updated: "Salvata", unnamed: "(senza nome)" },

  sections: {
    archetype: "Archetipo",
    origins: "Cultura · Concetto · Culto",
    attributes: "Attributi e Abilità",
    advantages: "Vantaggi",
    condition: "Condizione",
    combat: "Combattimento",
    arsenal: "Arsenale",
    possessions: "Possedimenti",
    profile: "Profilo",
    settings: "Impostazioni e dati",
  },

  fields: {
    name: "Nome", age: "Età", rank: "Rango", experience: "Esperienza",
    legacy: "Retaggio", sex: "Sesso", height: "Altezza", weight: "Peso",
    money: "Draft / Dinari", culture: "Cultura", concept: "Concetto", cult: "Culto",
    groupName: "Nome del gruppo", alignment: "Allineamento", constellation: "Costellazione",
    scarsValue: "Valore delle Cicatrici", infamy: "Infamia",
  },

  attrShort: { body: "COR", agility: "AGI", charisma: "CAR", intellect: "INT", psyche: "PSI", instinct: "IST" },

  attributes: {
    body: "Corpo", agility: "Agilità", charisma: "Carisma",
    intellect: "Intelletto", psyche: "Psiche", instinct: "Istinto",
  },

  skills: {
    athletics: "Atletica", brawl: "Lotta", force: "Forza", melee: "Mischia", stamina: "Resistenza", toughness: "Tenacia",
    crafting: "Artigianato", dexterity: "Destrezza", navigation: "Conduzione", mobility: "Mobilità", projectiles: "Balistica", stealth: "Furtività",
    arts: "Arti", conduct: "Condotta", expression: "Espressione", leadership: "Comando", negotiation: "Negoziazione", seduction: "Seduzione",
    artifactLore: "Erudizione", engineering: "Ingegneria", focus: "Concentrazione", legends: "Leggende", medicine: "Medicina", science: "Scienza",
    cunning: "Astuzia", deception: "Inganno", domination: "Dominazione", faith: "Fede", reaction: "Reattività", willpower: "Volontà",
    empathy: "Empatia", orienteering: "Orientamento", perception: "Percezione", primal: "Impulsività", survival: "Sopravvivenza", taming: "Doma",
  },

  cults: {
    Anabaptists: "Anabattisti", Anubians: "Anubiani", Apocalyptics: "Apocalittici", Chroniclers: "Cronisti",
    Clanners: "Clanner", Hellvetics: "Hellvetici", Jehammedans: "Jehammediani", Judges: "Giudici",
    Neolibyans: "Neolibici", Palers: "Pallidi", Scourgers: "Flagellatori", Scrappers: "Scrapper", Spitalians: "Spitaliani",
  },

  language: { label: "Lingua", it: "Italiano", en: "English" },

  backgrounds: {
    allies: "Alleati", authority: "Autorità", network: "Connessioni",
    renown: "Fama", resources: "Risorse", secrets: "Segreti",
  },

  blocks: {
    backgrounds: "Background", potentials: "Potenziali", scars: "Cicatrici",
    modifiers: "Modificatori", complications: "Complicazioni", counters: "Contatori", attacks: "Attacchi",
    weapons: "Armi", armor: "Armature", equipment: "Equipaggiamento", artifacts: "Artefatti",
    visuals: "Aspetto", portrait: "Ritratto", relationships: "Relazioni",
  },

  xp: {
    available: "Esperienza disponibile",
    freeEdit: "Modifica libera (senza PE)",
    hint: "Alzare un tratto costa PE, dopo una conferma (Katharsys p. 96). Attributi: nuovo valore × 10 se preferito (★), × 12 altrimenti. Abilità: nuovo valore × 4 se il loro Attributo è preferito, × 5 altrimenti. Potenziali: (somma di tutti i livelli dei Potenziali + 1) × 10. Abbassando, i PE vengono restituiti.",
    freeEditHint: "Modifica libera attiva: i pallini cambiano senza spendere PE. Serve per creare un personaggio o correggere errori; poi va disattivata.",
    preferred: "Attributo preferito (costa meno PE). Regola: Concentrazione → INT, AGI, PSI; Impulsività → COR, CAR, IST.",
    notEnough: "Esperienza insufficiente: servono {cost} PE, ne hai {xp}.",
    confirmRaise: "Alzare {name} da {from} a {to} per {cost} PE?\n(disponibili: {xp} PE)",
    confirmLower: "Abbassare {name} da {from} a {to} e recuperare {cost} PE?",
  },

  pixel: { go: "Scruta l'orizzonte" },

  wake: {
    off: "Schermo", on: "Schermo acceso",
    hint: "Tiene lo schermo acceso finché la pagina è aperta (si ferma se cambi app o lo spegni qui).",
  },
  growth: {
    off: "Crescita", on: "Crescita attiva",
    hint: "Modalità crescita: alza o abbassa attributi, abilità, Background e Potenziali (spende PE). Spenta durante il gioco, così niente cambia per sbaglio.",
    locked: "Attiva ✎ Crescita (in alto a destra) per cambiare i valori.",
  },
  attacks: {
    none: "Nessuna arma: aggiungile nell'Arsenale qui sotto.",
    unknown: "Arma non nel catalogo: scegli il nome dalla lista per avere i dadi.",
    noRoll: "Nessun tiro d'attacco (vedi il manuale).",
  },

  counters: { name: "Nome (es. batteria)", unit: "unità", value: "valore", max: "massimo (vuoto = senza limite)" },

  mods: {
    auto: "Dalla scheda (spunta per applicare)", all: "Tutte le azioni", noteOnly: "Solo nota", attributes: "Attributi",
    target: "Si applica a", amount: "Valore", unitLabel: "Unità", on: "Attivo", text: "Descrizione",
    level: "liv.", available: "Disponibili (spenti)",
    unit: { D: "D", I: "I", S: "S" },
    unitName: { D: "dadi", I: "Inneschi", S: "Successi" },
  },

  exclusive: "Esclude",
  pool: "Oltre 12D i dadi in più diventano successi automatici.",

  tracks: {
    ego: "Ego", spore: "Contaminazione della Spora", flesh: "Ferite Superficiali", trauma: "Trauma",
    recoverAll: "Recupera tutto", lost: "perse", left: "rimaste",
    traumaPenalty: "Malus Trauma",
    traumaRule: "Ogni casella di Trauma persa: −1D a tutte le azioni.",
    lose: "Perdi una casella", recover: "Recupera una casella",
  },

  derived: {
    initiative: "Iniziativa", initiativeHint: "PSI + Reattività",
    dodge: "Schivare", dodgeHint: "AGI + Mobilità",
    counterBrawl: "Contrattacco (Lotta)", counterBrawlHint: "COR + Lotta",
    counterMelee: "Contrattacco (Mischia)", counterMeleeHint: "COR + Mischia",
    activeDefense: "Difesa Attiva",
    encumbrance: "Ingombro", encumbranceHint: "trasportato / limite (COR + Forza)",
    armor: "Armatura", armorHint: "armatura indossata", armorNone: "Nessuna armatura",
    armorRule: "Un'armatura principale (la migliore). Un secondo capo sopra dà +1 solo se la principale vale 1–3 (Katharsys p. 104). Pelle di elefante: +1 per livello.",
    passiveBase: "Base 1",
    passive: "Difesa Passiva", passiveHint: "Base 1 + situazione",
    standing: "Attivo e in piedi +1", moved: "Mosso > 2 m +1",
    coverPartial: "Copertura parziale +1", coverComplete: "Copertura totale +4",
  },

  columns: {
    name: "Nome", handling: "Man.", distance: "Gittata", damage: "Danno", mag: "Car.",
    properties: "Qualità", enc: "Ing.", tech: "Tec.", slots: "Slot", armor: "Valore Armatura",
    activation: "Attivazione", operation: "Funzionamento", value: "Valore di stima",
    text: "", mod: "Mod.", level: "Livello",
  },

  encumbrance: {
    total: "Ingombro totale", limit: "limite (Corpo + Forza)", penalty: "Malus −{n}D.", limitShort: "Limite", rule: "−1D per ogni punto oltre il limite",
    note: "Armi + armature + equipaggiamento + zaino. −1D per ogni punto oltre il limite.",
  },

  backpack: {
    name: "Zaino",
    note: "Contiene fino a 3 oggetti, che contano Ing. 0. Togli la spunta se non lo porti.",
    empty: "(vuoto)",
  },

  buttons: {
    add: "+ Aggiungi", remove: "Rimuovi", exportJson: "Esporta JSON", importJson: "Importa JSON",
    loadExample: "Carica esempio (Bash)", reset: "Svuota scheda",
    uploadPortrait: "Scegli immagine", removePortrait: "Rimuovi immagine",
  },

  settings: {
    trackStyle: "Stile delle caselle perse", styleRed: "Riempite di rosso", styleCross: "Barrate (X)",
    storageNote: "Scheda locale: i dati si salvano solo in questo browser.",
    storageOnline: "Scheda online: si salva da sola nel tuo account, uguale su ogni dispositivo.",
    confirmReset: "Svuotare tutta la scheda? Non si può annullare (prima esportala, se serve).",
    confirmExample: "Sostituire la scheda attuale con il personaggio d'esempio?",
    importError: "Questo file non è una scheda valida.",
  },

  catalog: {
    open: "Apri il catalogo",
    title: "DEGENESIS — Catalogo",
    back: "← Torna alla scheda",
    intro: "Nomi e valori di gioco di Katharsys (capitolo \"Bazar\" e capitoli dei Culti). Descrizioni e regole sono nel manuale: vedi il numero di pagina (edizione italiana). Nella scheda, scrivi o scegli un nome in Arsenale, Possedimenti o Potenziali e le altre colonne si compilano da sole.",
    search: "Cerca", cult: "Culto", allCults: "Tutti i Culti", common: "Comune", noCult: "Nessun Culto",
    prerequisite: "Prerequisito", page: "Pagina", group: "Tipo", caliber: "Calibro",
    effect: "Effetto", value: "Valore", res: "Ris.",
    weapons: "Armi", armor: "Armature e scudi", items: "Oggetti", potentials: "Potenziali",
    potentialsNote: "I Potenziali comuni li può imparare chiunque; gli altri solo i membri di quel Culto. Nel manuale i Clanner non hanno Potenziali di Culto.",
    empty: "Nessun risultato.",
  },

  home: {
    title: "DEGENESIS — Personaggi",
    characters: "Personaggi",
    loginTitle: "Accedi",
    email: "Email", password: "Password", login: "Accedi", logout: "Esci",
    loginError: "Accesso non riuscito: controlla email e password.",
    loggedAs: "Accesso come",
    noAccount: "Gli account li crea l'amministratore: chiedigli il tuo.",
    mine: "I miei personaggi", ofGroups: "Personaggi dei miei gruppi (master)",
    none: "Ancora nessun personaggio.",
    noGroup: "Nessun gruppo", group: "Gruppo", updated: "Modificato", master: "master",
    open: "Apri", duplicate: "Duplica", delete: "Elimina",
    newCharacter: "Nuovo personaggio", newIn: "nel gruppo",
    importJson: "Importa JSON", importLocal: "Carica la scheda salvata in questo browser",
    exportAll: "Esporta tutto (JSON)",
    copySuffix: "(copia)",
    confirmDelete: "Eliminare definitivamente \"{name}\"? Non si può annullare (prima esportalo, se serve).",
    changePassword: "Cambia password", newPassword: "Nuova password (almeno 8 caratteri)",
    passwordChanged: "Password cambiata.", passwordShort: "La password deve avere almeno 8 caratteri.",
    error: "Qualcosa è andato storto: {msg}",
    loadError: "Questo personaggio non si può aprire: non esiste o non hai accesso. Se non si gioca da un po', il database potrebbe essere in pausa (l'amministratore può riattivarlo).",
    paused: "Il database non risponde: potrebbe essere in pausa dopo un periodo di inattività. L'amministratore può riattivarlo dalla dashboard di Supabase.",
    localMode: "Questa copia del sito non ha un database online configurato: la scheda si salva solo in questo browser.",
    openLocal: "Apri la scheda locale",
  },

  saved: "Salvata",
  saveError: "Non salvata: nuovo tentativo…",
};
