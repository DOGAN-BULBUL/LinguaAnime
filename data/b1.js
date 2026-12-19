// LinguaAnime — B1 Tema Planı (1.100 kelime, 37 set — Yakında)
window.LINGUA_B1 = {
  levelId: "B1",
  status: "soon",
  targetWords: 1100,
  targetSets: 37,
  sets: Array.from({ length: 37 }, (_, i) => ({
    id: `b1-s${String(i + 1).padStart(2, "0")}`,
    order: i + 1,
    title: i === 0 ? "Turnuva İlanı" : i === 18 ? "Akademideki Hain" : i === 36 ? "B1 Finali: Kırılan Güven" : `B1 Bölüm ${i + 1}`,
    theme: "Büyü turnuvası, dostluk sınanması ve akademi içi gizli entrika"
  }))
};
