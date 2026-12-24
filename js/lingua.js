// Picks the interface language (saved per browser, Italian by default) and
// builds TEXT. Missing keys in the chosen language fall back to English.
const LANG_KEY = "degenesis.lang";
const LANGS = { it: typeof TEXT_IT !== "undefined" ? TEXT_IT : {}, en: TEXT_EN };
const LANG = (() => {
  try { const l = localStorage.getItem(LANG_KEY); if (l in LANGS) return l; } catch { /* storage off */ }
  return "it";
})();

function mergeText(base, over) {
  if (!over || typeof over !== "object") return base;
  const out = Array.isArray(base) ? [...base] : { ...base };
  Object.keys(over).forEach((k) => {
    out[k] = base && typeof base[k] === "object" && typeof over[k] === "object" ? mergeText(base[k], over[k]) : over[k];
  });
  return out;
}
const TEXT = LANG === "en" ? TEXT_EN : mergeText(TEXT_EN, LANGS[LANG]);
document.documentElement.lang = LANG;

function setLang(lang) {
  try { localStorage.setItem(LANG_KEY, lang); } catch { /* storage off */ }
  location.reload();
}

// Cult names: the data uses the English names; people may type either language.
function cultKey(name) {
  const n = String(name || "").trim().toLowerCase();
  if (!n) return "";
  for (const texts of [TEXT_EN, LANGS.it]) {
    const hit = Object.entries((texts && texts.cults) || {}).find(([k, v]) => k.toLowerCase() === n || String(v).toLowerCase() === n);
    if (hit) return hit[0];
  }
  return name;
}
const cultName = (key) => (key && TEXT.cults && TEXT.cults[key]) || key || "";

// Small IT / EN switch.
function langSwitch() {
  const wrap = document.createElement("span");
  wrap.className = "lang-switch";
  wrap.setAttribute("role", "group");
  wrap.setAttribute("aria-label", TEXT.language.label);
  Object.keys(LANGS).forEach((l) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = l.toUpperCase();
    b.title = TEXT.language[l];
    b.setAttribute("aria-pressed", String(l === LANG));
    if (l === LANG) b.className = "on";
    b.addEventListener("click", () => { if (l !== LANG) setLang(l); });
    wrap.append(b);
  });
  return wrap;
}
