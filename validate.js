// LinguaAnime — Doğrulama Scripti (Node.js)
// Kullanım: node validate.js
// Kontrol ettikleri:
// 1. Her sette tam 30 kelime var mı?
// 2. A1 içinde tekrar eden kelime var mı?
// 3. Her setteki günlük cümleler ve hikaye metninde, o sete kadar öğrenilmiş kelimeler + yapı kelimeleri + özel adlar dışında kelime var mı?

const fs = require("fs");
const path = require("path");
const vm = require("vm");

function loadBrowserScript(filePath, sandbox) {
  const code = fs.readFileSync(filePath, "utf8");
  vm.runInNewContext(code, sandbox, { filename: filePath });
}

function tokenize(text) {
  return (text || "").match(/[A-Za-z]+/g) || [];
}

function isAllowed(rawWord, allowed) {
  const w = rawWord.toLowerCase();
  if (allowed.has(w)) return true;
  if (w === "s") return true; // possessive 's

  // Basit lemma / çekim kuralları
  const rules = [
    (s) => s.endsWith("s") && s.length > 2 ? s.slice(0, -1) : null,
    (s) => s.endsWith("es") && s.length > 3 ? s.slice(0, -2) : null,
    (s) => s.endsWith("ies") && s.length > 4 ? s.slice(0, -3) + "y" : null,
    (s) => s.endsWith("ves") && s.length > 4 ? s.slice(0, -3) + "f" : null,
    (s) => s.endsWith("ed") && s.length > 3 ? s.slice(0, -2) : null,
    (s) => s.endsWith("d") && s.length > 2 ? s.slice(0, -1) : null,
    (s) => s.endsWith("ing") && s.length > 4 ? s.slice(0, -3) : null,
    (s) => s.endsWith("ing") && s.length > 4 ? s.slice(0, -3) + "e" : null,
    (s) => s.endsWith("ning") && s.length > 5 ? s.slice(0, -4) : null,
    (s) => s.endsWith("er") && s.length > 3 ? s.slice(0, -2) : null,
    (s) => s.endsWith("ger") && s.length > 4 ? s.slice(0, -3) : null,
    (s) => s.endsWith("est") && s.length > 4 ? s.slice(0, -3) : null,
    (s) => s.endsWith("ly") && s.length > 3 ? s.slice(0, -2) : null,
    (s) => s.endsWith("ily") && s.length > 4 ? s.slice(0, -3) + "y" : null
  ];

  for (const fn of rules) {
    const base = fn(w);
    if (base && allowed.has(base)) return true;
  }
  return false;
}

const sandbox = { window: {} };
loadBrowserScript(path.join(__dirname, "data", "shared.js"), sandbox);
loadBrowserScript(path.join(__dirname, "data", "a1.js"), sandbox);
loadBrowserScript(path.join(__dirname, "data", "a1-part2.js"), sandbox);

const shared = sandbox.window.LINGUA_SHARED;
const a1 = sandbox.window.LINGUA_A1;

const allowed = new Set([
  ...shared.structureWords.map((w) => w.toLowerCase()),
  ...Object.keys(shared.properNouns).map((w) => w.toLowerCase())
]);

const seenGlobal = new Map();
let errors = 0;

console.log(`\n=== LinguaAnime A1 Doğrulama (${a1.sets.length} set) ===\n`);

for (const set of a1.sets) {
  const issues = [];

  if (set.words.length !== 30) {
    issues.push(`Kelime sayısı 30 değil: ${set.words.length}`);
  }

  for (const w of set.words) {
    const key = w.en.toLowerCase();
    if (seenGlobal.has(key)) {
      issues.push(`Tekrar eden kelime "${w.en}" (önceki: ${seenGlobal.get(key)})`);
    } else {
      seenGlobal.set(key, set.id);
    }
    allowed.add(key);
  }

  const unknownSent = new Set();
  for (const s of set.sentences) {
    for (const tok of tokenize(s.en)) {
      if (!isAllowed(tok, allowed)) unknownSent.add(tok.toLowerCase());
    }
  }
  if (unknownSent.size > 0) {
    issues.push(`Cümlelerde bilinmeyen: ${[...unknownSent].sort().join(", ")}`);
  }

  const unknownStory = new Set();
  for (const tok of tokenize(set.story.en)) {
    if (!isAllowed(tok, allowed)) unknownStory.add(tok.toLowerCase());
  }
  if (unknownStory.size > 0) {
    issues.push(`Hikayede bilinmeyen: ${[...unknownStory].sort().join(", ")}`);
  }

  if (issues.length === 0) {
    console.log(`✅ ${set.id} (${set.words.length} kelime) — TEMİZ`);
  } else {
    errors += issues.length;
    console.log(`❌ ${set.id}:`);
    for (const msg of issues) console.log(`   - ${msg}`);
  }
}

console.log(`\nToplam benzersiz kelime: ${seenGlobal.size}`);
console.log(errors === 0 ? "🎉 DOĞRULAMA BAŞARILI: 0 HATA!\n" : `⚠️ Toplam ${errors} hata bulundu.\n`);
process.exit(errors === 0 ? 0 : 1);
