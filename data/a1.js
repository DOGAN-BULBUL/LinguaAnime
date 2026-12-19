// LinguaAnime — A1: Kül ve Demir (Ash & Iron)
// Dark Fantasy Seinen Saga — 20 Set × 30 Benzersiz Kelime = 600 Kelime

(function () {
  function makeWords(list) {
    return list.map(([en, tr, exEn, exTr]) => ({ en, tr, exEn, exTr }));
  }

  function makeQuiz(words, sentences) {
    const pick = (i) => words[i % words.length];
    const d1 = (i) => words[(i + 5) % words.length].tr;
    const d2 = (i) => words[(i + 11) % words.length].tr;
    const d3 = (i) => words[(i + 17) % words.length].tr;
    const e1 = (i) => words[(i + 4) % words.length].en;
    const e2 = (i) => words[(i + 9) % words.length].en;
    const e3 = (i) => words[(i + 15) % words.length].en;

    const w0 = pick(0), w1 = pick(4), w2 = pick(8), w3 = pick(12), w4 = pick(16), w5 = pick(20), w7 = pick(28);
    const makeFill = (w) => {
      const re = new RegExp("\\b" + w.en.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "i");
      if (re.test(w.exEn)) return w.exEn.replace(re, "____");
      return "I see ____ here.";
    };
    const optsM = (w, i) => {
      const arr = [w.tr, d1(i), d2(i), d3(i)];
      const rot = i % 4;
      const rotated = arr.slice(rot).concat(arr.slice(0, rot));
      return { options: rotated, answer: rotated.indexOf(w.tr) };
    };
    const optsF = (w, i) => {
      const arr = [w.en, e1(i), e2(i), e3(i)];
      const rot = (i + 1) % 4;
      const rotated = arr.slice(rot).concat(arr.slice(0, rot));
      return { options: rotated, answer: rotated.indexOf(w.en) };
    };
    const matchTarget = sentences[0] || { en: w0.exEn, tr: w0.exTr };
    const matchOther1 = sentences[3] || { en: w2.exEn, tr: w2.exTr };
    const matchOther2 = sentences[6] || { en: w4.exEn, tr: w4.exTr };

    return [
      { type: "meaning", q: `"${w0.en}" kelimesinin Türkçe anlamı nedir?`, ...optsM(w0, 0) },
      { type: "meaning", q: `"${w1.en}" kelimesinin Türkçe anlamı nedir?`, ...optsM(w1, 4) },
      { type: "fill", q: `Boşluğu doldur: "${makeFill(w2)}"`, ...optsF(w2, 8) },
      { type: "fill", q: `Boşluğu doldur: "${makeFill(w3)}"`, ...optsF(w3, 12) },
      { type: "meaning", q: `"${w4.en}" kelimesinin Türkçe anlamı nedir?`, ...optsM(w4, 16) },
      { type: "fill", q: `Boşluğu doldur: "${makeFill(w5)}"`, ...optsF(w5, 20) },
      { type: "match", q: `Doğru çeviriyi seç: "${matchTarget.en}"`, options: [matchTarget.tr, matchOther1.tr, matchOther2.tr], answer: 0 },
      { type: "meaning", q: `"${w7.en}" kelimesinin Türkçe anlamı nedir?`, ...optsM(w7, 28) }
    ];
  }

  function makeSet(cfg) {
    const words = makeWords(cfg.words);
    const sentences = cfg.sentences.map(([en, tr]) => ({ en, tr }));
    return {
      id: cfg.id,
      levelId: "A1",
      order: cfg.order,
      title: cfg.title,
      range: `Kelime ${(cfg.order - 1) * 30 + 1} – ${cfg.order * 30}`,
      theme: cfg.theme,
      xpReward: 120 + (cfg.order * 5),
      words,
      sentences,
      quiz: makeQuiz(words, sentences),
      story: cfg.story
    };
  }

  const sets = [
    // ===================== SET 1 (1–30): Küllerin İçinde =====================
    makeSet({
      id: "a1-s01",
      order: 1,
      title: "Set 1: Küllerin İçinde",
      theme: "Baskın gecesi, uyanış, kan ve ateş",
      words: [
        ["door", "kapı", "The door is broken.", "Kapı kırık."],
        ["light", "ışık", "No light is here.", "Burada ışık yok."],
        ["dark", "karanlık", "This room is dark.", "Bu oda karanlık."],
        ["room", "oda", "Fire in the room.", "Odada ateş var."],
        ["open", "açık / açmak", "Open your eyes.", "Gözlerini aç."],
        ["close", "kapatmak / kapalı", "Close the door now.", "Kapıyı şimdi kapat."],
        ["wake", "uyanmak", "Wake up, Ren!", "Uyan, Ren!"],
        ["see", "görmek", "I see blood.", "Kan görüyorum."],
        ["look", "bakmak", "Look at my hand.", "Elime bak."],
        ["hear", "duymak", "I hear a voice.", "Bir ses duyuyorum."],
        ["voice", "ses", "A cold voice calls.", "Soğuk bir ses çağırıyor."],
        ["hand", "el", "Blood on my hand.", "Elimde kan var."],
        ["eye", "göz", "Cold red eyes.", "Soğuk kırmızı gözler."],
        ["name", "isim / ad", "My name is Ren.", "Benim adım Ren."],
        ["boy", "erkek / genç", "He is a young boy.", "O genç bir delikanlı."],
        ["student", "öğrenci / çırak", "I am no student now.", "Artık öğrenci değilim."],
        ["world", "dünya", "This world is dead.", "Bu dünya ölü."],
        ["new", "yeni", "A new war is here.", "Yeni bir savaş burada."],
        ["cold", "soğuk", "The room is cold.", "Oda soğuk."],
        ["warm", "sıcak", "Blood is warm.", "Kan sıcak."],
        ["ash", "kül", "Ash on the floor.", "Zeminde kül var."],
        ["stand", "ayağa kalkmak", "Stand up and look.", "Ayağa kalk ve bak."],
        ["walk", "yürümek", "Walk to the door.", "Kapıya yürü."],
        ["stop", "durmak", "Stop. Do not move.", "Dur. Kıpırdama."],
        ["go", "gitmek", "Go now!", "Şimdi git!"],
        ["come", "gelmek", "They come in the dark.", "Karanlıkta geliyorlar."],
        ["help", "yardım etmek", "No help comes.", "Yardım gelmiyor."],
        ["fear", "korku", "Cold fear is here.", "Soğuk korku burada."],
        ["say", "söylemek", "Say no more.", "Daha fazla söyleme."],
        ["wait", "beklemek", "Do not wait. Go!", "Bekleme. Git!"]
      ],
      sentences: [
        ["Fire. Blood. Go! No, stand up!", "Ateş. Kan. Koş! Hayır, ayağa kalk!"],
        ["Wake up. The room is dark.", "Uyan. Oda karanlık."],
        ["I see ash and blood on my hand.", "Elimde kül ve kan görüyorum."],
        ["The door is open. Cold dark is here.", "Kapı açık. Soğuk hava burada."],
        ["I hear a cold voice in the dark.", "Karanlıkta soğuk bir ses duyuyorum."],
        ["Red eyes look at me.", "Kırmızı gözler bana bakıyor."],
        ["He is dead. No help will come.", "O öldü. Hiç yardım gelmeyecek."],
        ["My name is Ren. I have fear, but I stand.", "Adım Ren. Korkum var ama ayaktayım."],
        ["Close the door. They are here.", "Kapıyı kapat. Buradalar."],
        ["Do not wait. Go now!", "Bekleme. Şimdi git!"]
      ],
      story: {
        title: "Bölüm 1: Ateş ve Kan",
        image: "assets/a1-s01.jpg",
        en: "Fire. Blood. Ash. I wake up in a dark room. My name is Ren. My eyes open. The room is cold, and the door is gone. I look at my hand. Blood. Warm blood. I stand up and walk out. The world is dark and dead. I hear a voice. \"Ren! Close your eyes! Do not look!\" I stop. Two red eyes look at me in the dark. No help comes. Only fear. \"They are here!\" the voice says. \"Wait? No — go!\"",
        tr: "Ateş. Kan. Kül. Karanlık bir odada uyanıyorum. Adım Ren. Gözlerim açılıyor. Oda soğuk ve kapı yok olmuş. Elime bakıyorum. Kan. Sıcak kan. Ayağa kalkıp dışarı yürüyorum. Dünya karanlık ve ölü. Bir ses duyuyorum. \"Ren! Gözlerini kapat! Bakma!\" Duruyorum. Karanlıkta iki kırmızı göz bana bakıyor. Yardım gelmiyor. Sadece korku. \"Buradalar!\" diye sesleniyor o ses. \"Beklemek mi? Hayır — git!\"",
        cliffhanger: "Karanlıkta iki kırmızı göz Ren'e kilitlendi — köyü yakanlar hala orada!",
        questions: [
          { q: "Ren uyandığında elinde ne görüyor?", options: ["Sıcak kan", "Bir anahtar", "Bir çiçek"], answer: 0 },
          { q: "Karanlıkta Ren'e ne bakıyor?", options: ["Köylüler", "İki kırmızı göz", "Bir at"], answer: 1 }
        ]
      }
    }),

    // ===================== SET 2 (31–60): Yıkılan Duvar =====================
    makeSet({
      id: "a1-s02",
      order: 2,
      title: "Set 2: Yıkılan Duvar",
      theme: "Kaçış, sayılar, taş yıkıntılar ve ilk kayıp",
      words: [
        ["three", "üç", "Three are dead.", "Üçü öldü."],
        ["four", "dört", "Four dark shapes.", "Dört karanlık siluet."],
        ["five", "beş", "Five steps back.", "Beş adım geri."],
        ["six", "altı", "Six doors burn.", "Altı kapı yanıyor."],
        ["seven", "yedi", "Seven dead men.", "Yedi ölü adam."],
        ["eight", "sekiz", "Eight cold stones.", "Sekiz soğuk taş."],
        ["nine", "dokuz", "Nine fires burn.", "Dokuz ateş yanıyor."],
        ["ten", "on", "Count to ten. Run.", "Ona kadar say. Koş."],
        ["stone", "taş", "Blood on cold stone.", "Soğuk taşta kan."],
        ["wall", "duvar", "The wall is down.", "Duvar yıkıldı."],
        ["floor", "zemin / yer", "He is on the floor.", "O yerde yatıyor."],
        ["step", "adım", "One step back.", "Bir adım geri."],
        ["run", "koşmak", "Run now, Ren!", "Şimdi koş, Ren!"],
        ["fall", "düşmek", "Do not fall!", "Düşme!"],
        ["touch", "dokunmak", "Do not touch blood.", "Kana dokunma."],
        ["push", "itmek", "Push the door!", "Kapıyı it!"],
        ["pull", "çekmek", "Pull him up!", "Onu yukarı çek!"],
        ["call", "seslenmek / çağırmak", "No one answers my call.", "Seslenişime kimse yanıt vermiyor."],
        ["find", "bulmak", "Find the dead.", "Ölüleri bul."],
        ["count", "saymak", "I count the dead.", "Ölüleri sayıyorum."],
        ["key", "anahtar", "No key for this.", "Bunun için anahtar yok."],
        ["lock", "kilit / kilitlemek", "Lock the gate.", "Kapıyı kilitle."],
        ["big", "büyük", "A big dark wall.", "Büyük karanlık bir duvar."],
        ["small", "küçük", "A small cold hand.", "Küçük soğuk bir el."],
        ["back", "geri", "Do not look back.", "Geriye bakma."],
        ["front", "ön", "Eyes front!", "Gözler öne!"],
        ["fast", "hızlı", "Run fast!", "Hızlı koş!"],
        ["slow", "yavaş", "Do not be slow.", "Yavaş olma."],
        ["ask", "sormak", "Do not ask why.", "Neden diye sorma."],
        ["know", "bilmek", "I know the dead.", "Ölüleri tanıyorum."]
      ],
      sentences: [
        ["I count the fires. Seven. Eight. Nine.", "Ateşleri sayıyorum. Yedi. Sekiz. Dokuz."],
        ["The big stone wall is down.", "Büyük taş duvar yıkıldı."],
        ["I fall on the ash floor.", "Kül zemine düşüyorum."],
        ["Run fast! Do not look back!", "Hızlı koş! Geriye bakma!"],
        ["Push the stone door. It is locked.", "Taş kapıyı it. Kilitli."],
        ["Pull his cold hand up.", "Soğuk elini yukarı çek."],
        ["Five steps back. Do not be slow.", "Beş adım geri. Yavaş olma."],
        ["I call for help. No voice comes back.", "Yardım için sesleniyorum. Geri ses gelmiyor."],
        ["I know this small cold hand. Dead.", "Bu küçük soğuk eli tanıyorum. Ölü."],
        ["Do not ask why. Find a door out.", "Neden diye sorma. Bir çıkış yolu bul."]
      ],
      story: {
        title: "Bölüm 2: Yedi Ölü",
        image: "assets/a1-s02.jpg",
        en: "The wall is down. I run. Ash hits my eyes. On the cold stone floor, I count them. One. Two. Three. Four. Five. Six. Seven. Seven dead! I touch one cold hand. I know him. I fall back in fear. \"No!\" I call out. My voice is dead in the fire. I push a small door and pull the lock. Broken! Something fast hits the wall. I step back. Ten red eyes are in front of me. I do not know how I will live!",
        tr: "Duvar yıkıldı. Koşuyorum. Kül gözlerime çarpıyor. Soğuk taş zeminde onları sayıyorum. Bir. İki. Üç. Dört. Beş. Altı. Yedi. Yedi ölü! Soğuk bir ele dokunuyorum. Onu tanıyorum. Korku içinde geri düşüyorum. \"Hayır!\" diye bağırıyorum. Sesim ateşin içinde kayboluyor. Küçük bir kapıyı itip kilidi çekiyorum. Kırık! Hızlı bir şey duvara çarpıyor. Geri adım atıyorum. Önümde on kırmızı göz var. Nasıl sağ kalacağımı bilmiyorum!",
        cliffhanger: "Ren yediyi sayıyor — ama karanlıkta on kırmızı göz çoktan ona dönmüş durumda!",
        questions: [
          { q: "Ren soğuk zeminde kaç ölü sayıyor?", options: ["Beş", "Yedi", "Üç"], answer: 1 },
          { q: "Duvara hızlı bir şey çarpınca Ren önünde ne görüyor?", options: ["On kırmızı göz", "Bir duvar", "Bir kapı"], answer: 0 }
        ]
      }
    }),

    // ===================== SET 3 (61–90): Kan ve Kılıç (Mira) =====================
    makeSet({
      id: "a1-s03",
      order: 3,
      title: "Set 3: Kan ve Çelik",
      theme: "Aile kaybı, intikam ve Mira ile karşılaşma",
      words: [
        ["girl", "kız", "A cold girl stands.", "Soğuk bir kız duruyor."],
        ["man", "adam", "A dead man lies.", "Ölü bir adam yatıyor."],
        ["woman", "kadın", "The woman is dead.", "Kadın öldü."],
        ["friend", "arkadaş", "No friends left.", "Hiç arkadaş kalmadı."],
        ["enemy", "düşman", "Kill the enemy.", "Düşmanı öldür."],
        ["brother", "erkek kardeş", "My brother is dead.", "Kardeşim öldü."],
        ["sister", "kız kardeş", "Save my sister.", "Kız kardeşimi kurtar."],
        ["father", "baba", "My father is gone.", "Babam gitti."],
        ["mother", "anne", "My mother fell.", "Annem düştü."],
        ["family", "aile", "My family is ash.", "Ailem kül oldu."],
        ["people", "insanlar", "All people run.", "Tüm insanlar kaçıyor."],
        ["king", "kral", "The king is weak.", "Kral zayıf."],
        ["killer", "katil", "He is a killer.", "O bir katil."],
        ["survivor", "sağ kalan", "I am a survivor.", "Ben bir sağ kalanım."],
        ["stranger", "yabancı", "A cold stranger.", "Soğuk bir yabancı."],
        ["young", "genç", "Young blood falls.", "Genç kan akıyor."],
        ["old", "yaşlı / eski", "Old walls break.", "Eski duvarlar yıkılır."],
        ["strong", "güçlü", "Be strong or die.", "Güçlü ol ya da öl."],
        ["weak", "zayıf", "The weak die.", "Zayıflar ölür."],
        ["brave", "cesur", "Brave men fall too.", "Cesurlar da düşer."],
        ["coldly", "soğukça", "She speaks coldly.", "Soğukça konuşuyor."],
        ["lost", "kayıp", "All is lost.", "Her şey kayıp."],
        ["meet", "karşılaşmak", "We meet in blood.", "Kan içinde karşılaşıyoruz."],
        ["speak", "konuşmak", "Speak fast!", "Hızlı konuş!"],
        ["listen", "dinlemek", "Listen or die.", "Dinle ya da öl."],
        ["trust", "güvenmek", "Trust no stranger.", "Hiçbir yabancıya güvenme."],
        ["follow", "takip etmek", "Follow my back.", "Arkamı takip et."],
        ["save", "kurtarmak", "Save no weak one.", "Zayıfı kurtarma."],
        ["stay", "kalmak", "Stay down!", "Yerde kal!"],
        ["together", "birlikte", "We live together.", "Birlikte yaşarız."]
      ],
      sentences: [
        ["My father, mother, and brother are dead.", "Babam, annem ve kardeşim öldü."],
        ["My family is gone. Only ash is left.", "Ailem gitti. Sadece kül kaldı."],
        ["I am a survivor in a dead world.", "Ölü bir dünyada sağ kalanım."],
        ["The weak die. Be strong!", "Zayıflar ölür. Güçlü ol!"],
        ["A cold woman stands over the enemy.", "Soğuk bir kadın düşmanın üzerinde duruyor."],
        ["She speaks coldly: trust no stranger.", "Soğukça konuşuyor: hiçbir yabancıya güvenme."],
        ["Listen or die. Follow me now.", "Dinle ya da öl. Şimdi beni takip et."],
        ["No friends left here.", "Burada hiç arkadaş kalmadı."],
        ["Young blood is on the cold stone.", "Genç kan soğuk taşta."],
        ["Stay down. We kill them together.", "Yerde kal. Onları birlikte öldürürüz."]
      ],
      story: {
        title: "Bölüm 3: Soğuk Yabancı",
        image: "assets/a1-s03.jpg",
        en: "My father is dead. My mother is dead. My family is ash. I am only a young survivor. A cold girl stands over a dead enemy. Blood is on her hand. She looks at me coldly. \"My name is Mira,\" she says. \"Trust no stranger. The weak die here.\" I stand up. \"I have no fear left.\" She listens. \"Yes. Follow me. If you stay, you die. A killer is in Ashveil. We live — or we fall together!\"",
        tr: "Babam öldü. Annem öldü. Ailem kül oldu. Ben sadece genç bir sağ kalanım. Soğuk bir kız ölü bir düşmanın üzerinde duruyor. Elinde kan var. Bana soğukça bakıyor. \"Adım Mira,\" diyor. \"Hiçbir yabancıya güvenme. Burada zayıflar ölür.\" Ayağa kalkıyorum. \"Artık korkum kalmadı.\" Dinliyor. \"Güzel. Beni takip et. Kalırsan ölürsün. Ashveil'de bir katil var. Ya yaşarız — ya da birlikte düşeriz!\"",
        cliffhanger: "Mira sağ kalan Ren'e son uyarıyı veriyor: Ashveil'de hala bir katil dolaşıyor!",
        questions: [
          { q: "Ren'in ailesine ne oldu?", options: ["Hepsi öldü, kül oldu", "Başka şehre gitti", "Kalede bekliyor"], answer: 0 },
          { q: "Mira Ren'e ne öğütlüyor?", options: ["Geri dönmesini", "Hiçbir yabancıya güvenmemesini", "Uyumasını"], answer: 1 }
        ]
      }
    }),

    // ===================== SET 4 (91–120): Ölü Orman =====================
    makeSet({
      id: "a1-s04",
      order: 4,
      title: "Set 4: Ölü Orman",
      theme: "Karanlık orman, sis, gölgeler ve pusu",
      words: [
        ["forest", "orman", "This forest kills.", "Bu orman öldürür."],
        ["tree", "ağaç", "Dead black trees.", "Ölü kara ağaçlar."],
        ["leaf", "yaprak", "Red blood on a leaf.", "Yaprakta kırmızı kan."],
        ["flower", "çiçek", "No flowers grow here.", "Burada çiçek büyümez."],
        ["grass", "çim / ot", "Wet dead grass.", "Islak ölü ot."],
        ["path", "patika / yol", "Stay on the path.", "Patikada kal."],
        ["sky", "gökyüzü", "The sky is black.", "Gökyüzü siyah."],
        ["moon", "ay", "A red moon shines.", "Kırmızı bir ay parlıyor."],
        ["star", "yıldız", "No stars tonight.", "Bu gece yıldız yok."],
        ["sun", "güneş", "The sun is gone.", "Güneş gitti."],
        ["wind", "rüzgar", "Cold wind blows.", "Soğuk rüzgar esiyor."],
        ["mist", "sis", "Mist hides them.", "Sis onları gizliyor."],
        ["silver", "gümüş", "Silver steel shines.", "Gümüş çelik parlıyor."],
        ["red", "kırmızı", "Red eyes in mist.", "Siste kırmızı gözler."],
        ["blue", "mavi", "Cold blue steel.", "Soğuk mavi çelik."],
        ["green", "yeşil", "No green left.", "Hiç yeşil kalmadı."],
        ["white", "beyaz", "White cold ash.", "Beyaz soğuk kül."],
        ["black", "siyah", "Black trees stand.", "Siyah ağaçlar duruyor."],
        ["gold", "altın", "No gold saves you.", "Hiçbir altın seni kurtarmaz."],
        ["bright", "parlak", "A bright fire burns.", "Parlak bir ateş yanıyor."],
        ["quiet", "sessiz", "Too quiet here.", "Burası fazla sessiz."],
        ["tall", "uzun", "A tall dark shadow.", "Uzun karanlık bir gölge."],
        ["deep", "derin", "Deep in the forest.", "Ormanın derininde."],
        ["shine", "parlamak", "Red eyes shine.", "Kırmızı gözler parlıyor."],
        ["hide", "saklanmak", "Hide in the mist!", "Sisin içine saklan!"],
        ["move", "hareket etmek", "Do not move!", "Kıpırdama!"],
        ["jump", "zıplamak", "Jump back now!", "Şimdi geri zıpla!"],
        ["grow", "büyümek", "Shadows grow fast.", "Gölgeler hızla büyüyor."],
        ["glow", "ışıldamak", "My hand glows red.", "Elim kırmızı ışıldıyor."],
        ["shadow", "gölge", "A shadow moves.", "Bir gölge hareket ediyor."]
      ],
      sentences: [
        ["The forest is black and too quiet.", "Orman siyah ve fazla sessiz."],
        ["Under a red moon, no stars shine.", "Kırmızı ayın altında yıldız parlamıyor."],
        ["Cold wind moves the dead black trees.", "Soğuk rüzgar ölü kara ağaçları sallıyor."],
        ["Deep mist hides the enemy on the path.", "Derin sis patikadaki düşmanı gizliyor."],
        ["Red eyes shine in the tall shadows.", "Uzun gölgelerde kırmızı gözler parlıyor."],
        ["Hide! Do not move!", "Saklan! Kıpırdama!"],
        ["A tall dark shadow grows fast.", "Uzun karanlık bir gölge hızla büyüyor."],
        ["Jump back from the silver light!", "Gümüş çelikten geri zıpla!"],
        ["My hand glows red with blood.", "Sağ elim kanla kırmızı ışıldıyor."],
        ["No green flower grows in this ash.", "Bu külde yeşil çiçek büyümez."]
      ],
      story: {
        title: "Bölüm 4: Sisin İçindeki Av",
        image: "assets/a1-s04.jpg",
        en: "We run into the dark forest. Dead black trees stand under a red moon. No sun. No stars. Cold mist is deep on the path. Too quiet. Mira stops. \"Hide!\" she says. A tall black shadow moves in the trees. Blood is on a dead leaf. I do not move. My hand glows red in the dark! \"Look,\" Mira says. \"It sees us.\" Shadows grow fast on the black grass. Then the shadow jumps down — now in front of us!",
        tr: "Karanlık ormana koşuyoruz. Ölü kara ağaçlar kırmızı ayın altında duruyor. Güneş yok. Yıldız yok. Soğuk sis patikada derin. Fazla sessiz. Mira duruyor. \"Saklan!\" diyor. Ağaçların arasında uzun siyah bir gölge hareket ediyor. Ölü bir yaprakta kan var. Kıpırdamıyorum. Elim karanlıkta kırmızı ışıldıyor! \"Bak,\" diyor Mira. \"Bizi görüyor.\" Siyah otların üzerinde gölgeler hızla büyüyor. Sonra gölge aşağı zıplıyor — tam önümüze!",
        cliffhanger: "Gölge ağaçlardan fırlıyor ve tam Ren ile Mira'nın önüne iniyor!",
        questions: [
          { q: "Ormanda ay hangi renkte?", options: ["Beyaz", "Kırmızı", "Mavi"], answer: 1 },
          { q: "Ren'in eli karanlıkta ne yapıyor?", options: ["Kırmızı ışıldıyor", "Soğuyor", "Saklanıyor"], answer: 0 }
        ]
      }
    }),

    // ===================== SET 5 (121–150): İlk İblis =====================
    makeSet({
      id: "a1-s05",
      order: 5,
      title: "Set 5: İlk İblis",
      theme: "İblis, pençe, kemik, çelik ve ilk ölümüne dövüş",
      words: [
        ["fiend", "iblis", "A fiend stands there.", "Orada bir iblis duruyor."],
        ["beast", "canavar", "Kill the dark beast.", "Karanlık canavarı öldür."],
        ["claw", "pençe", "Sharp black claws.", "Keskin siyah pençeler."],
        ["fang", "diş / sivri diş", "Blood on its fangs.", "Dişlerinde kan."],
        ["bone", "kemik", "White bones on stone.", "Taşta beyaz kemikler."],
        ["skull", "kafatası", "A broken skull.", "Kırık bir kafatası."],
        ["scar", "yara izi", "A deep cold scar.", "Derin soğuk bir yara izi."],
        ["grave", "mezar", "No grave for him.", "Onun için mezar yok."],
        ["corpse", "ceset", "A cold corpse lies.", "Soğuk bir ceset yatıyor."],
        ["spear", "mızrak", "Take the iron spear.", "Demir mızrağı al."],
        ["steel", "çelik", "Cold black steel.", "Soğuk siyah çelik."],
        ["hunt", "av / avlamak", "They hunt us now.", "Şimdi bizi avlıyorlar."],
        ["curse", "lanet", "A dark blood curse.", "Karanlık bir kan laneti."],
        ["rage", "öfke", "Feel the cold rage.", "Soğuk öfkeyi hisset."],
        ["fury", "hiddet", "Kill the dark beast. Hit hard!", "Hiddetle vur."],
        ["grim", "kasvetli / acımasız", "A grim dark sky.", "Acımasız karanlık bir gökyüzü."],
        ["pale", "solgun", "Her face is pale.", "Yüzü solgun."],
        ["bite", "ısırmak", "It tries to bite.", "Isırmaya çalışıyor."],
        ["break", "kırmak", "Break its bone!", "Kemiğini kır!"],
        ["crack", "çatlamak", "The ground moves under us.", "Duvarım çatlıyor."],
        ["hot", "sıcak / yakıcı", "Hot red blood.", "Sıcak kırmızı kan."],
        ["loud", "yüksek / gürültülü", "A loud dark cry.", "Yüksek karanlık bir çığlık."],
        ["hard", "sert / ağır", "A hard steel hit.", "Sert çelik bir darbe."],
        ["wild", "vahşi", "A wild fiend runs.", "Vahşi bir iblis koşuyor."],
        ["orange", "turuncu", "Orange fire burns.", "Turuncu ateş yanıyor."],
        ["brown", "kahverengi", "Brown blood on grass.", "Ot üzerinde koyu kan."],
        ["hold", "tutmak", "Hold the spear tight!", "Mızrağı sıkı tut!"],
        ["keep", "korumak / sürdürmek", "Keep your eyes open.", "Gözlerini açık tut."],
        ["deadly", "ölümcül", "A deadly black claw.", "Ölümcül siyah pençe."],
        ["strikeone", "ilk darbe", "Make the strikeone.", "İlk darbeyi vur."]
      ],
      sentences: [
        ["A wild fiend stands on white bones.", "Vahşi bir iblis beyaz kemiklerin üzerinde duruyor."],
        ["Blood comes from its deadly fangs and claws.", "Ölümcül dişlerinden ve pençelerinden kan damlıyor."],
        ["I hold a cold steel spear.", "Soğuk çelik bir mızrak tutuyorum."],
        ["I have cold rage in my scar.", "Yara izimde acımasız bir lanet yanıyor."],
        ["The beast will bite my hand.", "Canavar elimi ısırmaya çalışıyor."],
        ["A corpse lies in no grave.", "Mezarsız bir ceset yatıyor."],
        ["I know the cold rage. Break its skull!", "Öfkeyi hisset. Kafatasını kır!"],
        ["They hunt all survivors tonight.", "Bu gece tüm sağ kalanları avlıyorlar."],
        ["Her eyes are pale in the orange fire.", "Yüzü turuncu ateşte solgun."],
        ["Keep your hand up. Hit in fury!", "Çeliğini yukarıda tut. Hiddetle vur!"]
      ],
      story: {
        title: "Bölüm 5: Pençe ve Çelik",
        image: "assets/a1-s05.jpg",
        en: "A fiend! A wild black beast with deadly claws and blood on its fangs. White bones and a broken skull lie on the grass. A loud dark voice breaks the trees. Mira pulls cold steel. \"Do not look away!\" It jumps hard! I fall. Hot blood opens a new scar on my hand. Rage burns in me — a dark curse! I pull a dead man's iron spear from a corpse. I stand and hit in fury! Steel hits bone! The beast falls... then three more fiends step out of the mist!",
        tr: "Bir iblis! Ölümcül pençeleri ve dişlerinde kan olan vahşi kara bir canavar. Otların üzerinde beyaz kemikler ve kırık bir kafatası yatıyor. Yüksek çığlığı ağaçları sarsıyor. Mira soğuk çeliği çekiyor. \"Gözünü kaçırma!\" Sertçe zıplıyor! Düşüyorum. Sıcak kan elimde yeni bir yara izi açıyor. İçimde öfke yanıyor — karanlık bir lanet! Bir cesedin yanından ölü bir adamın demir mızrağını çekiyorum. Ayağa kalkıp hiddetle vuruyorum! Çelik kemiğe çarpıyor! Canavar düşüyor... sonra sisten üç iblis daha çıkıyor!",
        cliffhanger: "İlk iblis yere serildi — ama sisten üç tane daha çıkıyor!",
        questions: [
          { q: "Ren iblisi neyle vuruyor?", options: ["Çelik bir mızrakla", "Bir taşla", "Ateşsiz eliyle"], answer: 0 },
          { q: "İlk iblis düştükten sonra ne oluyor?", options: ["Güneş doğuyor", "Sisten üç iblis daha çıkıyor", "Mira uyuyor"], answer: 1 }
        ]
      }
    }),

    // ===================== SET 6 (151–180): Sınır Kalesi =====================
    makeSet({
      id: "a1-s06",
      order: 6,
      title: "Set 6: Sınır Karakolu",
      theme: "Yıkık köy, köprü, yönler ve Blackwall yolu",
      words: [
        ["village", "köy", "Ashveil village is dead.", "Ashveil köyü öldü."],
        ["town", "kasaba", "A burned town.", "Yanmış bir kasaba."],
        ["city", "şehir", "The city fell.", "Şehir düştü."],
        ["street", "sokak", "Dead in the street.", "Sokakta ölüler."],
        ["road", "yol", "Blood on the road.", "Yolda kan var."],
        ["bridge", "köprü", "Cross the stone bridge.", "Taş köprüyü geç."],
        ["house", "ev", "Every house burns.", "Her ev yanıyor."],
        ["shop", "dükkan", "A broken shop.", "Kırık bir dükkan."],
        ["market", "pazar", "An empty market.", "Boş bir pazar."],
        ["tower", "kule", "A dark watch tower.", "Karanlık gözcü kulesi."],
        ["gate", "büyük kapı", "Close the iron gate!", "Demir kapıyı kapat!"],
        ["river", "nehir", "A red river runs.", "Kırmızı bir nehir akıyor."],
        ["left", "sol", "Watch the left!", "Solu kolla!"],
        ["right", "sağ", "Fiends on the right!", "Sağda iblisler var!"],
        ["north", "kuzey", "Blackwall is north.", "Blackwall kuzeyde."],
        ["south", "güney", "The dead lie south.", "Ölüler güneyde."],
        ["east", "doğu", "Fire in the east.", "Doğuda ateş."],
        ["west", "batı", "Dark clouds west.", "Batıda kara bulutlar."],
        ["turn", "dönmek", "Turn at the bridge.", "Köprüde dön."],
        ["cross", "geçmek", "Cross or die.", "Geç ya da öl."],
        ["enter", "girmek", "Enter the gate fast!", "Kapıdan hızlı gir!"],
        ["leave", "ayrılmak", "Leave the dead.", "Ölüleri geride bırak."],
        ["far", "uzak", "Blackwall is far.", "Blackwall uzak."],
        ["closeby", "yakında", "They are closeby.", "Yakındalar."],
        ["map", "harita", "Blood on the map.", "Haritada kan."],
        ["place", "yer", "A dead place.", "Ölü bir yer."],
        ["safe", "güvenli", "No place is safe.", "Hiçbir yer güvenli değil."],
        ["lantern", "fener", "One red lantern.", "Tek bir kırmızı fener."],
        ["sign", "işaret / tabela", "A blood sign.", "Kan işareti."],
        ["welcome", "hoş geldin", "No welcome here.", "Burada hoş geldin yok."]
      ],
      sentences: [
        ["The town and village are dead ash.", "Kasaba ve köy ölü külden ibaret."],
        ["We run north on the blood road.", "Kanlı yoldan kuzeye koşuyoruz."],
        ["Cross the bridge fast. They are closeby!", "Köprüyü hızlı geç. Yakındalar!"],
        ["Look left and right on the dark street.", "Karanlık sokakta sola ve sağa bak."],
        ["Blackwall is a tall tower in the north.", "Blackwall kuzeyde yüksek bir kule."],
        ["No place is safe after the city fell.", "Şehir düştükten sonra hiçbir yer güvenli değil."],
        ["One red lantern burns at the iron gate.", "Demir kapıda tek bir kırmızı fener yanıyor."],
        ["I see a black sign on the stone house.", "Taş evde siyah bir işaret görüyorum."],
        ["Enter the gate fast.", "Kapıdan gir ya da dışarıda öl."],
        ["Leave the market. Fire burns in the east.", "Pazarı terk et. Doğuda ateş yanıyor."]
      ],
      story: {
        title: "Bölüm 6: Yıkık Köprü",
        image: "assets/a1-s06.jpg",
        en: "We leave the dead behind and run north. \"Turn left!\" Mira calls. We cross the broken bridge over a dark river. Ahead is a burned town. All houses are black ash. Dead men lie in the street. One red lantern burns at an iron gate. Far in the north stands Blackwall — a tall grim tower. \"Is it safe there?\" I ask. Mira looks at a red blood sign on the gate. \"No place is safe. And a man in this gate is dead.\"",
        tr: "Ölüleri geride bırakıp kuzeye koşuyoruz. \"Sola dön!\" diye bağırıyor Mira. Karanlık nehrin üzerindeki kırık köprüyü geçiyoruz. İleride yanmış bir kasaba var. Her ev siyah kül. Sokakta ölü adamlar yatıyor. Demir kapıda tek bir kırmızı fener yanıyor. Uzak kuzeyde Blackwall yükseliyor — yüksek, kasvetli bir kule. \"Orası güvenli mi?\" diye soruyorum. Mira kapıdaki kırmızı kan işaretine bakıyor. \"Hiçbir yer güvenli değil. Ve bu kapının içindeki bir adam ölü.\"",
        cliffhanger: "Sığındıkları sınır karakolunun içinde taze kan işareti var — biri çoktan öldürülmüş!",
        questions: [
          { q: "Uzak kuzeydeki kasvetli kule nedir?", options: ["Ashveil", "Blackwall", "Eldor"], answer: 1 },
          { q: "Mira kapıda ne görüyor?", options: ["Kırmızı kan işareti", "Sıcak yemek", "Bir harita"], answer: 0 }
        ]
      }
    }),

    // ===================== SET 7 (181–210): Kanlı Karavana (Toma) =====================
    makeSet({
      id: "a1-s07",
      order: 7,
      title: "Set 7: Son Kumanya",
      theme: "Açlık, erzak ve Toma ile tanışma",
      words: [
        ["food", "yemek / erzak", "We have no food.", "Hiç yemeğimiz yok."],
        ["water", "su", "Cold dirty water.", "Soğuk kirli su."],
        ["bread", "ekmek", "Hard dry bread.", "Sert kuru ekmek."],
        ["soup", "çorba", "Thin warm soup.", "Sulu sıcak çorba."],
        ["meat", "et", "Salt meat left.", "Tuzlu et kaldı."],
        ["fish", "balık", "Dead river fish.", "Ölü nehir balığı."],
        ["fruit", "meyve", "No fruit left.", "Meyve kalmadı."],
        ["apple", "elma", "One old apple.", "Bir eski elma."],
        ["milk", "süt", "No milk here.", "Burada süt yok."],
        ["tea", "çay", "Cold dark tea.", "Soğuk koyu çay."],
        ["eat", "yemek yemek", "Eat fast. Move.", "Hızlı ye. Hareket et."],
        ["drink", "içmek", "Drink water now.", "Şimdi su iç."],
        ["cook", "pişirmek", "No fire to cook.", "Pişirecek ateş yok."],
        ["buy", "satın almak", "Buy steel, not bread.", "Ekmek değil çelik al."],
        ["sell", "satmak", "They sell lives.", "Can satıyorlar."],
        ["hungry", "aç", "We are hungry.", "Açız."],
        ["thirsty", "susuz", "My throat is thirsty.", "Boğazım susuz."],
        ["sweet", "tatlı", "Nothing sweet left.", "Tatlı hiçbir şey kalmadı."],
        ["fresh", "taze", "Fresh blood on steel.", "Çelikte taze kan."],
        ["delicious", "lezzetli", "Even hard bread tastes good.", "Sert ekmek bile iyi."],
        ["table", "masa", "A broken wood table.", "Kırık ahşap masa."],
        ["cup", "bardak", "An iron cup.", "Demir bir bardak."],
        ["bowl", "kase", "An empty bowl.", "Boş bir kase."],
        ["plate", "tabak", "Blood on the plate.", "Tabakta kan."],
        ["goldcoin", "altın sikke", "Keep your goldcoin.", "Altın sikkeni sakla."],
        ["share", "paylaşmak", "Share the bread.", "Ekmeği paylaş."],
        ["give", "vermek", "Give me water.", "Bana su ver."],
        ["take", "almak", "Take the meat.", "Eti al."],
        ["sit", "oturmak", "Sit by the wall.", "Duvarın dibine otur."],
        ["pay", "ödemek", "Pay in blood.", "Kanla öde."]
      ],
      sentences: [
        ["We are hungry and thirsty now.", "Avdan sonra aç ve susuzuz."],
        ["Hard bread and warm soup are left.", "Sert ekmek ve sulu çorba kaldı."],
        ["A big man sits at the broken table.", "İri bir adam kırık masada oturuyor."],
        ["He shares cold water in an iron cup.", "Demir bardakta soğuk su paylaşıyor."],
        ["Take the meat and eat fast.", "Tuzlu eti al ve hızlı ye."],
        ["Fresh blood is on the iron plate.", "Demir tabakta taze kan var."],
        ["No goldcoin can buy a safe place.", "Hiçbir altın sikke güvenli bir gece alamaz."],
        ["Do not cook here — fire calls fiends.", "Burada pişirme — ateş iblisleri çağırır."],
        ["Men pay in blood here.", "İnsanlar bu sınırda kanla öder."],
        ["Sit low and drink cold tea.", "Alçak otur ve soğuk çay iç."]
      ],
      story: {
        title: "Bölüm 7: Demir Kalkanlı Adam",
        image: "assets/a1-s07.jpg",
        en: "In the dark gate sits a big man with an old iron spear. A dead fiend is by his table. \"My name is Toma,\" he says. \"Are you hungry?\" He shares hard bread, cold water, and warm soup. I eat fast. My hand moves in fear. Toma gives me meat and looks at my red scar. \"No goldcoin buys a life here. You pay in blood.\" Then his eyes turn to the dark street. \"No fire. Do not cook. Two men are out there — and one is dead!\"",
        tr: "Karanlık kapının içinde çatlak kalkanlı iri bir adam oturuyor. Masasının yanında ölü bir iblis yatıyor. \"Adım Toma,\" diyor. \"Aç mısınız?\" Sert ekmek, soğuk su ve sulu çorba paylaşıyor. Hızlı yiyorum. Elim titriyor. Toma bana tuzlu et veriyor ve kırmızı yara izime bakıyor. \"Burada hiçbir altın sikke can satın almaz. Kanla ödersin.\" Sonra gözleri karanlık sokağa dönüyor. \"Ateş yok. Pişirmeyin. Dışarıda iki adam var — ve biri ölü!\"",
        cliffhanger: "Toma'nın uyarısı: dışarıdaki karanlıkta iki kişi var — ve biri zaten ceset!",
        questions: [
          { q: "Ren ve Mira'yla yemek paylaşan adam kimdir?", options: ["Kael", "Toma", "Vael"], answer: 1 },
          { q: "Toma neden 'Ateş yok!' diyor?", options: ["Dışarıda tehlike olduğu için", "Yemek piştiği için", "Su bittiği için"], answer: 0 }
        ]
      }
    }),

    // ===================== SET 8 (211–240): Kanlı Takvim =====================
    makeSet({
      id: "a1-s08",
      order: 8,
      title: "Set 8: Üç Gece Kaldı",
      theme: "Zaman baskısı, şafak ve yaklaşan baskın",
      words: [
        ["time", "zaman", "No time to cry.", "Ağlayacak zaman yok."],
        ["day", "gün", "A dark red day.", "Karanlık kırmızı bir gün."],
        ["night", "gece", "The night kills.", "Gece öldürür."],
        ["morning", "sabah", "If we see morning.", "Sabahı görürsek."],
        ["evening", "akşam", "A cold dark evening.", "Soğuk karanlık akşam."],
        ["dawn", "şafak", "Hold until dawn.", "Şafağa kadar dayan."],
        ["today", "bugün", "Today he dies.", "Bugün ölecek."],
        ["tomorrow", "yarın", "No tomorrow for weak.", "Zayıfa yarın yok."],
        ["yesterday", "dün", "Yesterday they lived.", "Dün yaşıyorlardı."],
        ["week", "hafta", "One grim week.", "Acımasız bir hafta."],
        ["month", "ay", "A long dead month.", "Uzun ölü bir ay."],
        ["year", "yıl", "Five dark years.", "Beş karanlık yıl."],
        ["hour", "saat (süre)", "Hold for one hour.", "Bir saat dayan."],
        ["minute", "dakika", "Five minutes left!", "Beş dakika kaldı!"],
        ["second", "saniye", "In one second!", "Bir saniyede!"],
        ["always", "her zaman", "Always watch your back.", "Arkanı her zaman kolla."],
        ["never", "asla", "Never drop your steel.", "Çeliğini asla bırakma."],
        ["soon", "yakında", "They come soon.", "Yakında geliyorlar."],
        ["late", "geç", "Too late to save him.", "Onu kurtarmak için çok geç."],
        ["early", "erken", "Move early at dawn.", "Şafakta erken hareket et."],
        ["long", "uzun", "A long cold night.", "Uzun soğuk bir gece."],
        ["short", "kısa", "A short hard life.", "Kısa sert bir hayat."],
        ["start", "başlamak", "The raid starts.", "Baskın başlıyor."],
        ["end", "son / bitmek", "Is this the end?", "Bu son mu?"],
        ["first", "ilk", "First blood is mine.", "İlk kan benim."],
        ["last", "son / sonuncu", "Our last stand.", "Son direnişimiz."],
        ["every", "her", "Every year they come.", "Her yıl geliyorlar."],
        ["still", "hala", "We still breathe.", "Hala nefes alıyoruz."],
        ["again", "tekrar", "Stand up again!", "Tekrar ayağa kalk!"],
        ["ready", "hazır", "Ready to die?", "Ölmeye hazır mısın?"]
      ],
      sentences: [
        ["We have no time now.", "Bu gece kaybedecek zamanımız yok."],
        ["Yesterday Ashveil lived. Today it is dead.", "Dün Ashveil yaşıyordu. Bugün ölü."],
        ["Five years ago the red moon came.", "Beş yıl önce kırmızı ay geldi."],
        ["Hold the gate for one long hour!", "Kapıyı bir uzun saat boyunca tut!"],
        ["Never leave your steel. Always look out.", "Çeliğini asla bırakma. Her zaman kolla."],
        ["Too late! He is already gone.", "Çok geç! Çoktan gitti."],
        ["In one second, the dark night will start.", "Bir saniyede baskın başlayacak."],
        ["We still stand for our last day.", "Son şansımız için hala ayaktayız."],
        ["Be ready early at dawn.", "Şafakta erken hazır ol."],
        ["We stand up and run!", "Tekrar! Ayağa kalk ve savaş!"]
      ],
      story: {
        title: "Bölüm 8: Kırmızı Ay Gecesi",
        image: "assets/a1-s08.jpg",
        en: "Toma closes the iron gate. \"Five years of blood,\" he says. \"Every year the red moon is up. Three nights left!\" Yesterday Ashveil lived. Today it is ash. Today Vael's hunt comes to Blackwall. \"We have no time,\" Mira says. \"Always stay ready.\" One hour goes by. Then five minutes. Then one second — a loud voice hits the night! Too late. Black shadows are already over the wall!",
        tr: "Toma demir kapıyı kapatıyor. \"Beş yıllık kan,\" diyor. \"Her yıl kırmızı ay doğar. Üç gece kaldı!\" Dün Ashveil hala yaşıyordu. Bugün kül oldu. Yarın Vael'in avı Blackwall'a ulaşacak. \"Zamanımız yok,\" diyor Mira. \"Her zaman hazır ol.\" Bir saat geçiyor. Sonra beş dakika. Sonra bir saniye — nöbet çanı çalıyor! Çok geç. Kara gölgeler çoktan duvarı aşmış durumda!",
        cliffhanger: "Çok geç — üç gün sandıkları baskın tam o gece duvarın üzerinden başlıyor!",
        questions: [
          { q: "Beş yıldır ne oluyor?", options: ["Her yıl kırmızı ay doğuyor ve kan akıyor", "Barış sürüyor", "Yağmur yağmıyor"], answer: 0 },
          { q: "Bölüm sonunda ne oluyor?", options: ["Güneş doğuyor", "Kara gölgeler çoktan duvarı aşıyor", "Toma uyuyor"], answer: 1 }
        ]
      }
    }),

    // ===================== SET 9 (241–270): Nefret ve Yemin =====================
    makeSet({
      id: "a1-s09",
      order: 9,
      title: "Set 9: Kırık Yemin",
      theme: "Öfke, acı, intikam ve karanlık kararlılık",
      words: [
        ["feel", "hissetmek", "I feel only rage.", "Sadece öfke hissediyorum."],
        ["afraid", "korkmuş", "Are you afraid?", "Korkuyor musun?"],
        ["sad", "üzgün", "No time to be sad.", "Üzülecek zaman yok."],
        ["angry", "kızgın", "Angry blood burns.", "Kızgın kan yanıyor."],
        ["tired", "yorgun", "Tired, not broken.", "Yorgun ama kırık değil."],
        ["calm", "sakin", "Cold calm eyes.", "Soğuk sakin gözler."],
        ["hope", "umut", "Hope is dead here.", "Burada umut ölü."],
        ["love", "sevgi / sevmek", "I lost all I love.", "Sevdiğim her şeyi kaybettim."],
        ["smile", "gülümsemek", "A grim dark smile.", "Acımasız karanlık gülümseme."],
        ["cry", "ağlamak", "Do not cry now.", "Şimdi ağlama."],
        ["laugh", "gülmek", "The killer laughs.", "Katil gülüyor."],
        ["dream", "rüya / kabus", "A dead dark dream.", "Ölü karanlık bir rüya."],
        ["good", "iyi", "No good men live.", "İyi adamlar yaşamaz."],
        ["bad", "kötü", "A bad bloody end.", "Kötü kanlı bir son."],
        ["true", "gerçek / doğru", "Is it true?", "Bu gerçek mi?"],
        ["false", "yalan / sahte", "False hope kills.", "Sahte umut öldürür."],
        ["alone", "yalnız", "I stand alone.", "Yalnız duruyorum."],
        ["sure", "emin", "I am sure he died.", "Öldüğünden eminim."],
        ["proud", "gururlu", "Die proud.", "Gururlu öl."],
        ["care", "önemsemek", "Vael does not care.", "Vael umursamıyor."],
        ["hurt", "yaralanmak / acımak", "I am hurt. Still here.", "Yaralıyım. Hala buradayım."],
        ["promise", "söz vermek", "I promise revenge.", "İntikama söz veriyorum."],
        ["heart", "kalp", "A cold iron heart.", "Soğuk demir bir kalp."],
        ["soul", "ruh", "Dark burns my soul.", "Karanlık ruhumu yakıyor."],
        ["gentle", "nazik", "Nothing gentle here.", "Burada nazik hiçbir şey yok."],
        ["fierce", "acımasız / sert", "A fierce cold look.", "Sert soğuk bir bakış."],
        ["silent", "sessiz", "The dead are silent.", "Ölüler sessiz."],
        ["warmth", "sıcaklık", "No warmth left.", "Hiç sıcaklık kalmadı."],
        ["sorry", "özür / üzgün", "Sorry saves no one.", "Özür kimseyi kurtarmaz."],
        ["thank", "teşekkür etmek", "Thank steel, not gods.", "Tanrıya değil çeliğe teşekkür et."]
      ],
      sentences: [
        ["I am tired and hurt, not afraid.", "Yorgun ve yaralıyım, korkmuş değilim."],
        ["False hope kills faster than steel.", "Sahte umut çelikten hızlı öldürür."],
        ["I promise to kill the fiend who burned us.", "Bizi yakan iblisi öldürmeye söz veriyorum."],
        ["Stay calm. Angry hands hit no beast.", "Sakin kal. Öfkeli eller ıskalar."],
        ["The dead are silent in the ash.", "Ölüler külün içinde sessiz."],
        ["I lost all I love. I stand alone.", "Sevdiğim her şeyi kaybettim. Yalnızım."],
        ["A fierce killer laughs in the dark.", "Acımasız bir katil karanlıkta gülüyor."],
        ["Sorry saves no dead friend.", "Özür hiçbir ölü arkadaşı kurtarmaz."],
        ["Keep a cold iron heart.", "Soğuk demir bir kalp taşı."],
        ["Is this bad dream true? Yes.", "Bu kötü rüya gerçek mi? Evet."]
      ],
      story: {
        title: "Bölüm 9: Sahte Umut",
        image: "assets/a1-s09.jpg",
        en: "My blood is cold, and my eyes are quiet. I am tired and hurt, not afraid. Toma asks, \"Why still stand?\" I look at the dark wall. \"I lost all I love. Hope is dead. False hope kills faster than a fiend.\" Mira gives a grim fierce look. \"Good. Keep a calm iron heart.\" In the silent night, I hold the cold steel and say a promise: \"No love. I will kill Vael — alone if I must!\" Then cold wind hits the stones.",
        tr: "Kanım soğuk, gözlerim kuru. Yorgun ve yaralıyım, korkmuş değilim. Toma soruyor: \"Neden hala ayaktasın?\" Karanlık duvara bakıyorum. \"Sevdiğim her şeyi kaybettim. Umut öldü. Sahte umut iblisten hızlı öldürür.\" Mira acımasız, sert bir bakış atıyor. \"Güzel. Sakin demir bir kalp taşı.\" Sessiz gecede soğuk çeliği tutup bir söz fısıldıyorum: \"Merhamet yok. Vael'i öldüreceğim — gerekirse yalnız!\" Sonra soğuk yağmur kanlı taşlara vuruyor.",
        cliffhanger: "Ren intikam yeminini ediyor — ama fırtına ve baskın aynı anda patlıyor!",
        questions: [
          { q: "Ren'e göre çelikten hızlı öldüren şey nedir?", options: ["Soğuk", "Sahte umut", "Yağmur"], answer: 1 },
          { q: "Ren kime karşı intikam sözü veriyor?", options: ["Toma'ya", "Vael'e", "Kael'e"], answer: 1 }
        ]
      }
    }),

    // ===================== SET 10 (271–300): Kan Yağmuru & Nehir =====================
    makeSet({
      id: "a1-s10",
      order: 10,
      title: "Set 10: Kanlı Fırtına",
      theme: "Fırtına, boğulma tehlikesi ve karanlık nehir",
      words: [
        ["rain", "yağmur", "Cold black rain.", "Soğuk kara yağmur."],
        ["storm", "fırtına", "A fierce storm hits.", "Şiddetli fırtına vuruyor."],
        ["cloud", "bulut", "Thick ash clouds.", "Kalın kül bulutları."],
        ["thunder", "gök gürültüsü", "Thunder shakes the gate.", "Gök gürültüsü kapıyı sarsıyor."],
        ["ice", "buz", "Cold red ice.", "Soğuk kırmızı buz."],
        ["snow", "kar", "Ash falls like snow.", "Kül kar gibi yağıyor."],
        ["wet", "ıslak", "Blood and wet stone.", "Kan ve ıslak taş."],
        ["dry", "kuru", "Keep the steel dry.", "Çeliği kuru tut."],
        ["wave", "dalga", "Black river waves.", "Siyah nehir dalgaları."],
        ["swim", "yüzmek", "I swim in cold water.", "Soğuk suda yüzüyorum."],
        ["sink", "batmak", "The boat sinks!", "Tekne batıyor!"],
        ["float", "yüzmek / süzülmek", "A corpse floats by.", "Bir ceset yüzüp geçiyor."],
        ["boat", "tekne", "Take the dark boat!", "Karanlık tekneyi al!"],
        ["climb", "tırmanmak", "Climb the wet wall!", "Islak duvara tırman!"],
        ["drop", "düşürmek / bırakmak", "Drop the spear!", "Mızrağı bırak!"],
        ["catch", "yakalamak", "Catch my hand!", "Elimi yakala!"],
        ["slip", "kaymak", "Do not slip on blood.", "Kanda kayma."],
        ["heavy", "ağır", "Heavy iron pulls down.", "Ağır demir aşağı çekiyor."],
        ["dryland", "kuru toprak", "Reach dryland now!", "Kuru toprağa şimdi ulaş!"],
        ["shake", "sallamak / titremek", "The wall shakes.", "Duvar sallanıyor."],
        ["blow", "esmek", "Cold wind blows ash.", "Soğuk rüzgar kül estiriyor."],
        ["flash", "şimşek / parlamak", "A bright flash hits.", "Parlak bir şimşek çakıyor."],
        ["splash", "sıçramak", "Red water splashes.", "Kırmızı su sıçrıyor."],
        ["freeze", "donmak", "My blood freezes.", "Kanım donuyor."],
        ["melt", "erimek", "Fire melts the ice.", "Ateş buzu eritir."],
        ["high", "yüksek", "High dark waves.", "Yüksek karanlık dalgalar."],
        ["low", "alçak", "Stay low in storm.", "Fırtınada alçak kal."],
        ["clear", "açık / berrak", "Not clear — ambush!", "Temiz değil — pusu!"],
        ["air", "hava", "Thick smoke air.", "Kalın dumanlı hava."],
        ["breath", "nefes", "One last cold breath.", "Son bir soğuk nefes."]
      ],
      sentences: [
        ["Ash falls like snow in the cold storm.", "Kül soğuk fırtınada kar gibi yağıyor."],
        ["Heavy rain hits red blood on the stone.", "Ağır yağmur kırmızı kanı taştan aşağı yıkıyor."],
        ["Thunder shakes the gate. Stay low!", "Gök gürültüsü kapıyı sarsıyor. Alçak kal!"],
        ["High waves hit the sinking boat.", "Yüksek dalgalar batan tekneye çarpıyor."],
        ["A pale corpse floats in the dark river.", "Solgun bir ceset karanlık nehirde yüzüyor."],
        ["Do not slip! Catch my wet hand!", "Kayma! Islak elimi yakala!"],
        ["My heavy iron pulls me down to sink.", "Ağır demirim beni batmaya çekiyor."],
        ["In a bright flash, I see fiends on the wall.", "Parlak bir şimşek duvarda iblisleri gösteriyor."],
        ["I take one hard breath and climb dryland.", "Zor bir nefes alıp kuru toprağa tırmanıyorum."],
        ["My blood freezes. Not clear — run!", "Kanım donuyor. Temiz değil — koş!"]
      ],
      story: {
        title: "Bölüm 10: Boğulan Geçit",
        image: "assets/a1-s10.jpg",
        en: "The storm hits hard. Heavy rain falls like black snow. Loud thunder shakes the ground! We jump into a wet wooden boat as fiends break the gate. High dark waves splash blood and water over us. A cold corpse floats by me. \"Slip and you die!\" Toma calls. The boat breaks — heavy iron pulls me down! I run for one last breath. Mira catches my hand and pulls me up to dryland. Then a bright flash lights the sky: a black stone wall stands ahead — with three dead men at the gate!",
        tr: "Fırtına sert vuruyor. Ağır yağmur kara kar gibi iniyor. Yüksek gök gürültüsü yeri sarsıyor! İblisler kapıyı kırarken ıslak ahşap tekneye atlıyoruz. Yüksek karanlık dalgalar üzerimize kan ve su sıçratıyor. Soğuk bir ceset tam elimin yanından yüzüp geçiyor. \"Kayarsan ölürsün!\" diye bağırıyor Toma. Tekne kırılıyor — ağır demir beni aşağı çekiyor! Son bir nefes için çırpınıyorum. Mira elimi yakalayıp beni kuru toprağa çekiyor. Sonra parlak bir şimşek gökyüzünü aydınlatıyor: ileride siyah bir taş kale var — kapısında asılı üç ölü adamla!",
        cliffhanger: "Nehri zar zor aşıyorlar ama karşıdaki kapıda üç ceset asılı duruyor!",
        questions: [
          { q: "Tekne kırıldığında Ren'i kim sudan çekiyor?", options: ["Toma", "Mira", "Kael"], answer: 1 },
          { q: "Şimşek çaktığında ilerideki kapıda ne görüyorlar?", options: ["Üç ölü adam", "Sıcak ateş", "Bir at"], answer: 0 }
        ]
      }
    })
  ];

  window.LINGUA_A1 = {
    levelId: "A1",
    status: "ready",
    targetWords: 600,
    targetSets: 20,
    _helpers: { makeSet },
    sets
  };
})();
