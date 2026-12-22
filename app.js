// LinguaAnime — Kül ve Demir (Ash & Iron) Interactive Application
// Multi-level 4-Step Flow (A1: 20 sets / 600 words | A2: Sets 1–5 / 150 words playable + Sets 6–30 roadmap)

const STORAGE_KEY = "lingua_anime_ash_iron_v3";
const SHARED = window.LINGUA_SHARED;
const A1_SETS = window.LINGUA_A1.sets;
const A2_ALL_SETS = window.LINGUA_A2.sets;
const A2_PLAYABLE = A2_ALL_SETS.filter((s) => s.status === "ready");
const B1_ALL_SETS = window.LINGUA_B1.sets;
const B1_PLAYABLE = B1_ALL_SETS.filter((s) => s.status === "ready");
const B2_ALL_SETS = window.LINGUA_B2.sets;
const B2_PLAYABLE = B2_ALL_SETS.filter((s) => s.status === "ready");
const ALL_PLAYABLE_SETS = [...A1_SETS, ...A2_PLAYABLE, ...B1_PLAYABLE, ...B2_PLAYABLE];

const LEVEL_ROADMAPS = {
  A2: window.LINGUA_A2,
  B1: window.LINGUA_B1,
  B2: window.LINGUA_B2,
  C1: window.LINGUA_C1
};

function getDefaultState() {
  return {
    xp: 0,
    streak: 1,
    lastActiveDate: new Date().toISOString().slice(0, 10),
    theme: "dark",
    learnedWords: [],
    completedSets: [],
    perfectQuizSets: [],
    earnedBadges: [],
    currentView: "home",      // home | level | set | saga | profile
    activeLevelId: "A1",
    activeSetId: "a1-s01",
    activeStep: "cards",      // cards | sentences | quiz | story
    showAllSentTr: false,
    showStoryTr: false
  };
}

let state = loadState();
let cardIdx = 0;
let cardFlipped = false;
let sentOpenTr = {};
let quizIdx = 0;
let quizScore = 0;
let quizAnswered = false;
let compAnswers = {};

const WORD_DICT = buildDictionary();

function buildDictionary() {
  const dict = {};
  ALL_PLAYABLE_SETS.forEach((set) => {
    set.words.forEach((w) => {
      dict[w.en.toLowerCase()] = {
        en: w.en,
        tr: w.tr,
        meta: `${set.levelId} • ${set.title}`
      };
    });
  });
  Object.entries(SHARED.properNouns).forEach(([k, info]) => {
    dict[k] = {
      en: info.name,
      tr: info.type,
      meta: info.desc,
      isProper: true
    };
  });
  const structTr = {
    i: "ben", you: "sen / siz", he: "o (erkek)", she: "o (kadın)", it: "o", we: "biz", they: "onlar",
    me: "beni / bana", him: "onu / ona", her: "onu / ona", us: "bizi / bize", them: "onları / onlara",
    my: "benim", your: "senin", his: "onun", its: "onun", our: "bizim", their: "onların",
    am: "-im (olmak)", is: "-dir (olmak)", are: "-sin/-ler (olmak)", was: "idi", were: "idiler", be: "olmak",
    do: "yapmak / yardımcı", does: "yapar", did: "yaptı", done: "yapılmış",
    have: "sahip olmak", has: "sahip", had: "sahipti",
    a: "bir", an: "bir", the: "belirli artikel",
    this: "bu", that: "şu / o", these: "bunlar", those: "şunlar",
    and: "ve", but: "ama", or: "veya", so: "bu yüzden", because: "çünkü", if: "eğer", when: "-dığında", then: "sonra", also: "ayrıca",
    in: "içinde / -de", on: "üzerinde", at: "-de / -da", to: "-e / -a", for: "için", of: "-in / -ın", with: "ile", from: "-den", by: "tarafından", into: "içine", out: "dışarı", up: "yukarı", down: "aşağı", over: "üzerinde", under: "altında", near: "yakınında", about: "hakkında", after: "sonra", before: "önce", between: "arasında", through: "içinden", off: "kapalı / uzak", away: "uzakta",
    not: "değil", no: "hayır", yes: "evet", very: "çok", too: "da / çok", here: "burada", there: "orada", now: "şimdi", will: "-ecek", can: "-ebilmek", could: "-ebildi", would: "-erdi", should: "-meli", must: "-malı",
    who: "kim", what: "ne", where: "nerede", why: "neden", how: "nasıl", which: "hangisi",
    all: "hepsi", some: "bazı", any: "herhangi", many: "birçok", much: "çok", more: "daha fazla", most: "en çok", one: "bir", two: "iki",
    please: "lütfen", hello: "merhaba", as: "olarak / gibi", like: "gibi", cannot: "yapamaz", than: "-den daha", until: "-e kadar", even: "bile", ever: "hiç", once: "bir kez", well: "iyi / pekala", something: "bir şey", put: "koymak", take: "almak", broke: "kırdı", fell: "düştü", kept: "tuttu", feet: "ayaklar", real: "gerçek", great: "büyük", top: "üst", ground: "yer / zemin", tonight: "bu gece", wooden: "ahşap", dead: "ölü", die: "ölmek", kill: "öldürmek", burn: "yanmak", hit: "vurmak", cut: "kesmek", gone: "gitti", left: "kaldı / sol", still: "hala", only: "sadece", back: "geri", again: "tekrar", blood: "kan", fire: "ateş", red: "kırmızı", live: "yaşamak", life: "hayat", men: "adamlar", iron: "demir", broken: "kırık", death: "ölüm", already: "çoktan", ago: "önce", came: "geldi", half: "yarım", next: "sonraki", later: "sonra", little: "küçük", low: "alçak", lie: "yatmak / yalan", lies: "yatıyor", ahead: "ileride", behind: "arkada"
  };
  Object.entries(structTr).forEach(([k, tr]) => {
    if (!dict[k]) dict[k] = { en: k, tr, meta: "Yapı kelimesi" };
  });
  return dict;
}

function lookupWord(raw) {
  const w = raw.replace(/[^a-zA-Z']/g, "").toLowerCase();
  if (!w) return null;
  if (WORD_DICT[w]) return WORD_DICT[w];
  const baseCandidates = [
    w.endsWith("s") ? w.slice(0, -1) : null,
    w.endsWith("es") ? w.slice(0, -2) : null,
    w.endsWith("ies") ? w.slice(0, -3) + "y" : null,
    w.endsWith("ves") ? w.slice(0, -3) + "f" : null,
    w.endsWith("ed") ? w.slice(0, -2) : null,
    w.endsWith("d") ? w.slice(0, -1) : null,
    w.endsWith("ing") ? w.slice(0, -3) : null,
    w.endsWith("ing") ? w.slice(0, -3) + "e" : null,
    w.endsWith("er") ? w.slice(0, -2) : null,
    w.endsWith("ly") ? w.slice(0, -2) : null
  ];
  for (const c of baseCandidates) {
    if (c && WORD_DICT[c]) return { ...WORD_DICT[c], en: w };
  }
  return { en: w, tr: "Bağlam kelimesi", meta: "" };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultState();
    const parsed = JSON.parse(raw);
    const merged = { ...getDefaultState(), ...parsed };
    const today = new Date().toISOString().slice(0, 10);
    if (merged.lastActiveDate !== today) {
      const prev = new Date(merged.lastActiveDate);
      const diff = Math.round((new Date(today) - prev) / 86400000);
      merged.streak = diff === 1 ? merged.streak + 1 : 1;
      merged.lastActiveDate = today;
    }
    return merged;
  } catch {
    return getDefaultState();
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore quota issues
  }
  updateHeader();
}

function updateHeader() {
  document.getElementById("xpCount").textContent = state.xp;
  document.getElementById("streakCount").textContent = state.streak;
  document.documentElement.setAttribute("data-theme", state.theme);
  document.getElementById("themeToggle").textContent = state.theme === "dark" ? "☀️" : "🌙";
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    const v = btn.dataset.view;
    const isActive = state.currentView === v || (v === "home" && (state.currentView === "level" || state.currentView === "set"));
    btn.classList.toggle("active", isActive);
  });
}

function toast(msg) {
  const box = document.getElementById("toastContainer");
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  box.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transform = "translateX(20px)";
    el.style.transition = "all 0.25s ease";
    setTimeout(() => el.remove(), 260);
  }, 2800);
}

function addXP(amount, reason) {
  state.xp += amount;
  saveState();
  if (reason) toast(`+${amount} XP • ${reason}`);
  checkBadges();
}

function checkBadges() {
  const grant = (id) => {
    if (!state.earnedBadges.includes(id)) {
      state.earnedBadges.push(id);
      const b = SHARED.badges.find((x) => x.id === id);
      if (b) toast(`${b.icon} Rozet kazanıldı: ${b.title}!`);
      saveState();
    }
  };
  if (state.learnedWords.length >= 1) grant("first-word");
  if (state.completedSets.includes("a1-s01")) grant("set-1-done");
  if (state.completedSets.length >= 5) grant("set-5-done");
  if (state.completedSets.length >= 10) grant("set-10-done");
  if (state.perfectQuizSets.length >= 1) grant("quiz-master");
  if (A1_SETS.every((s) => state.completedSets.includes(s.id))) grant("a1-saga-done");
  if (state.completedSets.includes("a2-s01")) grant("a2-started");
  if (state.completedSets.includes("b1-s01")) grant("b1-started");
  if (state.completedSets.includes("b2-s01")) grant("b2-started");
}

function speak(text, rate = 0.92) {
  if (!("speechSynthesis" in window)) {
    toast("Tarayıcın sesli okumayı desteklemiyor.");
    return;
  }
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US";
  u.rate = rate;
  const voices = window.speechSynthesis.getVoices();
  const pref = voices.find((v) => v.lang === "en-US" && /Samantha|Aria|Google|Natural/i.test(v.name)) || voices.find((v) => v.lang.startsWith("en"));
  if (pref) u.voice = pref;
  window.speechSynthesis.speak(u);
}

function getSet(id) {
  return ALL_PLAYABLE_SETS.find((s) => s.id === id) || A1_SETS[0];
}

function getSetsForLevel(levelId) {
  if (levelId === "A1") return A1_SETS;
  if (levelId === "A2") return A2_ALL_SETS;
  if (levelId === "B1") return B1_ALL_SETS;
  if (levelId === "B2") return B2_ALL_SETS;
  return LEVEL_ROADMAPS[levelId]?.sets || [];
}

function getPlayableForLevel(levelId) {
  return ALL_PLAYABLE_SETS.filter((s) => s.levelId === levelId);
}

function isSetUnlocked(set) {
  if (set.status === "soon") return false;
  if (set.id === "a1-s01" || set.id === "a2-s01" || set.id === "b1-s01" || set.id === "b2-s01") return true;
  const levelPlayable = getPlayableForLevel(set.levelId);
  const prev = levelPlayable.find((s) => s.order === set.order - 1);
  return prev ? state.completedSets.includes(prev.id) : true;
}

function navigate(view, opts = {}) {
  hidePopover();
  state.currentView = view;
  if (opts.levelId) state.activeLevelId = opts.levelId;
  if (opts.setId) {
    state.activeSetId = opts.setId;
    const found = getSet(opts.setId);
    state.activeLevelId = found.levelId;
    cardIdx = 0;
    cardFlipped = false;
    sentOpenTr = {};
    quizIdx = 0;
    quizScore = 0;
    quizAnswered = false;
    compAnswers = {};
  }
  if (opts.step) {
    state.activeStep = opts.step;
    if (opts.step === "quiz") {
      quizIdx = 0;
      quizScore = 0;
      quizAnswered = false;
    }
  }
  saveState();
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showPopover(target, rawWord) {
  const info = lookupWord(rawWord);
  if (!info) return;
  const pop = document.getElementById("wordPopover");
  document.getElementById("popoverEn").textContent = rawWord.replace(/[^a-zA-Z'-]/g, "");
  document.getElementById("popoverIpa").textContent = info.isProper ? "⭐ Özel Ad" : "";
  document.getElementById("popoverTr").textContent = info.tr;
  document.getElementById("popoverMeta").textContent = info.meta || "";
  document.getElementById("popoverSpeak").onclick = () => speak(info.en);

  const rect = target.getBoundingClientRect();
  pop.classList.add("open");
  pop.setAttribute("aria-hidden", "false");
  pop.style.top = `${Math.min(window.innerHeight - 160, Math.max(14, rect.bottom + 8))}px`;
  pop.style.left = `${Math.min(window.innerWidth - 295, Math.max(12, rect.left - 30))}px`;
  speak(info.en);
}

function hidePopover() {
  const pop = document.getElementById("wordPopover");
  pop.classList.remove("open");
  pop.setAttribute("aria-hidden", "true");
}

function tokenizeHTML(text, currentSetWords = []) {
  const cur = new Set(currentSetWords.map((w) => w.toLowerCase()));
  const proper = new Set(Object.keys(SHARED.properNouns));
  return text.split(/(\s+)/).map((part) => {
    if (/^\s+$/.test(part)) return part;
    const clean = part.replace(/[^a-zA-Z]/g, "").toLowerCase();
    let cls = "tok";
    if (proper.has(clean)) cls += " tok-proper";
    else if (cur.has(clean)) cls += " tok-current";
    return `<span class="${cls}" data-word="${part.replace(/"/g, "&quot;")}">${part}</span>`;
  }).join("");
}

function renderStoryImage(story, set) {
  return `
    <div class="saga-img-box">
      <img src="${story.image}" alt="${story.title}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" />
      <div class="saga-placeholder" style="display:none">
        <span>⚔️🩸</span>
        <strong>${story.title}</strong>
        <small>Görsel slotu: <code>${story.image}</code> — Kota yenilendiğinde üretilecek (${set.levelId} Set ${set.order})</small>
      </div>
    </div>
  `;
}

function renderChapterThumb(set) {
  return `
    <div class="chapter-thumb">
      <img src="${set.story.image}" alt="${set.story.title}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" />
      <div class="thumb-fallback" style="display:none">
        <span>⚔️</span>
        ${set.levelId} Bölüm ${set.order}
      </div>
      <span class="thumb-tag">${set.levelId} • B${set.order}</span>
    </div>
  `;
}

function renderFooter() {
  return `
    <footer class="site-footer">
      <span><strong>LinguaAnime</strong> — Kül ve Demir (Ash & Iron) • 2.910/5.000 kelime oynanabilir</span>
      <span>İlerleme tarayıcında saklanır • <a href="https://github.com/DOGAN-BULBUL/LinguaAnime" target="_blank" rel="noopener">GitHub Repo</a></span>
    </footer>
  `;
}

// ================= RENDERERS =================
function render() {
  const root = document.getElementById("appRoot");
  updateHeader();

  let html = "";
  if (state.currentView === "home") html = renderHome();
  else if (state.currentView === "level") html = renderLevel();
  else if (state.currentView === "set") html = renderSet();
  else if (state.currentView === "saga") html = renderSaga();
  else html = renderProfile();

  root.innerHTML = html + renderFooter();

  if (state.currentView === "home") bindHome();
  else if (state.currentView === "level") bindLevel();
  else if (state.currentView === "set") bindSet();
  else if (state.currentView === "saga") bindSaga();
  else bindProfile();

  root.querySelectorAll(".tok").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      showPopover(el, el.dataset.word);
    });
  });
}

function renderHome() {
  const learned = state.learnedWords.length;
  const pct5k = Math.min(100, (learned / SHARED.totalTargetWords) * 100);
  const doneSets = state.completedSets.length;
  const totalReadyWords = ALL_PLAYABLE_SETS.length * 30;

  return `
    <section class="hero">
      <div>
        <div class="hero-tag">⚔️ Karanlık Seinen Anime Sagası • A1 + A2 Hazır</div>
        <h1><span>${SHARED.saga.title}</span> ile İngilizceyi Keşfet</h1>
        <p>${SHARED.saga.tagline} Her 30 kelimelik sette <strong>4 adım</strong>: 3D Flashcard → Günlük Cümleler → 8 Soruluk Test → Hikaye Bölümü.</p>
        <div class="hero-actions">
          <button class="btn btn-pink" id="startA1Btn">⚔️ A1 Set 1'e Başla</button>
          <button class="btn btn-primary" id="startA2Btn">🗡️ A2'ye Geç (Yeni!)</button>
          <button class="btn btn-soft" id="openSagaBtn">📖 Bölüm Galerisi (${ALL_PLAYABLE_SETS.length})</button>
        </div>
      </div>
      <div class="hero-saga-art">
        <span class="hero-art-badge">SEİNEN • DARK FANTASY</span>
        <img class="hero-bg-img" src="assets/a1-s05.jpg" alt="Kül ve Demir — Ren ve Mira iblise karşı" />
        <small style="opacity:0.9;position:relative;z-index:2">${SHARED.saga.enTitle} • A1 (20) + A2 (30) + B1 (37) + B2 (10)</small>
        <strong style="font-size:1.3rem;position:relative;z-index:2">Ren, Mira, Toma & Kül Kralı Vael</strong>
      </div>
    </section>

    <section class="summary-strip">
      <div class="stat-card">
        <div class="stat-label">Öğrenilen Kelime</div>
        <div class="stat-val">${learned} <span style="font-size:0.88rem;color:var(--text-muted)">/ 5.000</span></div>
        <div class="progress-track"><div class="progress-fill" style="width:${Math.max(pct5k, learned ? 2 : 0)}%"></div></div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Tamamlanan Set</div>
        <div class="stat-val">${doneSets} <span style="font-size:0.88rem;color:var(--text-muted)">/ ${ALL_PLAYABLE_SETS.length}</span></div>
        <div class="progress-track"><div class="progress-fill" style="width:${(doneSets / ALL_PLAYABLE_SETS.length) * 100}%"></div></div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Hazır Kelime</div>
        <div class="stat-val">${totalReadyWords}</div>
        <div style="font-size:0.78rem;color:var(--green);font-weight:700;margin-top:6px">A1+A2+B1+B2 (2.910)</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Rozetler</div>
        <div class="stat-val">${state.earnedBadges.length} <span style="font-size:0.88rem;color:var(--text-muted)">/ ${SHARED.badges.length}</span></div>
      </div>
    </section>

    <div class="section-head">
      <div>
        <h2>Global Seviye Kartları (5.000 Kelime)</h2>
        <p>A1, A2 ve B1 TAMAM! B2'nin ilk 10 seti (300 kelime) eklendi — toplam 2.910 benzersiz kelime!</p>
      </div>
    </div>

    <section class="levels-grid">
      ${SHARED.levels.map((lvl) => {
        const isReady = lvl.status === "ready";
        const playable = getPlayableForLevel(lvl.id);
        const doneInLvl = playable.filter((s) => state.completedSets.includes(s.id)).length;
        const pct = isReady && lvl.targetSets ? Math.round((doneInLvl / lvl.targetSets) * 100) : 0;
        return `
          <article class="level-card ${isReady ? "" : "coming-soon"}">
            <div class="level-top">
              <span class="level-badge" style="background:${lvl.gradient}">${lvl.id}</span>
              <span class="range-chip">${lvl.rangeLabel}</span>
            </div>
            <h3>${lvl.title}</h3>
            <p>${lvl.description}</p>
            <div>
              <div style="display:flex;justify-content:space-between;font-size:0.8rem;color:var(--text-muted);font-weight:600">
                <span>${isReady ? `Hazır: ${playable.length} / ${lvl.targetSets} set` : `${lvl.targetSets} set × 30 kelime`}</span>
                <span>${isReady ? `%${pct}` : "Yakında"}</span>
              </div>
              <div class="progress-track"><div class="progress-fill" style="width:${pct}%;background:${lvl.gradient}"></div></div>
            </div>
            <div class="level-footer">
              <span style="font-size:0.82rem;color:var(--text-muted)">🏅 ${lvl.badge}</span>
              <button class="btn ${isReady ? "btn-primary" : "btn-soft"} btn-sm" data-open-level="${lvl.id}">
                ${isReady ? "Setleri Aç →" : "Planı Gör"}
              </button>
            </div>
          </article>
        `;
      }).join("")}
    </section>
  `;
}

function bindHome() {
  document.getElementById("startA1Btn")?.addEventListener("click", () => navigate("set", { setId: "a1-s01", step: "cards" }));
  document.getElementById("startA2Btn")?.addEventListener("click", () => navigate("set", { setId: "a2-s01", step: "cards" }));
  document.getElementById("openSagaBtn")?.addEventListener("click", () => navigate("saga"));
  document.querySelectorAll("[data-open-level]").forEach((btn) => {
    btn.addEventListener("click", () => navigate("level", { levelId: btn.dataset.openLevel }));
  });
}

function renderLevel() {
  const lvl = SHARED.levels.find((l) => l.id === state.activeLevelId) || SHARED.levels[0];
  const sets = getSetsForLevel(lvl.id);

  if (lvl.status !== "ready") {
    return `
      <div class="back-bar">
        <button class="btn btn-soft btn-sm" id="backHomeBtn">← 5K Yol Haritasına Dön</button>
        <span class="range-chip">Yakında • Tema Planı</span>
      </div>
      <div class="section-head" style="margin-bottom:20px">
        <div>
          <span class="level-badge" style="background:${lvl.gradient};display:inline-block;margin-bottom:8px">${lvl.id}</span>
          <h2>${lvl.title} — ${lvl.subtitle}</h2>
          <p>${lvl.targetWords} kelime • ${lvl.targetSets} setlik tema planı.</p>
        </div>
      </div>
      <div class="sets-grid">
        ${sets.map((s) => `
          <article class="set-card" style="opacity:0.8">
            <div class="level-top"><span class="range-chip">Set ${s.order}</span><span class="range-chip">Yakında</span></div>
            <h3>${s.title}</h3>
            <p style="font-size:0.88rem;color:var(--text-muted)">${s.theme}</p>
          </article>
        `).join("")}
      </div>
    `;
  }

  return `
    <div class="back-bar">
      <button class="btn btn-soft btn-sm" id="backHomeBtn">← 5K Yol Haritasına Dön</button>
      <span class="range-chip">${lvl.id} • ${getPlayableForLevel(lvl.id).length} Hazır / ${lvl.targetSets} Set</span>
    </div>
    <div class="section-head" style="margin-bottom:22px">
      <div>
        <h2>${lvl.title}: ${lvl.subtitle}</h2>
        <p>Her sette: 1) Kelime Ezberi → 2) Günlük Cümleler → 3) 8 Soruluk Test → 4) Hikaye Bölümü.</p>
      </div>
    </div>
    <div class="sets-grid">
      ${sets.map((set) => {
        if (set.status === "soon") {
          return `
            <article class="set-card" style="opacity:0.68">
              <div class="level-top"><span class="range-chip">Set ${set.order}</span><span class="range-chip">Yakında</span></div>
              <h3>${set.title}</h3>
              <p style="font-size:0.88rem;color:var(--text-muted)">${set.theme}</p>
            </article>
          `;
        }
        const done = state.completedSets.includes(set.id);
        const unlocked = isSetUnlocked(set);
        const learnedInSet = set.words.filter((w) => state.learnedWords.includes(w.en.toLowerCase())).length;
        const pct = Math.round((learnedInSet / 30) * 100);
        return `
          <article class="set-card ${done ? "completed" : ""}">
            ${renderChapterThumb(set)}
            <div class="level-top">
              <span class="set-status ${done ? "done" : ""}">${done ? "✅ Tamamlandı" : unlocked ? "🔓 Açık" : "🔒 Kilitli"}</span>
              <span class="range-chip">${set.range}</span>
            </div>
            <h3>${set.title}</h3>
            <p style="font-size:0.88rem;color:var(--text-muted)">${set.theme}</p>
            <div>
              <div style="display:flex;justify-content:space-between;font-size:0.78rem;color:var(--text-muted);font-weight:600">
                <span>${learnedInSet} / 30 kelime</span>
                <span>+${set.xpReward} XP</span>
              </div>
              <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px">
              ${unlocked
                ? `<button class="btn btn-primary btn-sm" data-open-set="${set.id}" data-step="cards">Başla</button>
                   <button class="btn btn-pink btn-sm" data-open-set="${set.id}" data-step="story">Hikaye</button>`
                : `<button class="btn btn-soft btn-sm" data-open-set="${set.id}" data-step="story">👀 Önizle</button>`
              }
            </div>
          </article>
        `;
      }).join("")}
    </div>
  `;
}

function bindLevel() {
  document.getElementById("backHomeBtn")?.addEventListener("click", () => navigate("home"));
  document.querySelectorAll("[data-open-set]").forEach((btn) => {
    btn.addEventListener("click", () => navigate("set", { setId: btn.dataset.openSet, step: btn.dataset.step }));
  });
}

// ================= 4-STEP SET PLAYER =================
function renderSet() {
  const set = getSet(state.activeSetId);
  const done = state.completedSets.includes(set.id);
  let body = "";
  if (state.activeStep === "cards") body = renderCardsStep(set);
  else if (state.activeStep === "sentences") body = renderSentencesStep(set);
  else if (state.activeStep === "quiz") body = renderQuizStep(set);
  else body = renderStoryStep(set);

  return `
    <div class="back-bar">
      <button class="btn btn-soft btn-sm" id="backLevelBtn">← ${set.levelId} Setlerine Dön</button>
      <div style="display:flex;gap:8px;align-items:center">
        <span class="range-chip">${set.range}</span>
        ${done ? `<span class="set-status done">✅ Tamamlandı</span>` : ""}
      </div>
    </div>
    <div style="margin-bottom:16px">
      <h2>${set.levelId} • ${set.title}</h2>
      <p style="color:var(--text-muted);font-size:0.92rem">${set.theme}</p>
    </div>
    <div class="mode-tabs">
      <button class="mode-tab ${state.activeStep === "cards" ? "active" : ""}" data-step="cards">1. Kelime Ezberi (30)</button>
      <button class="mode-tab ${state.activeStep === "sentences" ? "active" : ""}" data-step="sentences">2. Günlük Cümleler</button>
      <button class="mode-tab ${state.activeStep === "quiz" ? "active" : ""}" data-step="quiz">3. Hızlı Test (8)</button>
      <button class="mode-tab ${state.activeStep === "story" ? "active" : ""}" data-step="story">4. Hikaye Bölümü</button>
    </div>
    ${body}
  `;
}

function renderCardsStep(set) {
  const w = set.words[cardIdx];
  const learned = state.learnedWords.includes(w.en.toLowerCase());
  const pct = Math.round(((cardIdx + 1) / 30) * 100);
  return `
    <div class="flashcard-wrap">
      <div class="flashcard-meta">
        <span>Kart ${cardIdx + 1} / 30</span>
        <span>${learned ? "✅ Öğrenildi" : "Yeni kelime"}</span>
      </div>
      <div class="progress-track" style="margin-bottom:16px"><div class="progress-fill" style="width:${pct}%"></div></div>
      <div class="flashcard-scene">
        <div class="flashcard ${cardFlipped ? "flipped" : ""}" id="flashcardEl">
          <div class="card-face card-front">
            <span class="pos-tag">${set.levelId} • Set ${set.order}</span>
            <div class="word-en">${w.en}</div>
            <div style="display:flex;gap:8px;margin-top:4px">
              <button class="icon-btn" id="speakWordBtn" title="Normal dinle">🔊</button>
              <button class="icon-btn" id="speakWordSlowBtn" title="Yavaş dinle">🐢</button>
            </div>
            <div class="card-hint">Çevirmek için tıkla (Boşluk) • Geçmek için Ok tuşları</div>
          </div>
          <div class="card-face card-back">
            <div class="word-tr">${w.tr}</div>
            <div class="example-box">
              <strong>${w.exEn}</strong>
              <span>${w.exTr}</span>
            </div>
            <button class="icon-btn" id="speakExBtn" title="Örnek cümleyi dinle">🔊</button>
          </div>
        </div>
      </div>
      <div class="flashcard-actions">
        <button class="btn btn-soft" id="prevCardBtn">← Önceki</button>
        <button class="btn btn-soft" id="repeatCardBtn">🔄 Tekrar Et</button>
        <button class="btn btn-success" id="knowCardBtn">✅ Öğrendim</button>
        <button class="btn btn-primary" id="nextCardBtn">Sonraki →</button>
      </div>
      <div style="text-align:center;margin-top:18px">
        <button class="btn btn-pink btn-sm" id="goSentencesBtn">2. Adıma Geç: Günlük Cümleler →</button>
      </div>
    </div>
    <div class="word-chips">
      ${set.words.map((item, idx) => {
        const l = state.learnedWords.includes(item.en.toLowerCase());
        return `<button class="word-chip ${l ? "learned" : ""}" data-jump-card="${idx}" style="${idx === cardIdx ? "border-color:var(--primary);box-shadow:0 0 0 2px var(--primary-soft)" : ""}">${idx + 1}. ${item.en}</button>`;
      }).join("")}
    </div>
  `;
}

function renderSentencesStep(set) {
  return `
    <div class="reader-card">
      <div class="strict-badge">✅ Sadece bu ana kadar öğrenilmiş kelimeler + yapı kelimeleri</div>
      <h3>Günlük Hayat Cümleleri (${set.sentences.length} cümle)</h3>
      <p style="color:var(--text-muted);font-size:0.9rem;margin-top:4px">Kelimelere tıklayarak anlamını görebilir, her cümleyi sesli dinleyebilirsin.</p>
      <div style="display:flex;gap:10px;margin-top:14px;flex-wrap:wrap">
        <button class="btn btn-soft btn-sm" id="toggleAllSentTrBtn">${state.showAllSentTr ? "🙈 Tüm Çevirileri Gizle" : "👁️ Tüm Çevirileri Göster"}</button>
      </div>
      <div class="sentence-list">
        ${set.sentences.map((s, i) => {
          const isOpen = state.showAllSentTr || !!sentOpenTr[i];
          return `
            <div class="sentence-item">
              <div class="sentence-top">
                <div class="sentence-en">${i + 1}. ${tokenizeHTML(s.en, set.words.map((w) => w.en))}</div>
                <div style="display:flex;gap:6px;flex-shrink:0">
                  <button class="icon-btn" style="width:34px;height:34px;font-size:0.9rem" data-s-speak="${i}" title="Dinle">🔊</button>
                  <button class="icon-btn" style="width:34px;height:34px;font-size:0.85rem" data-s-slow="${i}" title="Yavaş dinle">🐢</button>
                  <button class="btn btn-soft btn-sm" data-s-tr="${i}">${isOpen ? "Gizle" : "TR"}</button>
                </div>
              </div>
              ${isOpen ? `<div class="sentence-tr">${s.tr}</div>` : ""}
            </div>
          `;
        }).join("")}
      </div>
      <div style="display:flex;justify-content:flex-end;margin-top:22px">
        <button class="btn btn-primary" id="toQuizBtn">3. Adıma Geç: Hızlı Test (8) →</button>
      </div>
    </div>
  `;
}

function renderQuizStep(set) {
  const qs = set.quiz;
  if (quizIdx >= qs.length) {
    const pct = Math.round((quizScore / qs.length) * 100);
    if (pct === 100 && !state.perfectQuizSets.includes(set.id)) {
      state.perfectQuizSets.push(set.id);
      checkBadges();
    }
    return `
      <div class="quiz-card" style="text-align:center">
        <div style="font-size:3rem;margin-bottom:8px">${pct >= 75 ? "🎉" : "💪"}</div>
        <h2>Test Tamamlandı!</h2>
        <p style="color:var(--text-muted);margin:10px 0 20px">${qs.length} sorudan <strong>${quizScore}</strong> doğru (%${pct}).</p>
        <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
          <button class="btn btn-soft" id="retryQuizBtn">🔄 Yeniden Çöz</button>
          <button class="btn btn-pink" id="toStoryBtn">4. Adıma Geç: Hikaye Bölümü →</button>
        </div>
      </div>
    `;
  }
  const q = qs[quizIdx];
  const typeLabel = q.type === "meaning" ? "Kelime Anlamı" : q.type === "fill" ? "Boşluk Doldurma" : "Cümle Eşleştirme";
  return `
    <div class="quiz-card">
      <div class="flashcard-meta">
        <span>Soru ${quizIdx + 1} / ${qs.length}</span>
        <span class="quiz-type-badge">${typeLabel}</span>
      </div>
      <div class="progress-track"><div class="progress-fill" style="width:${(quizIdx / qs.length) * 100}%"></div></div>
      <div class="quiz-question" style="font-size:1.35rem">${q.q}</div>
      <div class="options-grid" style="grid-template-columns:1fr">
        ${q.options.map((opt, idx) => `<button class="option-btn" data-opt="${idx}">${opt}</button>`).join("")}
      </div>
    </div>
  `;
}

function renderStoryStep(set) {
  const st = set.story;
  const done = state.completedSets.includes(set.id);
  const idx = ALL_PLAYABLE_SETS.findIndex((s) => s.id === set.id);
  const nextSet = ALL_PLAYABLE_SETS[idx + 1];

  return `
    <div class="reader-card">
      <div class="strict-badge">⚔️ Kül ve Demir • ${set.levelId} Bölüm ${set.order}</div>
      <h2>${st.title}</h2>
      <p style="color:var(--text-muted);font-size:0.88rem;margin-top:4px">Her kelimeye tıklayarak anlamını/telaffuzunu gör. <span style="color:var(--amber);font-weight:700">Altın renkli</span> özel adlarda karakter bilgisi çıkar.</p>

      ${renderStoryImage(st, set)}

      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:10px">
        <button class="btn btn-primary btn-sm" id="speakStoryBtn">🔊 Hikayeyi Dinle</button>
        <button class="btn btn-soft btn-sm" id="speakStorySlowBtn">🐢 Yavaş Dinle</button>
        <button class="btn btn-soft btn-sm" id="toggleStoryTrBtn">${state.showStoryTr ? "🙈 Türkçe Çeviriyi Gizle" : "👁️ Türkçe Çeviriyi Göster"}</button>
      </div>

      <div class="paragraph-box">
        ${tokenizeHTML(st.en, set.words.map((w) => w.en))}
      </div>

      <div class="legend">
        <span><i class="dot" style="background:var(--pink)"></i> Bu setin yeni kelimeleri</span>
        <span><i class="dot" style="background:var(--amber)"></i> Karakter / özel ad</span>
      </div>

      ${state.showStoryTr ? `<div class="translation-box"><strong>Türkçe Çeviri:</strong><br/>${st.tr}</div>` : ""}

      <div class="cliffhanger-box">⚡ Cliffhanger: ${st.cliffhanger}</div>

      <div style="margin-top:22px">
        <h3>Anlama Soruları</h3>
        ${st.questions.map((q, qi) => `
          <div class="comp-q">
            <h4>${qi + 1}. ${q.q}</h4>
            <div class="comp-opts">
              ${q.options.map((opt, oi) => {
                const picked = compAnswers[qi];
                let cls = "btn btn-soft btn-sm";
                let style = "";
                if (picked !== undefined) {
                  if (oi === q.answer) cls = "btn btn-success btn-sm";
                  else if (oi === picked) style = "background:rgba(231,76,60,0.2);color:var(--danger)";
                }
                return `<button class="${cls}" style="${style}" data-cq="${qi}" data-co="${oi}">${opt}</button>`;
              }).join("")}
            </div>
          </div>
        `).join("")}
      </div>

      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-top:24px">
        <button class="btn ${done ? "btn-soft" : "btn-success"}" id="completeSetBtn">
          ${done ? "✅ Set Tamamlandı" : `🎉 Seti Tamamla (+${set.xpReward} XP)`}
        </button>
        ${nextSet
          ? `<button class="btn btn-pink" id="nextSetBtn">Sonraki: ${nextSet.levelId} ${nextSet.title} →</button>`
          : `<button class="btn btn-pink" id="finishAllBtn">👑 Şu Anki Tüm Bölümler Tamam →</button>`
        }
      </div>
    </div>
  `;
}

function bindSet() {
  const set = getSet(state.activeSetId);
  document.getElementById("backLevelBtn")?.addEventListener("click", () => navigate("level", { levelId: set.levelId }));
  document.querySelectorAll(".mode-tab").forEach((btn) => {
    btn.addEventListener("click", () => navigate("set", { step: btn.dataset.step }));
  });

  if (state.activeStep === "cards") {
    const fc = document.getElementById("flashcardEl");
    fc?.addEventListener("click", (e) => {
      if (e.target.closest(".icon-btn")) return;
      cardFlipped = !cardFlipped;
      fc.classList.toggle("flipped", cardFlipped);
    });
    document.getElementById("speakWordBtn")?.addEventListener("click", (e) => { e.stopPropagation(); speak(set.words[cardIdx].en, 0.92); });
    document.getElementById("speakWordSlowBtn")?.addEventListener("click", (e) => { e.stopPropagation(); speak(set.words[cardIdx].en, 0.68); });
    document.getElementById("speakExBtn")?.addEventListener("click", (e) => { e.stopPropagation(); speak(set.words[cardIdx].exEn, 0.92); });
    document.getElementById("prevCardBtn")?.addEventListener("click", () => { cardIdx = (cardIdx - 1 + 30) % 30; cardFlipped = false; render(); });
    document.getElementById("nextCardBtn")?.addEventListener("click", () => { cardIdx = (cardIdx + 1) % 30; cardFlipped = false; render(); });
    document.getElementById("repeatCardBtn")?.addEventListener("click", () => { cardIdx = (cardIdx + 1) % 30; cardFlipped = false; toast("Tekrar listesine alındı."); render(); });
    document.getElementById("knowCardBtn")?.addEventListener("click", () => {
      const k = set.words[cardIdx].en.toLowerCase();
      if (!state.learnedWords.includes(k)) { state.learnedWords.push(k); addXP(5, `"${set.words[cardIdx].en}"`); }
      else saveState();
      if (cardIdx < 29) { cardIdx++; cardFlipped = false; render(); }
      else navigate("set", { step: "sentences" });
    });
    document.getElementById("goSentencesBtn")?.addEventListener("click", () => navigate("set", { step: "sentences" }));
    document.querySelectorAll("[data-jump-card]").forEach((b) => {
      b.addEventListener("click", () => { cardIdx = Number(b.dataset.jumpCard); cardFlipped = false; render(); });
    });
  } else if (state.activeStep === "sentences") {
    document.getElementById("toggleAllSentTrBtn")?.addEventListener("click", () => { state.showAllSentTr = !state.showAllSentTr; saveState(); render(); });
    document.querySelectorAll("[data-s-speak]").forEach((b) => b.addEventListener("click", () => speak(set.sentences[Number(b.dataset.sSpeak)].en, 0.92)));
    document.querySelectorAll("[data-s-slow]").forEach((b) => b.addEventListener("click", () => speak(set.sentences[Number(b.dataset.sSlow)].en, 0.68)));
    document.querySelectorAll("[data-s-tr]").forEach((b) => b.addEventListener("click", () => { const i = Number(b.dataset.sTr); sentOpenTr[i] = !sentOpenTr[i]; render(); }));
    document.getElementById("toQuizBtn")?.addEventListener("click", () => navigate("set", { step: "quiz" }));
  } else if (state.activeStep === "quiz") {
    document.getElementById("retryQuizBtn")?.addEventListener("click", () => { quizIdx = 0; quizScore = 0; quizAnswered = false; render(); });
    document.getElementById("toStoryBtn")?.addEventListener("click", () => navigate("set", { step: "story" }));
    document.querySelectorAll("[data-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (quizAnswered) return;
        quizAnswered = true;
        const chosen = Number(btn.dataset.opt);
        const q = set.quiz[quizIdx];
        document.querySelectorAll("[data-opt]").forEach((x) => { x.disabled = true; });
        if (chosen === q.answer) { btn.classList.add("correct"); quizScore++; addXP(10); }
        else { btn.classList.add("wrong"); document.querySelector(`[data-opt="${q.answer}"]`)?.classList.add("correct"); }
        setTimeout(() => { quizIdx++; quizAnswered = false; render(); }, 800);
      });
    });
  } else {
    document.getElementById("speakStoryBtn")?.addEventListener("click", () => speak(set.story.en, 0.92));
    document.getElementById("speakStorySlowBtn")?.addEventListener("click", () => speak(set.story.en, 0.68));
    document.getElementById("toggleStoryTrBtn")?.addEventListener("click", () => { state.showStoryTr = !state.showStoryTr; saveState(); render(); });
    document.querySelectorAll("[data-cq]").forEach((b) => {
      b.addEventListener("click", () => {
        const qi = Number(b.dataset.cq), oi = Number(b.dataset.co);
        compAnswers[qi] = oi;
        toast(oi === set.story.questions[qi].answer ? "✅ Doğru!" : "Tekrar dene!");
        render();
      });
    });
    document.getElementById("completeSetBtn")?.addEventListener("click", () => {
      set.words.forEach((w) => { const k = w.en.toLowerCase(); if (!state.learnedWords.includes(k)) state.learnedWords.push(k); });
      if (!state.completedSets.includes(set.id)) {
        state.completedSets.push(set.id);
        addXP(set.xpReward, `${set.levelId} ${set.title} tamamlandı!`);
      } else toast("Bu set zaten tamamlanmış.");
      render();
    });
    document.getElementById("nextSetBtn")?.addEventListener("click", () => {
      const idx = ALL_PLAYABLE_SETS.findIndex((s) => s.id === set.id);
      const next = ALL_PLAYABLE_SETS[idx + 1];
      if (next) navigate("set", { setId: next.id, step: "cards" });
    });
    document.getElementById("finishAllBtn")?.addEventListener("click", () => navigate("profile"));
  }
}

// ================= SAGA ARCHIVE + LORE =================
function renderSaga() {
  const loreList = Object.values(SHARED.properNouns);
  return `
    <div class="section-head" style="margin-bottom:18px">
      <div>
        <h2>${SHARED.saga.title} (${SHARED.saga.enTitle})</h2>
        <p>A1 (20), A2 (30), B1 (37) ve B2 (10) — toplam 97 karanlık seinen anime bölümü!</p>
      </div>
    </div>

    <div class="section-head" style="margin-bottom:12px">
      <h3 style="font-size:1.15rem">Karakterler & Dünya Rehberi</h3>
    </div>
    <div class="lore-grid">
      ${loreList.map((item) => `
        <article class="lore-card">
          <div class="lore-type">${item.type}</div>
          <h4>${item.name}</h4>
          <p>${item.desc}</p>
        </article>
      `).join("")}
    </div>

    <div class="section-head" style="margin-bottom:14px">
      <h3 style="font-size:1.25rem">Bölümler (${ALL_PLAYABLE_SETS.length} oynanabilir)</h3>
    </div>
    <div class="sets-grid">
      ${ALL_PLAYABLE_SETS.map((set) => {
        const unlocked = isSetUnlocked(set);
        const done = state.completedSets.includes(set.id);
        return `
          <article class="set-card ${done ? "completed" : ""}">
            ${renderChapterThumb(set)}
            <div class="level-top">
              <span class="set-status ${done ? "done" : ""}">${done ? "✅ Okundu" : unlocked ? "🔓 Açık" : "🔒 Kilitli"}</span>
              <span class="range-chip">${set.levelId} • B${set.order}</span>
            </div>
            <h3>${set.story.title}</h3>
            <p style="font-size:0.86rem;color:var(--text-muted)">⚡ ${set.story.cliffhanger}</p>
            <button class="btn ${unlocked ? "btn-pink" : "btn-soft"} btn-sm" data-read-ch="${set.id}">
              ${unlocked ? "📖 Bölümü Oku" : "👀 Önizle"}
            </button>
          </article>
        `;
      }).join("")}
    </div>
  `;
}

function bindSaga() {
  document.querySelectorAll("[data-read-ch]").forEach((btn) => {
    btn.addEventListener("click", () => navigate("set", { setId: btn.dataset.readCh, step: "story" }));
  });
}

// ================= PROFILE =================
function renderProfile() {
  return `
    <div class="section-head" style="margin-bottom:22px">
      <div>
        <h2>Rozetler & İlerleme</h2>
        <p>Tüm ilerleme tarayıcında otomatik kaydedilir.</p>
      </div>
      <button class="btn btn-soft btn-sm" id="resetBtn">🗑️ İlerlemeyi Sıfırla</button>
    </div>
    <div class="summary-strip">
      <div class="stat-card"><div class="stat-label">Toplam XP</div><div class="stat-val">${state.xp} ⭐</div></div>
      <div class="stat-card"><div class="stat-label">Günlük Seri</div><div class="stat-val">${state.streak} 🔥</div></div>
      <div class="stat-card"><div class="stat-label">Öğrenilen Kelime</div><div class="stat-val">${state.learnedWords.length}</div></div>
      <div class="stat-card"><div class="stat-label">Tamamlanan Set</div><div class="stat-val">${state.completedSets.length}</div></div>
    </div>
    <div class="badges-grid">
      ${SHARED.badges.map((b) => {
        const earned = state.earnedBadges.includes(b.id);
        return `
          <article class="badge-card ${earned ? "" : "locked"}">
            <div class="badge-icon">${b.icon}</div>
            <h3>${b.title}</h3>
            <p style="font-size:0.86rem;color:var(--text-muted);margin-top:6px">${b.desc}</p>
            <div style="margin-top:10px;font-size:0.78rem;font-weight:700;color:${earned ? "var(--green)" : "var(--text-muted)"}">${earned ? "✅ Kazanıldı" : "🔒 Kilitli"}</div>
          </article>
        `;
      }).join("")}
    </div>
  `;
}

function bindProfile() {
  document.getElementById("resetBtn")?.addEventListener("click", () => {
    if (confirm("Tüm ilerleme sıfırlansın mı?")) {
      state = getDefaultState();
      saveState();
      toast("İlerleme sıfırlandı.");
      render();
    }
  });
}

// ================= GLOBAL EVENTS =================
document.getElementById("brandBtn").addEventListener("click", () => navigate("home"));
document.querySelectorAll(".nav-btn").forEach((btn) => btn.addEventListener("click", () => navigate(btn.dataset.view)));
document.getElementById("themeToggle").addEventListener("click", () => { state.theme = state.theme === "dark" ? "light" : "dark"; saveState(); });
document.addEventListener("click", (e) => {
  if (!e.target.closest("#wordPopover") && !e.target.closest(".tok")) hidePopover();
});
document.addEventListener("keydown", (e) => {
  if (state.currentView === "set" && state.activeStep === "cards") {
    if (e.code === "Space") {
      e.preventDefault();
      cardFlipped = !cardFlipped;
      document.getElementById("flashcardEl")?.classList.toggle("flipped", cardFlipped);
    } else if (e.code === "ArrowRight") {
      cardIdx = (cardIdx + 1) % 30; cardFlipped = false; render();
    } else if (e.code === "ArrowLeft") {
      cardIdx = (cardIdx - 1 + 30) % 30; cardFlipped = false; render();
    }
  }
});

render();
