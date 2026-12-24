// Character sheet logic: tabs, pips, experience, tracks, lists, autosave.
// Security rule: user text is only ever written with .value / .textContent, never innerHTML.
"use strict";

/* ---------- Game structure ---------- */

const ATTRIBUTES = [
  { key: "body", skills: ["athletics", "brawl", "force", "melee", "stamina", "toughness"] },
  { key: "agility", skills: ["crafting", "dexterity", "navigation", "mobility", "projectiles", "stealth"] },
  { key: "charisma", skills: ["arts", "conduct", "expression", "leadership", "negotiation", "seduction"] },
  { key: "intellect", skills: ["artifactLore", "engineering", "focus", "legends", "medicine", "science"] },
  { key: "psyche", skills: ["cunning", "deception", "domination", "faith", "reaction", "willpower"] },
  { key: "instinct", skills: ["empathy", "orienteering", "perception", "primal", "survival", "taming"] },
];
const BACKGROUNDS = ["allies", "authority", "network", "renown", "resources", "secrets"];
// Mutually exclusive skills: having points in one locks the other.
const EXCLUSIVE = { focus: "primal", primal: "focus", faith: "willpower", willpower: "faith" };
const CULTURES = ["Africa", "Balkhan", "Borca", "Franka", "Hybrispania", "Pollen", "Purgare"];
const CULTS = ["Anabaptists", "Anubians", "Apocalyptics", "Chroniclers", "Clanners", "Hellvetics",
  "Jehammedans", "Judges", "Neolibyans", "Palers", "Scourgers", "Scrappers", "Spitalians"];
const MAX_DICE = 12;
const TRAIT_MAX = 6; // rules: attributes 1–6, skills 0–6

// Track maximums (Rules summary, Degenesis Rebirth).
// `max` = boxes the character has; `cap` = boxes drawn, like the printed sheet (the rest stay white).
const TRACKS = [
  { key: "ego", max: (a, s) => 2 * (s.primal > 0 ? a.instinct + s.primal : a.intellect + s.focus), cap: 4 * TRAIT_MAX },
  { key: "spore", max: (a, s) => 2 * (a.psyche + Math.max(s.faith, s.willpower)), cap: 4 * TRAIT_MAX },
  { key: "flesh", max: (a, s) => 2 * (a.body + s.toughness), cap: 4 * TRAIT_MAX },
  { key: "trauma", max: (a) => a.body + a.psyche, cap: 2 * TRAIT_MAX },
];

// Dice pools shown in the condition panel.
const DERIVED = [
  { key: "initiative", attr: "psyche", skill: "reaction" },
  { key: "dodge", attr: "agility", skill: "mobility", group: "activeDefense" },
  { key: "counterBrawl", attr: "body", skill: "brawl", group: "activeDefense" },
  { key: "counterMelee", attr: "body", skill: "melee", group: "activeDefense" },
];

// Editable lists. `cols` = desktop grid template.
const LISTS = {
  potentials: { path: "potentials", cols: "1fr auto", fields: ["name"], pips: { key: "level", max: 3 }, header: false, catalog: "potentials" },
  complications: { path: "condition.complications", cols: "1fr", fields: ["text"], header: false },
  weapons: {
    path: "weapons",
    cols: "minmax(8rem,2fr) 4.5rem minmax(5rem,1fr) 5rem 3.5rem minmax(8rem,2fr) 3.5rem 3.5rem 3.5rem",
    fields: ["name", "handling", "distance", "damage", "mag", "properties", "enc", "tech", "slots"],
    numeric: ["enc"],
    catalog: "weapons",
  },
  armor: {
    path: "armor",
    cols: "minmax(8rem,2fr) 6rem minmax(8rem,3fr) 3.5rem 3.5rem 3.5rem",
    fields: ["name", "armor", "properties", "enc", "tech", "slots"],
    numeric: ["enc"],
    catalog: "armor",
  },
  equipment: { path: "equipment", cols: "1fr 4rem", fields: ["name", "enc"], numeric: ["enc"], catalog: "items" },
  artifacts: { path: "artifacts", cols: "minmax(8rem,2fr) minmax(6rem,1fr) minmax(8rem,2fr) 7rem", fields: ["name", "activation", "operation", "value"] },
  visuals: { path: "other.visuals", cols: "1fr", fields: ["text"], header: false },
  relationships: { path: "other.relationships", cols: "1fr 4rem", fields: ["name", "mod"] },
};

/* ---------- State ---------- */

function blankSheet() {
  const attributes = {}, skills = {}, backgrounds = {};
  ATTRIBUTES.forEach((a) => { attributes[a.key] = 1; a.skills.forEach((s) => { skills[s] = 0; }); });
  BACKGROUNDS.forEach((b) => { backgrounds[b] = 0; });
  return {
    archetype: { name: "", age: "", rank: "", experience: "", legacy: "", sex: "", height: "", weight: "", money: "", culture: "", concept: "", cult: "" },
    attributes, skills, backgrounds,
    preferred: Object.fromEntries(ATTRIBUTES.map((a) => [a.key, false])),
    potentials: [],
    scars: { groupName: "", alignment: "", constellation: "", scarsValue: "", infamy: 0 },
    condition: {
      lost: { ego: 0, spore: 0, flesh: 0, trauma: 0 },
      passive: { standing: true, moved: false, cover: "" }, // active and standing: the usual case
      // modifiers: { text, target, amount, unit, on }; autoFlip: automatic ones switched from their default
      modifiers: [], autoFlip: [], complications: [],
      // free counters: { name, unit, value, max } (max empty = no limit)
      counters: [],
    },
    weapons: [], armor: [], equipment: [], artifacts: [],
    // The backpack: Enc 1, holds up to 3 items that weigh nothing.
    backpack: { carried: true, slots: ["", "", ""] },
    other: { visuals: [], relationships: [], portrait: "" },
    // Free editing: pips change without spending XP (new character, corrections).
    config: { freeEdit: false },
  };
}

// Fill missing keys from defaults so older saves keep working.
function withDefaults(defaults, data) {
  if (Array.isArray(defaults)) return Array.isArray(data) ? data : defaults;
  if (defaults && typeof defaults === "object") {
    const out = {};
    const src = data && typeof data === "object" && !Array.isArray(data) ? data : {};
    Object.keys(defaults).forEach((k) => { out[k] = withDefaults(defaults[k], src[k]); });
    return out;
  }
  if (data === undefined || data === null) return defaults;
  if (typeof defaults === "boolean") return Boolean(data);
  return typeof defaults === "number" ? (Number(data) || 0) : String(data);
}

let state = blankSheet();
const settings = Object.assign({ trackStyle: "red", lastTab: "play", growth: false, wake: false }, DB.loadSettings());

const t = (path) => path.split(".").reduce((o, k) => (o == null ? o : o[k]), TEXT) ?? path;
const getPath = (obj, path) => path.split(".").reduce((o, k) => o[k], obj);
function setPath(obj, path, value) {
  const keys = path.split(".");
  const last = keys.pop();
  keys.reduce((o, k) => o[k], obj)[last] = value;
}
const num = (v) => { const n = parseInt(v, 10); return Number.isFinite(n) ? n : 0; };

function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  Object.entries(props).forEach(([k, v]) => {
    if (k === "class") node.className = v;
    else if (k === "text") node.textContent = v;
    else if (k.startsWith("on")) node.addEventListener(k.slice(2), v);
    else if (k === "style") Object.entries(v).forEach(([p, val]) => node.style.setProperty(p, val));
    else if (v === true) node.setAttribute(k, "");
    else if (v !== false && v != null) node.setAttribute(k, v);
  });
  children.flat().forEach((c) => c != null && node.append(c));
  return node;
}

/* ---------- Info tooltips (mouse: hover; touch: tap) ---------- */

// Mark an element as having an explanation. Returns props for el().
const tipProps = (text, cls = "has-tip") => (text ? { "data-tip": text, tabindex: "0", class: cls } : {});

function setupTips() {
  const box = el("div", { class: "tip", role: "tooltip", id: "tip" });
  box.hidden = true;
  document.body.append(box);
  let current = null;
  let pointer = "mouse";
  const hide = () => { current = null; box.hidden = true; };
  const show = (target) => {
    current = target;
    box.textContent = target.dataset.tip;
    box.hidden = false;
    const r = target.getBoundingClientRect();
    const w = box.offsetWidth, h = box.offsetHeight, m = 6;
    const left = Math.min(Math.max(m, r.left + r.width / 2 - w / 2), window.innerWidth - w - m);
    const below = r.bottom + m + h < window.innerHeight;
    box.style.left = `${left}px`;
    box.style.top = `${below ? r.bottom + m : Math.max(m, r.top - h - m)}px`;
  };
  const targetOf = (e) => e.target.closest && e.target.closest("[data-tip]");
  document.addEventListener("pointerdown", (e) => { pointer = e.pointerType || "mouse"; });
  document.addEventListener("pointerover", (e) => {
    if (e.pointerType !== "mouse") return;
    const tg = targetOf(e);
    if (tg) show(tg); else if (current) hide();
  });
  // Touch / pen: a tap opens, a second tap or a tap elsewhere closes.
  document.addEventListener("click", (e) => {
    if (pointer === "mouse") return;
    const tg = targetOf(e);
    if (tg && tg !== current) show(tg); else hide();
  });
  document.addEventListener("focusin", (e) => { const tg = targetOf(e); if (tg) show(tg); });
  document.addEventListener("focusout", () => hide());
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") hide(); });
  window.addEventListener("scroll", hide, { passive: true });
  window.addEventListener("resize", hide);
}

/* ---------- Saving ---------- */

// Online (scheda.html?id=…): the character row on Supabase. Otherwise: this browser only.
const characterId = new URLSearchParams(location.search).get("id");
const onlineSheet = Boolean(characterId && DB.online);

let saveTimer = null;
let unsaved = false; // changes not yet stored (pending or failed)
let lastSaved = null; // ISO time of the last stored version, shown in the top bar
function save() {
  unsaved = true;
  clearTimeout(saveTimer);
  saveTimer = setTimeout(storeNow, 600);
}
async function storeNow() {
  try {
    if (onlineSheet) lastSaved = (await DB.saveCharacter(characterId, state)).aggiornato_il;
    else if (await DB.saveLocal(state)) lastSaved = new Date().toISOString();
    else throw new Error("localStorage");
    unsaved = false;
    renderSummary();
    flashToast(t("saved"));
  } catch (err) {
    console.error(err);
    // Keep the changes in memory and try again shortly.
    flashToast(t("saveError"), true);
    clearTimeout(saveTimer);
    saveTimer = setTimeout(storeNow, 10000);
  }
}
window.addEventListener("beforeunload", (e) => { if (unsaved) { e.preventDefault(); e.returnValue = ""; } });

function flashToast(text, isError = false) {
  const toast = document.getElementById("toast");
  toast.textContent = text;
  toast.classList.toggle("error", isError);
  toast.classList.add("show");
  clearTimeout(flashToast.timer);
  flashToast.timer = setTimeout(() => toast.classList.remove("show"), isError ? 4000 : 900);
}

/* ---------- Pips ---------- */

// Row of diamond pips. Clicking pip n sets value n; clicking the last filled one lowers by one.
function pips({ value, max = 6, min = 0, limit = max, disabled = false, label, onSet, tip }) {
  const wrap = el("div", { class: "pips" + (disabled ? " is-disabled" : ""), role: "group", "aria-label": label });
  for (let i = 1; i <= max; i++) {
    wrap.append(el("button", {
      type: "button",
      class: "pip" + (i <= value ? " on" : "") + (i > limit ? " over" : ""),
      "aria-label": `${label} ${i}`,
      "aria-pressed": String(i <= value),
      title: tip ? tip(i) : null,
      disabled: disabled || i > limit,
      onclick: () => {
        if (!settings.growth) { flashToast(t("growth.locked")); return; }
        onSet(Math.max(min, i === value ? i - 1 : i));
      },
    }));
  }
  return wrap;
}

/* ---------- Tabs & summary ---------- */

function renderTabs() {
  const nav = document.getElementById("tabs");
  nav.replaceChildren(...Object.keys(TEXT.tabs).map((key) =>
    el("button", { type: "button", role: "tab", class: "tab", "data-tab": key, text: t(`tabs.${key}`), onclick: () => showTab(key) })),
    el("button", { type: "button", class: "pixel-go", id: "pixel-go", hidden: "", title: t("pixel.go"), "aria-label": t("pixel.go"), text: "✧" }),
    el("canvas", { class: "pixel-strip", id: "pixel-strip", "aria-hidden": "true" }),
    el("span", { class: "top-tools" },
      "wakeLock" in navigator ? el("button", { type: "button", class: "top-toggle wake-toggle", id: "wake-toggle", title: t("wake.hint"), onclick: () => setWake(!settings.wake) }) : null,
      el("button", { type: "button", class: "top-toggle growth-toggle", id: "growth-toggle", title: t("growth.hint"), onclick: () => setGrowth(!settings.growth) })));
  setGrowth(settings.growth, false);
  setupWake();
  // A link like scheda.html#combat opens that tab directly; otherwise the last one used.
  // Older tab names (before the 2026-12 reorganization) still work.
  const OLD_TABS = { archetype: "character", stats: "play", arsenal: "combat" };
  const pick = (k) => (TEXT.tabs[k] ? k : OLD_TABS[k]);
  showTab(pick(location.hash.slice(1)) || pick(settings.lastTab) || "play");
}

// Screen always on (Screen Wake Lock API): https pages only, saved per browser.
// The browser drops the lock when the page is hidden; it is asked again on return.
let wakeLock = null;
async function requestWake() {
  if (!settings.wake || wakeLock || document.visibilityState !== "visible") return;
  try {
    wakeLock = await navigator.wakeLock.request("screen");
    wakeLock.addEventListener("release", () => { wakeLock = null; paintWake(); });
  } catch { wakeLock = null; } // some browsers want a tap first: retried on the next one
  paintWake();
}
function paintWake() {
  const b = document.getElementById("wake-toggle");
  if (!b) return;
  const on = settings.wake && Boolean(wakeLock);
  b.replaceChildren("☀", el("span", { class: "top-label", text: ` ${t(settings.wake ? "wake.on" : "wake.off")}` }));
  b.setAttribute("aria-label", t(settings.wake ? "wake.on" : "wake.off"));
  b.classList.toggle("on", on);
  b.classList.toggle("waiting", settings.wake && !wakeLock);
  b.setAttribute("aria-pressed", String(settings.wake));
}
function setWake(on) {
  settings.wake = on;
  DB.saveSettings(settings);
  if (on) requestWake(); else if (wakeLock) wakeLock.release().catch(() => {});
  paintWake();
}
function setupWake() {
  if (!("wakeLock" in navigator)) return;
  document.addEventListener("visibilitychange", requestWake);
  document.addEventListener("pointerdown", requestWake);
  requestWake();
  paintWake();
}

// Growth mode: pips (attributes, skills, Backgrounds, Potentials) change only when it is on,
// so they are not touched by mistake during play; the experience box shows only then.
function setGrowth(on, save = true) {
  settings.growth = on;
  document.body.classList.toggle("growth", on);
  const b = document.getElementById("growth-toggle");
  if (b) {
    b.replaceChildren("✎", el("span", { class: "top-label", text: ` ${t(on ? "growth.on" : "growth.off")}` }));
    b.setAttribute("aria-label", t(on ? "growth.on" : "growth.off"));
    b.setAttribute("aria-pressed", String(on));
    b.classList.toggle("on", on);
  }
  if (save) DB.saveSettings(settings);
}
function showTab(key) {
  document.querySelectorAll(".panel").forEach((p) => { p.hidden = p.id !== `tab-${key}`; });
  document.querySelectorAll(".tab").forEach((b) => {
    const active = b.dataset.tab === key;
    b.classList.toggle("active", active);
    b.setAttribute("aria-selected", String(active));
    if (active) b.scrollIntoView({ block: "nearest", inline: "nearest" });
  });
  settings.lastTab = key;
  DB.saveSettings(settings);
  window.scrollTo({ top: 0 });
}

function renderSummary() {
  const a = state.archetype;
  const item = (label, value, cls) => el("span", { class: "sum-item " + (cls || "") },
    el("span", { class: "sum-label", text: label }), el("span", { class: "sum-value", text: value || "—" }));
  document.getElementById("summary").replaceChildren(...[
    onlineSheet ? el("a", { class: "sum-home", href: "index.html", text: `← ${t("home.characters")}` }) : null,
    item(t("summary.name"), a.name || t("summary.unnamed"), "sum-name"),
    item(t("summary.cult"), cultName(cultKey(a.cult))),
    item(t("summary.money"), a.money),
    item(t("summary.xp"), String(num(a.experience))),
    lastSaved ? item(t("summary.updated"), new Date(lastSaved).toLocaleString(undefined, { dateStyle: "short", timeStyle: "short" }), "sum-updated") : null,
  ].filter(Boolean));
}

/* ---------- Experience (Katharsys p. 102–103) ---------- */

// Raising one level costs: new level × factor. Preferred attributes ×10 (others ×12),
// skills of a preferred attribute ×4 (others ×5).
// Potentials: every new level costs (sum of all potential levels + 1) × 10, new potentials included.
const XP_FACTOR = {
  attribute: (pref) => (pref ? 10 : 12),
  skill: (pref) => (pref ? 4 : 5),
};
const SKILL_ATTRIBUTE = {};
ATTRIBUTES.forEach((a) => a.skills.forEach((s) => { SKILL_ATTRIBUTE[s] = a.key; }));

const xpAvailable = () => num(state.archetype.experience);
const freeEdit = () => state.config.freeEdit;
const potentialLevels = () => state.potentials.reduce((s, p) => s + num(p.level), 0);

// Cost of going from level `from` to level `to` (to > from).
function traitCost(factor, from, to) {
  let cost = 0;
  for (let l = from + 1; l <= to; l++) cost += l * factor;
  return cost;
}
function potentialCost(totalLevels, steps) {
  let cost = 0;
  for (let i = 1; i <= steps; i++) cost += (totalLevels + i) * 10;
  return cost;
}
// Highest level reachable with the XP available (lowering is always allowed).
function affordableLevel(current, max, costTo) {
  if (freeEdit()) return max;
  let level = current;
  while (level < max && costTo(level + 1) <= xpAvailable()) level++;
  return level;
}

// Apply a change to a trait, asking confirmation and moving XP. Returns true if applied.
function spendXp(label, from, to, costTo) {
  if (to === from) return false;
  if (freeEdit()) return true;
  const xp = xpAvailable();
  if (to > from) {
    const cost = costTo(to);
    if (cost > xp) { alert(t("xp.notEnough").replace("{cost}", cost).replace("{xp}", xp)); return false; }
    const msg = t("xp.confirmRaise").replace("{name}", label).replace("{from}", from).replace("{to}", to)
      .replace("{cost}", cost).replace("{xp}", xp);
    if (!confirm(msg)) return false;
    state.archetype.experience = String(xp - cost);
  } else {
    const refund = costTo.refund(from, to);
    const msg = t("xp.confirmLower").replace("{name}", label).replace("{from}", from).replace("{to}", to).replace("{cost}", refund);
    if (!confirm(msg)) return false;
    state.archetype.experience = String(xp + refund);
  }
  return true;
}
// costTo(level): XP to go from `current` up to `level`; costTo.refund(from, to): XP given back when lowering.
function traitCostFns(factor, current) {
  const costTo = (level) => traitCost(factor, current, level);
  costTo.refund = (from, to) => traitCost(factor, to, from);
  return costTo;
}

function renderXp() {
  document.getElementById("xp").replaceChildren(
    el("label", { class: "xp-field" },
      el("span", { class: "counter-label", text: t("xp.available") }),
      el("input", { type: "number", min: "0", inputmode: "numeric", "data-field": "archetype.experience" }),
      el("span", { class: "counter-label", text: "XP" })),
    el("label", { class: "free-edit" },
      el("input", { type: "checkbox", id: "free-edit",
        onchange: (e) => { state.config.freeEdit = e.target.checked; changed(); } }),
      el("span", { text: t("xp.freeEdit") })),
    el("p", { class: "note", id: "xp-note" }));
}
function updateXp() {
  const box = document.getElementById("xp");
  box.classList.toggle("free", freeEdit());
  box.classList.toggle("empty", !freeEdit() && xpAvailable() <= 0);
  document.getElementById("free-edit").checked = freeEdit();
  document.getElementById("xp-note").textContent = freeEdit() ? t("xp.freeEditHint") : t("xp.hint");
}

/* ---------- Attributes, skills, backgrounds ---------- */

function renderAttributes() {
  const { attributes: attrs, skills, preferred } = state;
  const blocks = ATTRIBUTES.map((a) => {
    const pref = preferred[a.key];
    const attrName = t(`attributes.${a.key}`);
    const attrCost = traitCostFns(XP_FACTOR.attribute(pref), attrs[a.key]);
    const head = el("div", { class: "bar attr-bar" },
      el("button", {
        type: "button", class: "pref" + (pref ? " on" : ""), "aria-pressed": String(pref),
        title: t("xp.preferred"), "aria-label": `${attrName}: ${t("xp.preferred")}`, text: pref ? "★" : "☆",
        onclick: () => { preferred[a.key] = !pref; changed(); },
      }),
      el("h3", { text: attrName }),
      pips({
        value: attrs[a.key], min: 1, limit: affordableLevel(attrs[a.key], TRAIT_MAX, attrCost), label: attrName,
        tip: (i) => (i > attrs[a.key] ? `${attrCost(i)} XP` : null),
        onSet: (v) => { if (spendXp(attrName, attrs[a.key], v, attrCost)) { attrs[a.key] = v; changed(); } },
      }));
    const rows = a.skills.map((s) => {
      const partner = EXCLUSIVE[s];
      const locked = partner && skills[partner] > 0;
      const dp = dicePool(a.key, s);
      const name = t(`skills.${s}`);
      const cost = traitCostFns(XP_FACTOR.skill(pref), skills[s]);
      return el("div", { class: "stat-row" + (locked ? " locked" : "") },
        el("span", { ...tipProps(locked ? `${t("exclusive")} ${t(`skills.${partner}`)}` : "", "stat-name has-tip"), class: "stat-name" + (locked ? " has-tip" : ""), text: name }),
        pips({
          value: skills[s], limit: affordableLevel(skills[s], TRAIT_MAX, cost), disabled: locked, label: name,
          tip: (i) => (i > skills[s] ? `${cost(i)} XP` : null),
          onSet: (v) => { if (spendXp(name, skills[s], v, cost)) { skills[s] = v; changed(); } },
        }),
        locked ? el("span", { class: "pool" }) : el("span", { ...tipProps(poolTip(a.key, s)), class: `pool has-tip${poolClass(dp)}`, text: poolText(dp) }));
    });
    return el("div", { class: "block" + (pref ? " preferred" : "") }, head, ...rows);
  });
  document.getElementById("attributes").replaceChildren(...blocks);
}

function renderBackgrounds() {
  const { backgrounds } = state;
  document.getElementById("backgrounds").replaceChildren(...BACKGROUNDS.map((b) =>
    el("div", { class: "stat-row" },
      el("span", { class: "stat-name", text: t(`backgrounds.${b}`) }),
      pips({ value: backgrounds[b], label: t(`backgrounds.${b}`),
        onSet: (v) => { backgrounds[b] = v; changed(); } }))));
  document.getElementById("infamy").replaceChildren(
    el("span", { class: "stat-name", text: t("fields.infamy") }),
    pips({ value: state.scars.infamy, label: t("fields.infamy"), onSet: (v) => { state.scars.infamy = v; changed(); } }));
}

/* ---------- Condition tracks ---------- */

// Box order: [black = still available][red = lost][white = beyond the character's maximum].
// Clicking a black box marks it and those after it as lost; clicking a red box recovers it and those before it.
// Track maximum with the character's values, e.g. "(INT 3 + Focus 2) × 2 = 10".
function trackFormula(key, max) {
  const s = state.skills;
  if (key === "ego") return s.primal > 0
    ? `(${attrPart("instinct")} + ${skillPart("primal")}) × 2 = ${max}`
    : `(${attrPart("intellect")} + ${skillPart("focus")}) × 2 = ${max}`;
  if (key === "spore") return `(${attrPart("psyche")} + ${skillPart(s.faith >= s.willpower ? "faith" : "willpower")}) × 2 = ${max}`;
  if (key === "flesh") return `(${attrPart("body")} + ${skillPart("toughness")}) × 2 = ${max}`;
  return `${attrPart("body")} + ${attrPart("psyche")} = ${max}`;
}

function renderTracks() {
  drawTracks("tracks", TRACKS);
  drawTracks("tracks-combat", TRACKS.filter((tr) => tr.key !== "spore"));
}
function drawTracks(id, list) {
  const node = document.getElementById(id);
  if (!node) return;
  const lost = state.condition.lost;
  const blocks = list.map((tr) => {
    const max = Math.max(0, Math.min(tr.cap, tr.max(state.attributes, state.skills)));
    lost[tr.key] = Math.min(lost[tr.key], max);
    const n = lost[tr.key];
    const left = max - n;
    const name = t(`tracks.${tr.key}`);
    const set = (v) => { lost[tr.key] = Math.max(0, Math.min(max, v)); changed(); };
    const boxes = el("div", { class: "track-boxes", role: "group", "aria-label": name });
    for (let i = 0; i < tr.cap; i++) {
      const kind = i < left ? "have" : i < max ? "lost" : "none";
      boxes.append(el("button", {
        type: "button", class: `box ${kind}`, disabled: kind === "none",
        "aria-label": `${name} ${i + 1}`, "aria-pressed": String(kind === "lost"),
        onclick: () => set(kind === "have" ? max - i : max - i - 1),
      }));
    }
    const formula = trackFormula(tr.key, max) + (tr.key === "trauma" ? `\n${t("tracks.traumaRule")}` : "");
    const extra = tr.key === "trauma" && n > 0
      ? el("span", { class: "penalty", text: `${t("tracks.traumaPenalty")}: −${n}D` }) : null;
    return el("div", { class: "track" },
      el("div", { class: "track-head" },
        el("h3", { ...tipProps(formula, "has-tip tip-text"), text: name }),
        el("span", { class: "track-count", text: `${left} / ${max}` }),
        extra,
        el("span", { class: "track-actions" },
          el("button", { type: "button", class: "button tiny", title: t("tracks.lose"), "aria-label": `${name}: ${t("tracks.lose")}`, text: "−1", onclick: () => set(n + 1) }),
          el("button", { type: "button", class: "button tiny", title: t("tracks.recover"), "aria-label": `${name}: ${t("tracks.recover")}`, text: "+1", onclick: () => set(n - 1) }),
          el("button", { type: "button", class: "button tiny ghost", text: t("tracks.recoverAll"), onclick: () => set(0) }))),
      boxes);
  });
  node.classList.add("tracks");
  node.classList.remove("style-red", "style-cross");
  node.classList.add(`style-${settings.trackStyle}`);
  node.replaceChildren(...blocks);
}

/* ---------- Editable lists ---------- */

// Pips living inside editable lists (potentials): redrawn on refresh without rebuilding the list.
const livePips = new Set();
function redrawLivePips() {
  livePips.forEach((draw) => (draw.holder.isConnected ? draw() : livePips.delete(draw)));
}
// Potential levels: XP depends on the sum of all levels (this one included).
function potentialCostFns(current) {
  const others = potentialLevels() - current;
  const costTo = (level) => potentialCost(others + current, level - current);
  costTo.refund = (from, to) => potentialCost(others + to, from - to);
  return costTo;
}

/* ---------- Catalog (data/*.js) ---------- */

// Rows of a catalog as objects; empty list if the data file is missing.
const catalogCache = {};
function catalog(key) {
  if (!catalogCache[key]) {
    const c = (window.CATALOG || {})[key];
    const rows = c ? c.rows.map((r) => Object.fromEntries(c.cols.map((k, i) => [k, r[i]]))) : [];
    catalogCache[key] = LANG === "it" && typeof localizeCatalogRow === "function" ? rows.map((r) => localizeCatalogRow(key, r)) : rows;
  }
  return catalogCache[key];
}
const sameText = (a, b) => String(a).trim().toLowerCase() === String(b).trim().toLowerCase();
// Matches the name in either language (sheets saved in English still match).
const catalogFind = (key, name) => catalog(key).find((r) => sameText(r.name, name))
  || catalog(key).find((r) => r.nameEn && sameText(r.nameEn, name));

// Potentials open to this character: the common ones plus those of their Cult.
function potentialsForCult() {
  const cult = cultKey(state.archetype.cult);
  return catalog("potentials").filter((p) => !p.cult || !cult || sameText(p.cult, cult));
}
function potentialNote(name) {
  const p = catalogFind("potentials", name);
  if (!p) return "";
  return [cultName(p.cult) || t("catalog.common"), p.prerequisite && `${t("catalog.prerequisite")}: ${p.prerequisite}`, `p. ${p.page}`]
    .filter(Boolean).join(" · ");
}

// Some browsers (Firefox) show only the label in the dropdown: it must start with the name.
function optionLabel(r) {
  return [r.name, r.group, cultName(r.cult), r.prerequisite].filter(Boolean).join(" · ");
}
function renderDatalists() {
  ["weapons", "armor", "items"].forEach((key) => {
    document.getElementById(`cat-${key}`).replaceChildren(
      ...catalog(key).map((r) => el("option", { value: r.name, label: optionLabel(r) })));
  });
  updatePotentialList();
}
let potentialListCult = null;
function updatePotentialList() {
  if (potentialListCult === state.archetype.cult) return;
  potentialListCult = state.archetype.cult;
  document.getElementById("cat-potentials").replaceChildren(
    ...potentialsForCult().map((p) => el("option", { value: p.name, label: optionLabel(p) })));
}

function renderList(id) {
  const def = LISTS[id];
  const items = getPath(state, def.path);
  const container = document.getElementById(id);
  const rows = [];
  if (def.header !== false) {
    rows.push(el("div", { class: "list-row list-header", style: { "--cols": def.cols + " 2rem" } },
      ...def.fields.map((f) => el("span", { text: t(`columns.${f}`) })), el("span")));
  }
  items.forEach((item, index) => {
    const cells = def.fields.map((f) => el("label", { class: `cell cell-${f}` },
      def.header === false ? null : el("span", { class: "cell-label", text: t(`columns.${f}`) }),
      el("input", {
        value: item[f] ?? "", inputmode: (def.numeric || []).includes(f) ? "numeric" : null,
        "aria-label": `${t(`blocks.${id}`)} ${index + 1} ${t(`columns.${f}`)}`,
        list: def.catalog && f === "name" ? `cat-${def.catalog}` : null,
        oninput: (e) => {
          item[f] = e.target.value;
          // Picking a catalog name fills the other columns.
          const hit = def.catalog && f === "name" && catalogFind(def.catalog, item.name);
          if (hit && (def.fields.length > 1 || def.catalog === "potentials")) {
            def.fields.forEach((k) => { if (k !== "name" && hit[k] !== undefined) item[k] = String(hit[k]); });
            item.name = hit.name;
            renderList(id);
            changed();
            container.querySelectorAll(".cell-name input")[index]?.focus();
            return;
          }
          (def.numeric || []).includes(f) ? changed() : changedText();
        },
      })));
    if (def.catalog === "potentials") cells.push(el("span", { class: "cell cell-note note", text: potentialNote(item.name) }));
    if (def.pips) {
      const holder = el("div", { class: "cell cell-pips" });
      const draw = () => {
        const level = num(item[def.pips.key]);
        const label = item.name || t(`blocks.${id}`);
        const cost = potentialCostFns(level);
        holder.replaceChildren(pips({
          value: level, max: def.pips.max, label: `${label} ${t("columns.level")}`,
          limit: affordableLevel(level, def.pips.max, cost),
          tip: (i) => (i > level ? `${cost(i)} XP` : null),
          onSet: (v) => { if (spendXp(label, level, v, cost)) { item[def.pips.key] = v; changed(); } },
        }));
      };
      draw.holder = holder;
      livePips.add(draw);
      draw();
      cells.push(holder);
    }
    rows.push(el("div", { class: "list-row", style: { "--cols": def.cols + " 2rem" } }, ...cells,
      el("button", { type: "button", class: "remove", title: t("buttons.remove"), "aria-label": t("buttons.remove"), text: "×",
        onclick: () => { items.splice(index, 1); renderList(id); changed(); } })));
  });
  rows.push(el("button", { type: "button", class: "button small add", text: t("buttons.add"),
    onclick: () => {
      const item = {};
      def.fields.forEach((f) => { item[f] = ""; });
      if (def.pips) item[def.pips.key] = 0;
      items.push(item);
      renderList(id);
      const inputs = container.querySelectorAll("input");
      inputs[inputs.length - def.fields.length]?.focus();
      save();
    } }));
  container.replaceChildren(...rows);
}

// The backpack always sits on top of the equipment: fixed Enc, 3 slots at Enc 0.
const BACKPACK_ENC = 1;
function renderBackpack() {
  const bp = state.backpack;
  const node = document.getElementById("backpack");
  if (!node) return; // page and script out of sync (cache): don't break the rest
  node.classList.toggle("off", !bp.carried);
  node.replaceChildren(
    el("div", { class: "backpack-head" },
      el("label", { class: "backpack-name" },
        el("input", { type: "checkbox", checked: bp.carried ? "" : null,
          onchange: (e) => { bp.carried = e.target.checked; renderBackpack(); changed(); } }),
        el("strong", { text: t("backpack.name") })),
      el("span", { class: "backpack-enc", text: `${t("columns.enc")} ${bp.carried ? BACKPACK_ENC : 0}` }),
      el("span", { class: "note", text: t("backpack.note") })),
    ...bp.slots.map((value, i) => el("label", { class: "backpack-slot" },
      el("span", { class: "slot-num", text: `${i + 1}` }),
      el("input", { value, placeholder: t("backpack.empty"), disabled: bp.carried ? null : "",
        "aria-label": `${t("backpack.name")} ${i + 1}`,
        oninput: (e) => { bp.slots[i] = e.target.value; changedText(); } }))));
}

// Everything carried counts: weapons, armor, equipment and the backpack.
function encumbrance() {
  const sum = (list) => list.reduce((s, it) => s + num(it.enc), 0);
  const total = sum(state.weapons) + sum(state.armor) + sum(state.equipment) + (state.backpack.carried ? BACKPACK_ENC : 0);
  const limit = state.attributes.body + state.skills.force;
  // −1D per point over the limit.
  return { total, limit, penalty: Math.max(0, total - limit) };
}

const formatPool = (dice) => (dice > MAX_DICE ? `${MAX_DICE}D+${dice - MAX_DICE}` : `${dice}D`);

function tile(label, value, hint, cls = "", tip = "") {
  return el("div", { ...tipProps(tip), class: `tile ${cls}${tip ? " has-tip" : ""}` },
    el("span", { class: "tile-label", text: label }),
    el("span", { class: "tile-value", text: value }),
    el("span", { class: "tile-hint", text: hint }));
}

// "INT 3", "Focus 2": pieces of the formulas shown in the tooltips.
const attrPart = (k) => `${t(`attrShort.${k}`)} ${state.attributes[k]}`;
const skillPart = (k) => `${t(`skills.${k}`)} ${state.skills[k]}`;
// Trauma (−1D per lost box) and encumbrance (−1D per point over the limit) apply to every
// action roll (Katharsys pp. 109 and 111, IT pp. 103 and 105): they are taken off every pool.
function penalties() {
  const trauma = num(state.condition.lost.trauma);
  const enc = encumbrance().penalty;
  return { trauma, enc, total: trauma + enc };
}
/* ---------- Modifiers ---------- */

const MOD_UNITS = ["D", "I", "S"];
const unitShort = (u) => t(`mods.unit.${u}`);
const targetLabel = (to) => (to === "all" ? t("mods.all")
  : to.startsWith("attr:") ? t(`attributes.${to.slice(5)}`) : to.startsWith("skill:") ? t(`skills.${to.slice(6)}`) : "");
const modAmount = (m) => `${m.n > 0 ? "+" : "−"}${Math.abs(m.n)}${m.unit === "D" ? "D" : ` ${unitShort(m.unit)}`}`;

// Automatic modifiers from the Potentials, armor and items on the sheet (data/modificatori.js).
function autoMods() {
  const defs = (window.CATALOG || {}).mods || {};
  const out = [];
  const seen = new Set();
  const scan = (kind, entries) => entries.forEach((entry) => {
    const name = typeof entry === "string" ? entry : entry.name;
    const hit = name && catalogFind(kind, name);
    const en = hit ? hit.nameEn || hit.name : "";
    if (!defs[en] || seen.has(en)) return;
    seen.add(en);
    const level = kind === "potentials" ? Math.max(1, num(entry.level)) : 0;
    defs[en].forEach((d, i) => {
      const key = `${en}#${i}`;
      const on = !d.off !== state.condition.autoFlip.includes(key);
      const note = d.note ? d.note[LANG] || d.note.en : hit.effect || "";
      out.push({ key, auto: true, label: hit.name + (level ? ` (${t("mods.level")} ${level})` : ""),
        to: d.to, n: d.n * (d.perLevel ? level : 1), unit: d.unit, on, note });
    });
  });
  scan("potentials", state.potentials);
  scan("armor", state.armor);
  scan("items", state.equipment);
  scan("items", state.artifacts);
  if (state.backpack.carried) scan("items", state.backpack.slots);
  return out;
}
function manualMods() {
  return state.condition.modifiers
    .filter((m) => m.target && num(m.amount))
    .map((m) => ({ label: m.text || t("blocks.modifiers"), to: [m.target], n: num(m.amount), unit: MOD_UNITS.includes(m.unit) ? m.unit : "D", on: m.on !== false }));
}
function modsFor(attr, skill) {
  const hits = (m) => m.to.some((x) => x === "all" || x === `attr:${attr}` || x === `skill:${skill}`);
  const all = [...autoMods(), ...manualMods()].filter(hits);
  return { on: all.filter((m) => m.on), off: all.filter((m) => !m.on) };
}

// Trauma (−1D per lost box) and encumbrance (−1D per point over the limit) apply to every
// action roll (Katharsys pp. 109 and 111, IT pp. 103 and 105): they are taken off every pool.
function penalties() {
  const trauma = num(state.condition.lost.trauma);
  const enc = encumbrance().penalty;
  return { trauma, enc, total: trauma + enc };
}
function dicePool(attr, skill) {
  const base = state.attributes[attr] + state.skills[skill];
  const p = penalties();
  const mods = modsFor(attr, skill);
  const sum = (u) => mods.on.filter((m) => m.unit === u).reduce((n, m) => n + m.n, 0);
  const bonus = sum("D");
  const dice = Math.max(0, base + bonus - p.total);
  return { base, dice, trig: sum("I"), succ: sum("S"), malus: dice < base, mods, p };
}
// "5D", "5D +1I", "3D +1S"
function poolText(dp) {
  return formatPool(dp.dice) + (dp.trig ? ` ${dp.trig > 0 ? "+" : "−"}${Math.abs(dp.trig)}${unitShort("I")}` : "")
    + (dp.succ ? ` ${dp.succ > 0 ? "+" : "−"}${Math.abs(dp.succ)}${unitShort("S")}` : "");
}
const poolClass = (dp) => (dp.malus ? " malus" : "") + (dp.mods.off.length ? " has-off" : "");
function poolTip(attr, skill) {
  const dp = dicePool(attr, skill);
  const { base, p, mods } = dp;
  const changedPool = p.total || mods.on.length;
  return [
    `${attrPart(attr)} + ${skillPart(skill)} = ${formatPool(base)}`,
    ...mods.on.map((m) => `${m.label}: ${modAmount(m)}`),
    p.trauma && `${t("tracks.traumaPenalty")} −${p.trauma}D`,
    p.enc && `${t("derived.encumbrance")} −${p.enc}D`,
    changedPool && `= ${poolText(dp)}`,
    dp.dice > MAX_DICE && t("pool"),
    mods.off.length && `${t("mods.available")}: ${mods.off.map((m) => `${m.label} ${modAmount(m)}`).join(", ")}`,
  ].filter(Boolean).join("\n");
}

/* ---------- Attacks ---------- */

// Attack roll from the weapon group (catalog): "BOD+Brawl", "INT+Engineering & PSY+Domination".
const ATTR_CODE = { BOD: "body", AGI: "agility", CHA: "charisma", INT: "intellect", PSY: "psyche", INS: "instinct" };
const SKILL_BY_EN = Object.fromEntries(Object.entries(TEXT_EN.skills).map(([k, v]) => [v.toLowerCase(), k]));
function attackRolls(groupEn) {
  const spec = ((window.CATALOG || {}).weaponSkills || {})[groupEn] || "";
  return spec.split("&").map((p) => p.trim().split("+")).filter((p) => p.length === 2)
    .map(([a, s]) => ({ attr: ATTR_CODE[a.trim()], skill: SKILL_BY_EN[s.trim().toLowerCase()] }))
    .filter((r) => r.attr && r.skill);
}
const signedNum = (v) => { const m = String(v ?? "").replace("−", "-").replace(/\s+/g, "").match(/^([+-]?\d+)/); return m ? parseInt(m[1], 10) : 0; };
// "2+F/3" with F = BOD + Force (divisions rounded up, Katharsys p. 162 / IT p. 156).
function damageValue(text) {
  const f = state.attributes.body + state.skills.force;
  const src = String(text || "").replace(/\s+/g, "");
  if (!/F/.test(src) || !/^[\d+F/]+$/.test(src)) return "";
  const total = src.split("+").reduce((sum, part) => {
    const m = part.match(/^F(?:\/(\d+))?$/);
    return sum + (m ? Math.ceil(f / (m[1] ? Number(m[1]) : 1)) : Number(part) || 0);
  }, 0);
  return String(total);
}
function renderAttacks() {
  const node = document.getElementById("attacks");
  if (!node) return;
  const cards = state.weapons.filter((w) => String(w.name || "").trim()).map((w) => {
    const hit = catalogFind("weapons", w.name);
    const rolls = hit ? attackRolls(hit.groupEn || hit.group) : [];
    const handling = signedNum(w.handling);
    const pools = rolls.map((r) => {
      const dp = dicePool(r.attr, r.skill);
      const withHandling = { ...dp, dice: Math.max(0, dp.dice + handling) };
      withHandling.malus = withHandling.dice < dp.base;
      const tip = poolTip(r.attr, r.skill) + (handling ? `\n${t("columns.handling")} ${handling > 0 ? "+" : "−"}${Math.abs(handling)}D = ${poolText(withHandling)}` : "");
      return el("div", { ...tipProps(tip), class: `attack-pool has-tip${poolClass(withHandling)}` },
        el("span", { class: "attack-dice", text: poolText(withHandling) }),
        el("span", { class: "attack-roll", text: `${t(`attrShort.${r.attr}`)}+${t(`skills.${r.skill}`)}` }));
    });
    const dmg = damageValue(w.damage);
    const facts = [
      w.damage && `${t("columns.damage")} ${w.damage}${dmg ? ` = ${dmg}` : ""}`,
      w.distance && `${t("columns.distance")} ${w.distance}`,
      w.mag && `${t("columns.mag")} ${w.mag}`,
    ].filter(Boolean).join(" · ");
    return el("div", { class: "attack" },
      el("div", { class: "attack-name", text: w.name }),
      el("div", { class: "attack-pools" }, ...(pools.length ? pools : [el("span", { class: "note", text: hit ? t("attacks.noRoll") : t("attacks.unknown") })])),
      facts ? el("div", { class: "attack-facts", text: facts }) : null,
      w.properties ? el("div", { class: "attack-props note", text: w.properties }) : null);
  });
  node.replaceChildren(...(cards.length ? cards : [el("p", { class: "note", text: t("attacks.none") })]));
}

// Free resource counters (batteries, house-rule points...): name, unit, value, optional max.
function renderCounters() {
  const node = document.getElementById("counters");
  if (!node) return;
  const items = state.condition.counters;
  const clamp = (c, v) => { const max = String(c.max ?? "").trim() === "" ? Infinity : num(c.max); return Math.max(0, Math.min(max, v)); };
  const rows = items.map((c, index) => {
    const valueInput = el("input", { class: "counter-value", value: c.value ?? 0, inputmode: "numeric", "aria-label": `${c.name || t("counters.name")}: ${t("counters.value")}`,
      oninput: (e) => { c.value = String(e.target.value).trim() === "" ? "" : num(e.target.value); paint(); save(); },
      onchange: (e) => { c.value = clamp(c, num(e.target.value)); e.target.value = c.value; paint(); save(); } });
    const bar = el("span", { class: "counter-bar" }, el("span"));
    const paint = () => {
      const max = num(c.max);
      bar.hidden = !(max > 0);
      if (max > 0) bar.firstChild.style.width = `${Math.max(0, Math.min(100, (num(c.value) / max) * 100))}%`;
    };
    const step = (d) => () => { c.value = clamp(c, num(c.value) + d); valueInput.value = c.value; paint(); save(); };
    paint();
    return el("div", { class: "counter" },
      el("input", { class: "counter-name", value: c.name ?? "", placeholder: t("counters.name"), "aria-label": t("counters.name"),
        oninput: (e) => { c.name = e.target.value; save(); } }),
      el("button", { type: "button", class: "button tiny", text: "−1", "aria-label": `${c.name || t("counters.name")}: −1`, onclick: step(-1) }),
      valueInput,
      el("span", { class: "counter-sep", text: "/" }),
      el("input", { class: "counter-max", value: c.max ?? "", placeholder: "∞", inputmode: "numeric", "aria-label": t("counters.max"),
        oninput: (e) => { c.max = e.target.value; paint(); save(); } }),
      el("input", { class: "counter-unit", value: c.unit ?? "", placeholder: t("counters.unit"), "aria-label": t("counters.unit"),
        oninput: (e) => { c.unit = e.target.value; save(); } }),
      el("button", { type: "button", class: "button tiny", text: "+1", "aria-label": `${c.name || t("counters.name")}: +1`, onclick: step(1) }),
      el("button", { type: "button", class: "remove", title: t("buttons.remove"), "aria-label": t("buttons.remove"), text: "×",
        onclick: () => { items.splice(index, 1); renderCounters(); save(); } }),
      bar);
  });
  node.replaceChildren(...rows, el("button", { type: "button", class: "button small add", text: t("buttons.add"),
    onclick: () => { items.push({ name: "", unit: "", value: 0, max: "" }); renderCounters(); node.querySelectorAll(".counter-name")[items.length - 1]?.focus(); save(); } }));
}

// Modifiers box: automatic rows (redrawn on every change) + manual rows (with inputs).
function renderModsAuto() {
  const node = document.getElementById("mods-auto");
  if (!node) return;
  const flip = state.condition.autoFlip;
  const list = autoMods();
  node.replaceChildren(...(list.length ? [el("div", { class: "mods-caption", text: t("mods.auto") })] : []),
    ...list.map((m) => el("label", { class: "mod-auto" + (m.on ? "" : " off") },
      el("input", { type: "checkbox", checked: m.on ? "" : null, "aria-label": `${m.label}: ${t("mods.on")}`,
        onchange: () => {
          const i = flip.indexOf(m.key);
          if (i >= 0) flip.splice(i, 1); else flip.push(m.key);
          changed();
        } }),
      el("span", { class: "mod-text" },
        el("strong", { text: `${modAmount(m)} ` }),
        el("span", { text: `${m.to.map(targetLabel).join(" / ")} · ${m.label}` }),
        m.note ? el("span", { class: "note", text: ` — ${m.note}` }) : null))));
}
function targetSelect(value, onChange) {
  const opt = (v, label) => el("option", { value: v, text: label, selected: v === value ? "" : null });
  return el("select", { class: "mod-target", "aria-label": t("mods.target"), onchange: (e) => onChange(e.target.value) },
    opt("", t("mods.noteOnly")), opt("all", t("mods.all")),
    el("optgroup", { label: t("mods.attributes") }, ...ATTRIBUTES.map((a) => opt(`attr:${a.key}`, t(`attributes.${a.key}`)))),
    ...ATTRIBUTES.map((a) => el("optgroup", { label: t(`attributes.${a.key}`) },
      ...a.skills.map((s) => opt(`skill:${s}`, t(`skills.${s}`))))));
}
function renderModsManual() {
  const node = document.getElementById("mods-manual");
  if (!node) return;
  const items = state.condition.modifiers;
  const rows = items.map((m, index) => {
    const isNote = !m.target;
    return el("div", { class: "mod-row" + (isNote ? " is-note" : "") },
      el("input", { class: "mod-desc", value: m.text ?? "", placeholder: t("mods.text"), "aria-label": `${t("blocks.modifiers")} ${index + 1}`,
        oninput: (e) => { m.text = e.target.value; changedText(); } }),
      targetSelect(m.target || "", (v) => { m.target = v; if (v && m.on === undefined) m.on = true; renderModsManual(); changed(); }),
      isNote ? null : el("input", { class: "mod-amount", value: m.amount ?? "", inputmode: "numeric", placeholder: "±", "aria-label": t("mods.amount"),
        oninput: (e) => { m.amount = e.target.value; changed(); } }),
      isNote ? null : el("select", { class: "mod-unit", "aria-label": t("mods.unitLabel"), onchange: (e) => { m.unit = e.target.value; changed(); } },
        ...MOD_UNITS.map((u) => el("option", { value: u, text: t(`mods.unitName.${u}`), selected: (m.unit || "D") === u ? "" : null }))),
      isNote ? null : el("input", { type: "checkbox", class: "mod-on", checked: m.on !== false ? "" : null, title: t("mods.on"), "aria-label": t("mods.on"),
        onchange: (e) => { m.on = e.target.checked; changed(); } }),
      el("button", { type: "button", class: "remove", title: t("buttons.remove"), "aria-label": t("buttons.remove"), text: "×",
        onclick: () => { items.splice(index, 1); renderModsManual(); changed(); } }));
  });
  node.replaceChildren(...rows, el("button", { type: "button", class: "button small add", text: t("buttons.add"),
    onclick: () => {
      items.push({ text: "", target: "", amount: "", unit: "D", on: true });
      renderModsManual();
      node.querySelectorAll(".mod-desc")[items.length - 1]?.focus();
      save();
    } }));
}

function encumbranceTip(enc) {
  const sum = (list) => list.reduce((n, it) => n + num(it.enc), 0);
  const parts = [
    `${t("blocks.weapons")} ${sum(state.weapons)}`, `${t("blocks.armor")} ${sum(state.armor)}`,
    `${t("blocks.equipment")} ${sum(state.equipment)}`, `${t("backpack.name")} ${state.backpack.carried ? BACKPACK_ENC : 0}`,
  ];
  return [
    `${parts.join(" + ")} = ${enc.total}`,
    `${t("encumbrance.limitShort")}: ${attrPart("body")} + ${skillPart("force")} = ${enc.limit}`,
    t("encumbrance.rule") + (enc.penalty ? `: −${enc.penalty}D` : ""),
  ].join("\n");
}

function renderDerived() {
  const pool = (d) => poolText(dicePool(d.attr, d.skill));
  const cls = (d) => poolClass(dicePool(d.attr, d.skill)).trim();
  const enc = encumbrance();
  const initiative = DERIVED.find((d) => d.key === "initiative");
  const active = DERIVED.filter((d) => d.group === "activeDefense");
  document.getElementById("derived").replaceChildren(
    el("div", { class: "tiles" },
      tile(t("derived.initiative"), pool(initiative), t("derived.initiativeHint"), cls(initiative), poolTip(initiative.attr, initiative.skill)),
      tile(t("derived.encumbrance"), `${enc.total} / ${enc.limit}${enc.penalty ? ` (−${enc.penalty}D)` : ""}`,
        t("derived.encumbranceHint") + (enc.penalty ? ` · −${enc.penalty}D` : ""), enc.penalty ? "over" : "", encumbranceTip(enc))),
    el("div", { class: "tile-group" },
      el("span", { class: "tile-group-label", text: t("derived.activeDefense") }),
      el("div", { class: "tiles" }, ...active.map((d) => tile(t(`derived.${d.key}`), pool(d), t(`derived.${d.key}Hint`), cls(d), poolTip(d.attr, d.skill))))));
}

// Armor value (Katharsys p. 110, IT p. 104): one main armor, the best one. A second piece
// worn over it (coat, cloak) adds +1 only if the main armor is 1-3. Elephant Skin: +1 per level.
function armorValue() {
  const worn = state.armor.filter((a) => num(a.armor) > 0);
  const best = worn.reduce((b, a) => (num(a.armor) > num(b?.armor) ? a : b), null);
  const layer = best && num(best.armor) <= 3 ? worn.find((a) => a !== best) : null;
  const skin = state.potentials.find((p) => catalogFind("potentials", p.name)?.nameEn === "Elephant Skin"
    || sameText(p.name, "Elephant Skin"));
  const skinBonus = skin ? Math.max(1, num(skin.level)) : 0;
  return { best, layer, skin, skinBonus, total: num(best?.armor) + (layer ? 1 : 0) + skinBonus };
}
function armorTile() {
  const { best, layer, skin, skinBonus, total } = armorValue();
  const tip = [
    best ? `${best.name || t("blocks.armor")} ${num(best.armor)}` : t("derived.armorNone"),
    layer && `${layer.name || t("blocks.armor")} +1`,
    skin && `${skin.name} (${t("columns.level")} ${skinBonus}) +${skinBonus}`,
    `= ${total}`,
    t("derived.armorRule"),
  ].filter(Boolean).join("\n");
  return tile(t("derived.armor"), String(total), t("derived.armorHint"), "tile-armor", tip);
}

// Passive defense (Rules summary): base 1, +1 active and standing, +1 moved > 2 m, cover +1 / +4.
function renderPassive() {
  const p = state.condition.passive;
  const value = 1 + (p.standing ? 1 : 0) + (p.moved ? 1 : 0) + (p.cover === "partial" ? 1 : p.cover === "complete" ? 4 : 0);
  const toggle = (label, on, onClick) => el("button", {
    type: "button", class: "chip" + (on ? " on" : ""), "aria-pressed": String(on), text: label, onclick: onClick,
  });
  const setCover = (c) => () => { p.cover = p.cover === c ? "" : c; changed(); };
  document.getElementById("passive").replaceChildren(
    armorTile(),
    tile(t("derived.passive"), String(value), t("derived.passiveHint"), "tile-passive", [
      t("derived.passiveBase"),
      p.standing && `${t("derived.standing")}`, p.moved && `${t("derived.moved")}`,
      p.cover === "partial" && t("derived.coverPartial"), p.cover === "complete" && t("derived.coverComplete"),
    ].filter(Boolean).join("\n") + `\n= ${value}`),
    el("div", { class: "chips" },
      toggle(t("derived.standing"), p.standing, () => { p.standing = !p.standing; changed(); }),
      toggle(t("derived.moved"), p.moved, () => { p.moved = !p.moved; changed(); }),
      toggle(t("derived.coverPartial"), p.cover === "partial", setCover("partial")),
      toggle(t("derived.coverComplete"), p.cover === "complete", setCover("complete"))));
}

function renderEncumbrance() {
  const { total, limit, penalty } = encumbrance();
  const node = document.getElementById("encumbrance");
  node.classList.toggle("over", total > limit);
  node.replaceChildren(...[
    el("strong", { text: `${t("encumbrance.total")}: ${total}` }),
    el("span", { text: ` / ${limit} ${t("encumbrance.limit")}. ` }),
    penalty ? el("strong", { text: `${t("encumbrance.penalty").replace("{n}", penalty)} ` }) : null,
    el("span", { class: "note", text: t("encumbrance.note") }),
  ].filter(Boolean));
}

/* ---------- Portrait ---------- */

function renderPortrait() {
  const box = document.getElementById("portrait");
  const src = state.other.portrait;
  box.replaceChildren(src && src.startsWith("data:image/")
    ? el("img", { src, alt: t("blocks.portrait") })
    : el("span", { class: "portrait-empty", text: "?" }));
  document.getElementById("portrait-remove").hidden = !src;
}

function loadPortrait(file) {
  if (!file || !file.type.startsWith("image/")) return;
  const img = new Image();
  const url = URL.createObjectURL(file);
  img.onload = () => {
    const size = 480;
    const scale = Math.min(1, size / Math.max(img.width, img.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(img.width * scale);
    canvas.height = Math.round(img.height * scale);
    canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
    URL.revokeObjectURL(url);
    state.other.portrait = canvas.toDataURL("image/jpeg", 0.85);
    renderPortrait();
    save();
  };
  img.src = url;
}

/* ---------- Bound text fields ---------- */

function bindFields() {
  document.querySelectorAll("[data-field]").forEach((input) => {
    input.value = getPath(state, input.dataset.field) ?? "";
    input.oninput = () => { setPath(state, input.dataset.field, input.value); changedText(); };
  });
}
// Copy state into bound fields (e.g. XP shown in two tabs), except the one being typed in.
function syncFields() {
  document.querySelectorAll("[data-field]").forEach((input) => {
    if (input !== document.activeElement) input.value = getPath(state, input.dataset.field) ?? "";
  });
}

/* ---------- Refresh ---------- */

// After a change affecting numbers: redraw derived parts (no text inputs inside them).
function refresh() {
  updatePotentialList();
  renderAttributes();
  renderBackgrounds();
  updateXp();
  syncFields();
  redrawLivePips();
  renderDerived();
  renderPassive();
  renderModsAuto();
  renderTracks();
  renderAttacks();
  renderEncumbrance();
  renderSummary();
}
function changed() {
  refresh();
  save();
}
// After typing: same redraw (the redrawn parts contain no text inputs, so focus is kept).
function changedText() {
  refresh();
  save();
}

function renderAll() {
  document.querySelectorAll("[data-text]").forEach((n) => { n.textContent = t(n.dataset.text); });
  document.title = t("appTitle");
  document.getElementById("list-cultures").replaceChildren(...CULTURES.map((c) => el("option", { value: c })));
  document.getElementById("list-cults").replaceChildren(...CULTS.map((c) => el("option", { value: cultName(c) })));
  renderXp();
  renderDatalists();
  bindFields();
  Object.keys(LISTS).forEach(renderList);
  renderModsManual();
  renderCounters();
  renderBackpack();
  renderPortrait();
  document.querySelectorAll('input[name="trackStyle"]').forEach((r) => { r.checked = r.value === settings.trackStyle; });
  refresh();
}

// Defaults plus fixes for older saves.
function loadState(data) {
  const s = withDefaults(blankSheet(), data);
  s.backpack.slots = [0, 1, 2].map((i) => String(s.backpack.slots[i] ?? ""));
  s.equipment = s.equipment.filter((it) => !/^backpack$/i.test(String(it.name).trim()));
  return s;
}

function replaceSheet(data) {
  state = loadState(data);
  renderAll();
  save();
}

/* ---------- Settings & data buttons ---------- */

function setupControls() {
  document.querySelectorAll('input[name="trackStyle"]').forEach((r) => {
    r.onchange = () => { settings.trackStyle = r.value; DB.saveSettings(settings); renderTracks(); };
  });
  document.getElementById("portrait-input").onchange = (e) => { loadPortrait(e.target.files[0]); e.target.value = ""; };
  document.getElementById("portrait-remove").onclick = () => { state.other.portrait = ""; renderPortrait(); save(); };

  document.getElementById("btn-export").onclick = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const a = el("a", { href: URL.createObjectURL(blob), download: `${(state.archetype.name || "character").replace(/[^\w-]+/g, "_")}.json` });
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  document.getElementById("import-input").onchange = async (e) => {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      if (!data || typeof data !== "object" || !data.attributes) throw new Error("invalid");
      replaceSheet(data);
    } catch { alert(t("settings.importError")); }
  };
  document.getElementById("btn-example").onclick = () => {
    if (confirm(t("settings.confirmExample"))) replaceSheet(structuredClone(EXAMPLE_SHEET));
  };
  document.getElementById("btn-reset").onclick = () => {
    if (confirm(t("settings.confirmReset"))) replaceSheet(blankSheet());
  };
}

/* ---------- Start ---------- */

(async function start() {
  let saved = null;
  if (onlineSheet) {
    // Online sheet: must be logged in, and the database must let this user read it.
    if (!(await DB.currentUser())) { location.replace("index.html"); return; }
    try {
      const row = await DB.loadCharacter(characterId);
      saved = row.dati;
      lastSaved = row.aggiornato_il;
    } catch (err) {
      console.error(err);
      document.querySelector("main").replaceChildren(
        el("p", { class: "load-error", text: t("home.loadError") }),
        el("p", {}, el("a", { class: "button", href: "index.html", text: `← ${t("home.characters")}` })));
      return;
    }
  } else {
    saved = await DB.loadLocal();
    lastSaved = saved ? DB.localSavedAt() : null;
  }
  // An online character keeps what it has (missing parts get defaults); the very first local sheet shows the example.
  state = loadState(onlineSheet ? saved || {} : saved && saved.attributes ? saved : structuredClone(EXAMPLE_SHEET));
  document.getElementById("storage-note").textContent = t(onlineSheet ? "settings.storageOnline" : "settings.storageNote");
  document.getElementById("lang-slot").replaceChildren(langSwitch());
  setupControls();
  setupTips();
  renderTabs();
  renderAll();
})();
