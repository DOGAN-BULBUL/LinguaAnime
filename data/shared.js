// LinguaAnime — Shared Saga Metadata, Levels, Structure Words, Proper Nouns & Badges

window.LINGUA_SHARED = {
  totalTargetWords: 5000,

  saga: {
    id: "gate-of-embers",
    title: "Közlerin Kapısı",
    enTitle: "Gate of Embers",
    tagline: "Sıradan bir öğrenciden büyülü diyar Eldoria'nın son umuduna uzanan 5 seviyeli fantastik anime sagası.",
    artStyle: "Modern fantasy anime illustration (crisp line art, luminous cel shading, atmospheric Makoto Shinkai sky lighting, warm ember glow vs cool indigo shadows, NO text/watermarks)."
  },

  levels: [
    {
      id: "A1",
      title: "A1 Başlangıç",
      subtitle: "Uyanış, Gümüş Orman & İlk Anahtar",
      rangeLabel: "1 – 600 kelime",
      targetWords: 600,
      targetSets: 20,
      status: "ready",
      gradient: "linear-gradient(135deg, #ff6b6b 0%, #ffa94d 100%)",
      badge: "Köz Taşıyıcısı",
      description: "Kaito gizemli kapıdan Eldoria'ya düşer; Lyra ve yavru ejderha Ignis ile tanışıp Yıldız Akademisi'ne ulaşır. 20 set × 30 kelime tam oynanabilir!"
    },
    {
      id: "A2",
      title: "A2 Temel",
      subtitle: "Kayıp Krallık & İkinci Mühür",
      rangeLabel: "601 – 1.500 kelime",
      targetWords: 900,
      targetSets: 30,
      status: "soon",
      gradient: "linear-gradient(135deg, #6c5ce7 0%, #48c6ef 100%)",
      badge: "Aurelia İzci",
      description: "Aurelia'nın yıkılmış sarayında ikinci mühür aranır; Ignis büyür ve gölge casuslarının izi sürülür. (Tema planı hazır — Yakında)"
    },
    {
      id: "B1",
      title: "B1 Orta",
      subtitle: "Büyü Turnuvası & Gizli İhanet",
      rangeLabel: "1.501 – 2.600 kelime",
      targetWords: 1100,
      targetSets: 37,
      status: "soon",
      gradient: "linear-gradient(135deg, #00b894 0%, #55efc4 100%)",
      badge: "Akademi Şövalyesi",
      description: "Starfall Akademisi'nde büyük turnuva başlar, ama akademi içindeki bir hain Malrik'e bilgi sızdırır. (Tema planı hazır — Yakında)"
    },
    {
      id: "B2",
      title: "B2 Orta-İleri",
      subtitle: "Kül Taç & Krallıkların İttifakı",
      rangeLabel: "2.601 – 3.800 kelime",
      targetWords: 1200,
      targetSets: 40,
      status: "soon",
      gradient: "linear-gradient(135deg, #f39c12 0%, #f1c40f 100%)",
      badge: "Rün Muhafızı",
      description: "Parçalanmış krallıklar tek bayrak altında birleşmeye çalışırken Kaito geçmişinin gerçek yüzüyle karşılaşır. (Tema planı hazır — Yakında)"
    },
    {
      id: "C1",
      title: "C1 İleri",
      subtitle: "Son Kapı & Final Savaşı",
      rangeLabel: "3.801 – 5.000 kelime",
      targetWords: 1200,
      targetSets: 40,
      status: "soon",
      gradient: "linear-gradient(135deg, #a55eea 0%, #eb3b5a 100%)",
      badge: "Eldoria Efsanesi",
      description: "Yedi kapı anahtarı birleşir, Malrik ile son yüzleşme ve dünyalar arasındaki kadim fedakarlık başlar. (Tema planı hazır — Yakında)"
    }
  ],

  // Yapı kelimeleri (validate.js tarafından da izin verilen temel bağlaç/edat/zamir/çekimler)
  structureWords: [
    "i", "you", "he", "she", "it", "we", "they",
    "me", "him", "her", "us", "them",
    "my", "your", "his", "its", "our", "their",
    "am", "is", "are", "was", "were", "be", "been", "being",
    "do", "does", "did", "done",
    "have", "has", "had",
    "a", "an", "the",
    "this", "that", "these", "those",
    "and", "but", "or", "so", "because", "if", "when", "then", "also",
    "in", "on", "at", "to", "for", "of", "with", "from", "by", "into", "out", "up", "down", "over", "under", "near", "about", "after", "before", "between", "through", "off", "away",
    "not", "no", "yes", "very", "too", "here", "there", "now", "will", "can", "could", "would", "should", "must", "shall",
    "who", "what", "where", "why", "how", "which",
    "all", "some", "any", "many", "much", "more", "most", "one", "two",
    "please", "hello", "as", "like", "cannot", "than", "until", "even", "ever", "once", "well", "something", "put", "take", "broke", "fell", "kept", "feet", "real", "great", "top", "ground", "tonight", "wooden"
  ],

  // Karakter & Özel Adlar — bilinmeyen kelime sayılmaz, tıklanınca açıklaması çıkar
  properNouns: {
    kaito: {
      name: "Kaito",
      type: "Ana Karakter",
      desc: "Sıradan bir lise öğrencisi. Yasak kapıya dokunduğunda sol elinde parlayan rün izi belirdi. Dağınık koyu saçlı, kehribar gözlü, lacivert ceketli."
    },
    lyra: {
      name: "Lyra",
      type: "Ana Karakter",
      desc: "Yıkılan Aurelia Krallığı'ndan genç büyücü çırağı. Gümüş-beyaz örgülü saçlı, zümrüt gözlü, altın işlemeli turkuaz pelerinli. Kayıp ağabeyini arıyor."
    },
    ignis: {
      name: "Ignis",
      type: "Ejderha Yoldaş",
      desc: "Kırmızı taş yumurtadan çıkan küçük köz ejderhası. Altın boynuzlu ve sıcak turuncu kanatlı. Kaito'nun rün izine bağlı."
    },
    orin: {
      name: "Orin",
      type: "Usta Büyücü",
      desc: "Starfall Akademisi'nin gizemli yaşlı öğretmeni. Beyaz sakallı, pirinç gözlüklü, çivit mavisi cübbeli. Kapı'nın sırrını biliyor."
    },
    malrik: {
      name: "Malrik",
      type: "Ana Düşman",
      desc: "Kül Taç'ın gölge kralı. Mor çatlaklı obsidyen zırh giyer. Eldoria'yı yutmak için yedi Kapı Anahtarı'nı arıyor."
    },
    eldoria: {
      name: "Eldoria",
      type: "Büyülü Dünya",
      desc: "Kapı'nın ötesindeki kadim büyü diyarı. Ormanlar, uçan akademiler ve unutulmuş krallıklar barındırır."
    },
    aurelia: {
      name: "Aurelia",
      type: "Kayıp Krallık",
      desc: "Bir zamanlar ışık büyücülerinin yönettiği altın krallık. Malrik'in saldırısından sonra harabeye döndü."
    },
    starfall: {
      name: "Starfall",
      type: "Büyü Akademisi",
      desc: "Yıldızların altında yükselen dev akademi kulesi. Genç büyücüler burada rün ve ateş eğitimi alır."
    },
    solmere: {
      name: "Solmere",
      type: "Sınır Köyü",
      desc: "Gümüş Orman'ın kenarındaki fener ışıklı sıcak köy. Yolcuların sığınağı."
    }
  },

  badges: [
    { id: "first-word", title: "İlk Kıvılcım", icon: "🔥", desc: "İlk kelimeni öğren" },
    { id: "set-1-done", title: "Kapıdan Geçen", icon: "🚪", desc: "A1 Set 1'i (30 kelime) tamamla" },
    { id: "set-5-done", title: "Ejderha Dostu", icon: "🐉", desc: "5 set tamamla (150 kelime)" },
    { id: "set-10-done", title: "Fırtına Yolcusu", icon: "⛈️", desc: "10 set tamamla (300 kelime)" },
    { id: "quiz-master", title: "Keskin Zihin", icon: "⚡", desc: "Bir testte %100 doğru yap" },
    { id: "a1-saga-done", title: "Köz Taşıyıcısı", icon: "👑", desc: "A1'deki 20 setin tamamını bitir (600 kelime)" }
  ]
};
