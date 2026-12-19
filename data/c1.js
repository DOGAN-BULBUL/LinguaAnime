// LinguaAnime — C1 Tema Planı (1.200 kelime, 40 set — Yakında)
window.LINGUA_C1 = {
  levelId: "C1",
  status: "soon",
  targetWords: 1200,
  targetSets: 40,
  sets: Array.from({ length: 40 }, (_, i) => ({
    id: `c1-s${String(i + 1).padStart(2, "0")}`,
    order: i + 1,
    title: i === 0 ? "Yedi Anahtarın Yankısı" : i === 29 ? "Malrik'in Gerçek Yüzü" : i === 39 ? "C1 Finali: Közlerin Şafağı" : `C1 Bölüm ${i + 1}`,
    theme: "Derin psikoloji, kadim mitoloji, fedakarlık ve final savaşı"
  }))
};
