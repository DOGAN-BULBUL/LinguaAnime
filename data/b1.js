// LinguaAnime — B1 Tema Planı: Birlikte Çürüme & İhanet (1.100 kelime, 37 set — Yakında)
window.LINGUA_B1 = {
  levelId: "B1",
  status: "soon",
  targetWords: 1100,
  targetSets: 37,
  sets: Array.from({ length: 37 }, (_, i) => ({
    id: `b1-s${String(i + 1).padStart(2, "0")}`,
    order: i + 1,
    title: i === 0 ? "Mahkeme ve Zincir" : i === 18 ? "Birlikteki Hain" : i === 36 ? "B1 Finali: Kael'in İhaneti" : `B1 Bölüm ${i + 1}`,
    theme: "İç savaş, ihanet, komutan kayıpları ve siyasi entrika"
  }))
};
