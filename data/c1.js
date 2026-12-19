// LinguaAnime — C1 Tema Planı: Kül Kralı & Son Şafak (1.200 kelime, 40 set — Yakında)
window.LINGUA_C1 = {
  levelId: "C1",
  status: "soon",
  targetWords: 1200,
  targetSets: 40,
  sets: Array.from({ length: 40 }, (_, i) => ({
    id: `c1-s${String(i + 1).padStart(2, "0")}`,
    order: i + 1,
    title: i === 0 ? "Yarığın Gerçeği" : i === 29 ? "Vael'in İtirafı" : i === 39 ? "C1 Finali: Kanlı Şafak" : `C1 Bölüm ${i + 1}`,
    theme: "Psikolojik çöküş, büyük ihanet, ölümüne düello ve bedelli son"
  }))
};
