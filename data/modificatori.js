// Automatic modifiers: when a Potential, armor or item with one of these English
// names is on the sheet, its bonus appears in the Modifiers box and in the dice pools.
// Only simple, clear effects are listed; everything else stays manual.
//   to:       targets: "all", "attr:<attribute>", "skill:<skill>" (keys of the sheet)
//   n, unit:  amount and unit: D = dice, I = Triggers, S = automatic Successes
//   perLevel: multiplied by the Potential's level
//   off:      situational: listed but off until the player switches it on
//   note:     short note of when it applies (our own words); items fall back to the
//             catalog `effect` note
var CATALOG = window.CATALOG || {};

CATALOG.mods = {
  // Potentials
  "Fractal Memory": [{ to: ["attr:intellect"], n: 1, unit: "I", perLevel: true }],
  "Elephant Skin": [{ to: ["skill:seduction"], n: -1, unit: "D", perLevel: true }],

  // Armor
  "Chroniclers' suit": [{ to: ["attr:charisma"], n: 1, unit: "D", off: true,
    note: { en: "First Impression: social interactions with strangers, first approach only", it: "Prima Impressione: interazioni sociali con sconosciuti, solo al primo approccio" } }],

  // Items: tools work only while used, so they start off.
  "Fishing gear": [{ to: ["skill:survival"], n: 1, unit: "D", off: true }],
  "Regional map": [{ to: ["skill:orienteering"], n: 1, unit: "D", off: true }],
  "Compass": [{ to: ["skill:orienteering"], n: 1, unit: "D", off: true }],
  "Astrolabe": [{ to: ["skill:orienteering"], n: 1, unit: "D", off: true }],
  "Pathfinder": [{ to: ["skill:orienteering"], n: 4, unit: "D", off: true }],
  "RG Atlas": [{ to: ["skill:orienteering"], n: 2, unit: "D", off: true }],
  "Binocular": [{ to: ["skill:perception"], n: 4, unit: "D", off: true }],
  "Stream drones + display": [{ to: ["skill:perception"], n: 1, unit: "D", off: true }],
  "Climbing harness": [{ to: ["skill:athletics"], n: 1, unit: "D", off: true }],
  "Camo paint": [{ to: ["skill:stealth"], n: 2, unit: "D", off: true }],
  "Periscope": [{ to: ["skill:stealth"], n: 2, unit: "D", off: true }],
  "Key ring": [{ to: ["skill:dexterity"], n: 1, unit: "D", off: true }],
  "Sesamite": [{ to: ["skill:dexterity"], n: 3, unit: "D", off: true }],
  "Pneumatic metal shears": [{ to: ["skill:force"], n: 4, unit: "D", off: true }],
  "Arbiter": [{ to: ["skill:artifactLore"], n: 2, unit: "D", off: true }],
  "Balancer: pocket calculator": [{ to: ["skill:engineering"], n: 4, unit: "D", off: true }],
  "Portable Uplink": [{ to: ["skill:legends"], n: 2, unit: "D", off: true }, { to: ["skill:engineering"], n: 1, unit: "D", off: true }],
  "Field kit": [{ to: ["skill:medicine"], n: 2, unit: "D", off: true }],
  "Healing herbs": [{ to: ["skill:medicine"], n: 1, unit: "D", off: true }],
  "Crucible": [{ to: ["skill:science"], n: 1, unit: "D", off: true }],
  "Codex, Special Edition": [{ to: ["skill:expression"], n: 2, unit: "D", off: true }],
  "Clan tattoos": [{ to: ["skill:faith", "skill:willpower"], n: 1, unit: "D", off: true }],
  "Body paint": [{ to: ["skill:faith", "skill:willpower"], n: 2, unit: "D", off: true }],
  "Scourger mask": [{ to: ["skill:faith", "skill:willpower"], n: 2, unit: "D", off: true }],
  "Grim sun": [{ to: ["skill:faith", "skill:willpower"], n: 1, unit: "D", off: true }],
  "Apocalyptic Tarot": [{ to: ["skill:leadership"], n: 1, unit: "D", off: true }],
  "Anubis mask": [{ to: ["attr:charisma"], n: 1, unit: "D", off: true }],
  "Soul stones": [{ to: ["attr:charisma"], n: 1, unit: "D", off: true }],
  "Jehammed's Teachings": [{ to: ["attr:charisma"], n: 2, unit: "D", off: true }],
  "Jehammed's Will / Aries's Blessing": [{ to: ["attr:charisma"], n: 4, unit: "D", off: true }],
};
