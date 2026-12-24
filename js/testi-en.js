// Interface labels in English. js/testi-it.js has the same keys in Italian;
// js/lingua.js picks one (missing keys fall back to English).
const TEXT_EN = {
  appTitle: "DEGENESIS — Character Sheet",

  tabs: {
    play: "Play",
    combat: "Combat",
    character: "Character",
    possessions: "Possessions",
    other: "Other",
  },

  summary: { name: "Name", money: "Drafts", xp: "XP", cult: "Cult", updated: "Saved", unnamed: "(no name)" },

  sections: {
    archetype: "Archetype",
    origins: "Culture · Concept · Cult",
    attributes: "Attributes & Skills",
    advantages: "Advantages",
    condition: "Condition",
    combat: "Combat",
    arsenal: "Arsenal",
    possessions: "Possessions",
    profile: "Profile",
    settings: "Settings & data",
  },

  fields: {
    name: "Name", age: "Age", rank: "Rank", experience: "Experience",
    legacy: "Legacy", sex: "Sex", height: "Height", weight: "Weight",
    money: "Drafts / Dinars", culture: "Culture", concept: "Concept", cult: "Cult",
    groupName: "Group name", alignment: "Alignment", constellation: "Constellation",
    scarsValue: "Scars value", infamy: "Infamy",
  },

  attrShort: { body: "BOD", agility: "AGI", charisma: "CHA", intellect: "INT", psyche: "PSY", instinct: "INS" },

  attributes: {
    body: "Body", agility: "Agility", charisma: "Charisma",
    intellect: "Intellect", psyche: "Psyche", instinct: "Instinct",
  },

  skills: {
    athletics: "Athletics", brawl: "Brawl", force: "Force", melee: "Melee", stamina: "Stamina", toughness: "Toughness",
    crafting: "Crafting", dexterity: "Dexterity", navigation: "Navigation", mobility: "Mobility", projectiles: "Projectiles", stealth: "Stealth",
    arts: "Arts", conduct: "Conduct", expression: "Expression", leadership: "Leadership", negotiation: "Negotiation", seduction: "Seduction",
    artifactLore: "Artifact Lore", engineering: "Engineering", focus: "Focus", legends: "Legends", medicine: "Medicine", science: "Science",
    cunning: "Cunning", deception: "Deception", domination: "Domination", faith: "Faith", reaction: "Reaction", willpower: "Willpower",
    empathy: "Empathy", orienteering: "Orienteering", perception: "Perception", primal: "Primal", survival: "Survival", taming: "Taming",
  },

  cults: {
    Anabaptists: "Anabaptists", Anubians: "Anubians", Apocalyptics: "Apocalyptics", Chroniclers: "Chroniclers",
    Clanners: "Clanners", Hellvetics: "Hellvetics", Jehammedans: "Jehammedans", Judges: "Judges",
    Neolibyans: "Neolibyans", Palers: "Palers", Scourgers: "Scourgers", Scrappers: "Scrappers", Spitalians: "Spitalians",
  },

  language: { label: "Language", it: "Italiano", en: "English" },

  backgrounds: {
    allies: "Allies", authority: "Authority", network: "Network",
    renown: "Renown", resources: "Resources", secrets: "Secrets",
  },

  blocks: {
    backgrounds: "Backgrounds", potentials: "Potentials", scars: "Scars",
    modifiers: "Modifiers", complications: "Complications", counters: "Counters", attacks: "Attacks",
    weapons: "Weapons", armor: "Armor", equipment: "Equipment", artifacts: "Artifacts",
    visuals: "Visuals", portrait: "Portrait", relationships: "Relationships",
  },

  xp: {
    available: "Experience available",
    freeEdit: "Free editing (no XP)",
    hint: "Raising a trait spends XP after confirmation (Katharsys p. 102). Attributes: new level × 10 if preferred (★), × 12 otherwise. Skills: new level × 4 if their attribute is preferred, × 5 otherwise. Potentials: (all potential levels + 1) × 10. Lowering refunds the XP.",
    freeEditHint: "Free editing is on: pips change without spending XP. Use it to create a character or fix mistakes, then turn it off.",
    preferred: "Preferred attribute (cheaper XP). Rules: Focus → INT, AGI, PSY; Primal → BOD, CHA, INS.",
    notEnough: "Not enough experience: {cost} XP needed, {xp} XP available.",
    confirmRaise: "Raise {name} from {from} to {to} for {cost} XP?\n(available: {xp} XP)",
    confirmLower: "Lower {name} from {from} to {to} and refund {cost} XP?",
  },

  pixel: { go: "Scan the horizon" },

  wake: {
    off: "Screen", on: "Screen on",
    hint: "Keeps the screen on while this page is open (it switches off again if you change app or turn it off here).",
  },
  growth: {
    off: "Advance", on: "Advancing",
    hint: "Advance mode: raise or lower attributes, skills, Backgrounds and Potentials (spends XP). Off during play, so nothing changes by mistake.",
    locked: "Turn on ✎ Advance (top right) to change the values.",
  },
  attacks: {
    none: "No weapons: add them in the Arsenal below.",
    unknown: "Weapon not in the catalog: pick the name from the list to get the dice.",
    noRoll: "No attack roll (see the book).",
  },

  counters: { name: "Name (e.g. battery)", unit: "unit", value: "value", max: "maximum (empty = no limit)" },

  mods: {
    auto: "From the sheet (tick to apply)", all: "All actions", noteOnly: "Note only", attributes: "Attributes",
    target: "Applies to", amount: "Value", unitLabel: "Unit", on: "Active", text: "Description",
    level: "lv.", available: "Available (off)",
    unit: { D: "D", I: "T", S: "S" },
    unitName: { D: "dice", I: "Triggers", S: "Successes" },
  },

  exclusive: "Excludes",
  pool: "Over 12D the excess becomes automatic successes.",

  tracks: {
    ego: "Ego", spore: "Spore Infestations", flesh: "Fleshwounds", trauma: "Trauma",
    recoverAll: "Recover all", lost: "lost", left: "left",
    traumaPenalty: "Trauma penalty",
    traumaRule: "Each lost Trauma box: −1D to all actions.",
    lose: "Lose one", recover: "Recover one",
  },

  derived: {
    initiative: "Initiative", initiativeHint: "PSY + Reaction",
    dodge: "Dodge", dodgeHint: "AGI + Mobility",
    counterBrawl: "Counter (Brawl)", counterBrawlHint: "BOD + Brawl",
    counterMelee: "Counter (Melee)", counterMeleeHint: "BOD + Melee",
    activeDefense: "Active defense",
    encumbrance: "Encumbrance", encumbranceHint: "carried / limit (BOD + Force)",
    armor: "Armor", armorHint: "worn armor", armorNone: "No armor",
    armorRule: "One main armor (the best). A second piece over it gives +1 only if the main armor is 1–3 (Katharsys p. 110). Elephant Skin: +1 per level.",
    passiveBase: "Base 1",
    passive: "Passive defense", passiveHint: "Base 1 + situation",
    standing: "Active & standing +1", moved: "Moved > 2 m +1",
    coverPartial: "Partial cover +1", coverComplete: "Complete cover +4",
  },

  columns: {
    name: "Name", handling: "Handling", distance: "Distance", damage: "Damage", mag: "Mag",
    properties: "Properties", enc: "Enc.", tech: "Tech", slots: "Slots", armor: "Armor value",
    activation: "Activation", operation: "Operation", value: "Appraisal value",
    text: "", mod: "Mod.", level: "Level",
  },

  encumbrance: {
    total: "Total encumbrance", limit: "limit (Body + Force)", penalty: "Penalty −{n}D.", limitShort: "Limit", rule: "−1D per point over the limit",
    note: "Weapons + armor + equipment + backpack. −1D per point over the limit.",
  },

  backpack: {
    name: "Backpack",
    note: "Holds up to 3 items: they count Enc 0. Untick if you don't carry it.",
    empty: "(empty)",
  },

  buttons: {
    add: "+ Add", remove: "Remove", exportJson: "Export JSON", importJson: "Import JSON",
    loadExample: "Load example (Bash)", reset: "Empty sheet",
    uploadPortrait: "Choose image", removePortrait: "Remove image",
  },

  settings: {
    trackStyle: "Lost boxes style", styleRed: "Red fill", styleCross: "Crossed (X)",
    storageNote: "Local sheet: data is saved only in this browser.",
    storageOnline: "Online sheet: saved automatically to your account, the same on every device.",
    confirmReset: "Empty the whole sheet? This cannot be undone (export first if needed).",
    confirmExample: "Replace the current sheet with the example character?",
    importError: "This file is not a valid character sheet.",
  },

  catalog: {
    open: "Open the catalog",
    title: "DEGENESIS — Catalog",
    back: "← Back to the sheet",
    intro: "Names and game values from Katharsys (chapter \"Bazaar\" and the Cult chapters). Descriptions and rules are in the book: see the page number. On the sheet, type or pick a name in Arsenal, Possessions or Potentials and the other columns fill in.",
    search: "Search", cult: "Cult", allCults: "All Cults", common: "Common", noCult: "No Cult",
    prerequisite: "Prerequisite", page: "Page", group: "Type", caliber: "Caliber",
    effect: "Effect", value: "Value", res: "Res.",
    weapons: "Weapons", armor: "Armor & shields", items: "Items", potentials: "Potentials",
    potentialsNote: "Everyone can learn the common Potentials; the others only members of that Cult. Clanners have no Cult Potentials in the book.",
    empty: "Nothing found.",
  },

  home: {
    title: "DEGENESIS — Characters",
    characters: "Characters",
    loginTitle: "Log in",
    email: "Email", password: "Password", login: "Log in", logout: "Log out",
    loginError: "Login failed: check email and password.",
    loggedAs: "Logged in as",
    noAccount: "Accounts are created by the administrator: ask them for yours.",
    mine: "My characters", ofGroups: "Characters of my groups (master)",
    none: "No characters yet.",
    noGroup: "No group", group: "Group", updated: "Updated", master: "master",
    open: "Open", duplicate: "Duplicate", delete: "Delete",
    newCharacter: "New character", newIn: "in group",
    importJson: "Import JSON", importLocal: "Upload the sheet saved in this browser",
    exportAll: "Export all (JSON)",
    copySuffix: "(copy)",
    confirmDelete: "Delete \"{name}\" for good? This cannot be undone (export first if needed).",
    changePassword: "Change password", newPassword: "New password (at least 8 characters)",
    passwordChanged: "Password changed.", passwordShort: "The password must be at least 8 characters.",
    error: "Something went wrong: {msg}",
    loadError: "This character cannot be opened: it does not exist or you have no access. If the game has been idle for a while, the database may be paused (the administrator can restore it).",
    paused: "The database does not answer: it may be paused after a period of inactivity. The administrator can restore it from the Supabase dashboard.",
    localMode: "This copy of the site has no online database configured: the sheet is saved only in this browser.",
    openLocal: "Open the local sheet",
  },

  saved: "Saved",
  saveError: "Not saved: retrying…",
};
