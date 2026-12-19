// LinguaAnime — B2 Tema Planı: Kızıl Yarık & Savaş Konseyi (1.200 kelime, 40 set — Yakında)
window.LINGUA_B2 = {
  levelId: "B2",
  status: "soon",
  targetWords: 1200,
  targetSets: 40,
  sets: Array.from({ length: 40 }, (_, i) => ({
    id: `b2-s${String(i + 1).padStart(2, "0")}`,
    order: i + 1,
    title: i === 0 ? "Cephe Emri" : i === 19 ? "Kül Konseyi" : i === 39 ? "B2 Finali: Surların Çöküşü" : `B2 Bölüm ${i + 1}`,
    theme: "Büyük cephe savaşları, müttefiklerin ölümü ve ağır ahlaki ikilemler"
  }))
};
