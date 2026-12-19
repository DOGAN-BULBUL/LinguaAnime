// LinguaAnime — A1: Közlerin Kapısı (Gate of Embers)
// 20 Set × 30 Kelime = 600 Benzersiz Kelime
// Yapı: words (30), sentences (günlük cümleler), quiz (8 karışık soru), story (tek sayfa anime bölümü)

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

    const w0 = pick(0), w1 = pick(4), w2 = pick(8), w3 = pick(12), w4 = pick(16), w5 = pick(20), w6 = pick(24), w7 = pick(28);
    const makeFill = (w) => {
      const re = new RegExp("\\b" + w.en.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "i");
      if (re.test(w.exEn)) return w.exEn.replace(re, "____");
      return `I see ____ here.`;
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
    const matchOther2 = sentences[7] || { en: w4.exEn, tr: w4.exTr };
    const matchOpts = [matchTarget.tr, matchOther1.tr, matchOther2.tr];

    return [
      { type: "meaning", q: `"${w0.en}" kelimesinin Türkçe anlamı nedir?`, ...optsM(w0, 0) },
      { type: "meaning", q: `"${w1.en}" kelimesinin Türkçe anlamı nedir?`, ...optsM(w1, 4) },
      { type: "fill", q: `Boşluğu doldur: "${makeFill(w2)}"`, ...optsF(w2, 8) },
      { type: "fill", q: `Boşluğu doldur: "${makeFill(w3)}"`, ...optsF(w3, 12) },
      { type: "meaning", q: `"${w4.en}" kelimesinin Türkçe anlamı nedir?`, ...optsM(w4, 16) },
      { type: "fill", q: `Boşluğu doldur: "${makeFill(w5)}"`, ...optsF(w5, 20) },
      { type: "match", q: `Doğru çeviriyi seç: "${matchTarget.en}"`, options: matchOpts, answer: 0 },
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
    // ===================== SET 1 (1–30): İlk Kıvılcım & Yapı Kelimeleri =====================
    makeSet({
      id: "a1-s01",
      order: 1,
      title: "Set 1: İlk Kıvılcım",
      theme: "Uyanış, kapı, ışık ve ilk temel fiiller",
      words: [
        ["door", "kapı", "The door is open.", "Kapı açık."],
        ["light", "ışık", "I see a light.", "Bir ışık görüyorum."],
        ["dark", "karanlık", "This room is dark.", "Bu oda karanlık."],
        ["room", "oda", "I am in a room.", "Bir odadayım."],
        ["open", "açık / açmak", "Open the door now.", "Kapıyı şimdi aç."],
        ["close", "kapatmak / kapalı", "Close the door.", "Kapıyı kapat."],
        ["wake", "uyanmak", "I wake up here.", "Burada uyanıyorum."],
        ["see", "görmek", "I see you now.", "Seni şimdi görüyorum."],
        ["look", "bakmak", "Look at the light.", "Işığa bak."],
        ["hear", "duymak", "I hear a voice.", "Bir ses duyuyorum."],
        ["voice", "ses", "A voice is here.", "Burada bir ses var."],
        ["hand", "el", "Look at my hand.", "Elime bak."],
        ["eye", "göz", "My eyes are open.", "Gözlerim açık."],
        ["name", "isim / ad", "My name is Kaito.", "Benim adım Kaito."],
        ["boy", "erkek çocuk", "I am a boy.", "Ben bir erkek çocuğum."],
        ["student", "öğrenci", "I am a student.", "Ben bir öğrenciyim."],
        ["world", "dünya", "This is a new world.", "Bu yeni bir dünya."],
        ["new", "yeni", "This place is new.", "Bu yer yeni."],
        ["cold", "soğuk", "The room is cold.", "Oda soğuk."],
        ["warm", "sıcak / ılık", "The light is warm.", "Işık sıcak."],
        ["fire", "ateş", "I see fire in my hand.", "Elimde ateş görüyorum."],
        ["stand", "ayağa kalkmak", "I stand up now.", "Şimdi ayağa kalkıyorum."],
        ["walk", "yürümek", "I walk to the door.", "Kapıya yürüyorum."],
        ["stop", "durmak", "Stop here now.", "Şimdi burada dur."],
        ["go", "gitmek", "I go to the light.", "Işığa gidiyorum."],
        ["come", "gelmek", "Come here now.", "Şimdi buraya gel."],
        ["help", "yardım etmek", "Help me now.", "Şimdi bana yardım et."],
        ["fear", "korku", "I feel fear? No, light.", "Korku mu? Hayır, ışık."],
        ["say", "söylemek", "Say my name.", "Adımı söyle."],
        ["wait", "beklemek", "Wait at the door.", "Kapıda bekle."]
      ],
      sentences: [
        ["I wake up in a dark room.", "Karanlık bir odada uyanıyorum."],
        ["The door is open.", "Kapı açık."],
        ["I see a warm light.", "Sıcak bir ışık görüyorum."],
        ["Close the door now.", "Kapıyı şimdi kapat."],
        ["Look at my hand.", "Elime bak."],
        ["My eyes are open now.", "Gözlerim şimdi açık."],
        ["I hear a new voice.", "Yeni bir ses duyuyorum."],
        ["My name is Kaito.", "Benim adım Kaito."],
        ["I am a boy and a student.", "Ben bir erkek çocuk ve öğrenciyim."],
        ["This is a cold new world.", "Bu soğuk yeni bir dünya."],
        ["I see fire in the dark.", "Karanlıkta ateş görüyorum."],
        ["I stand up and walk.", "Ayağa kalkıyorum ve yürüyorum."],
        ["Stop and wait here.", "Dur ve burada bekle."],
        ["I go to the open door.", "Açık kapıya gidiyorum."],
        ["Come to the light.", "Işığa gel."],
        ["Please wait — help me.", "Bekle — bana yardım et."],
        ["I hear fear in the voice.", "Seste korku duyuyorum."],
        ["Say your name now.", "Şimdi adını söyle."],
        ["Do not close my eyes.", "Gözlerimi kapatma."],
        ["The warm fire is here.", "Sıcak ateş burada."]
      ],
      story: {
        title: "Bölüm 1: Karanlıktaki Kapı",
        image: "assets/a1-s01.jpg",
        en: "I wake up. This room is dark and cold. I am a student, and my name is Kaito. My eyes open, and I see a warm light. A door is open in the dark. I stand up and look at my hand. Fire! A warm fire is on my hand. I walk to the door, but I hear a voice. \"Kaito! Stop! Do not close the door!\" I wait in fear. Who is in this new world? I look out into the light... and the door will close!",
        tr: "Uyanıyorum. Bu oda karanlık ve soğuk. Ben bir öğrenciyim ve adım Kaito. Gözlerim açılıyor ve sıcak bir ışık görüyorum. Karanlıkta bir kapı açık. Ayağa kalkıyorum ve elime bakıyorum. Ateş! Elimde küçük sıcak bir ateş var. Kapıya yürüyorum ama bir ses duyuyorum. \"Kaito! Dur! Kapıyı kapatma!\" Korku içinde bekliyorum. Bu yeni dünyada kim var? Işığa doğru bakıyorum... ve kapı kapanmaya başlıyor!",
        cliffhanger: "Kapı kapanmak üzere ve karanlıkta bir ses Kaito'nun adını biliyor!",
        questions: [
          { q: "Kaito nerede uyanıyor?", options: ["Karanlık ve soğuk bir odada", "Sıcak bir sınıfta", "Açık bir ormanda"], answer: 0 },
          { q: "Kaito'nun elinde ne beliriyor?", options: ["Bir anahtar", "Küçük sıcak bir ateş", "Bir kitap"], answer: 1 }
        ]
      }
    }),

    // ===================== SET 2 (31–60): Sayılar, Taşlar & Kaçış =====================
    makeSet({
      id: "a1-s02",
      order: 2,
      title: "Set 2: Kayıp Kapı",
      theme: "Sayılar, temel eylemler ve taş koridor",
      words: [
        ["three", "üç", "I see three doors.", "Üç kapı görüyorum."],
        ["four", "dört", "Four stones are here.", "Burada dört taş var."],
        ["five", "beş", "Wait five moments.", "Beş an bekle."],
        ["six", "altı", "Six lights are on.", "Altı ışık açık."],
        ["seven", "yedi", "Seven doors are closed.", "Yedi kapı kapalı."],
        ["eight", "sekiz", "Eight steps to go.", "Sekiz adım kaldı."],
        ["nine", "dokuz", "Nine stones in the wall.", "Duvarda dokuz taş var."],
        ["ten", "on", "Count to ten.", "Ona kadar say."],
        ["stone", "taş", "This wall is stone.", "Bu duvar taş."],
        ["wall", "duvar", "Look at the wall.", "Duvara bak."],
        ["floor", "zemin / yer", "Sit on the floor.", "Zemine otur."],
        ["step", "adım", "Take one step.", "Bir adım at."],
        ["run", "koşmak", "Run to the door.", "Kapıya koş."],
        ["fall", "düşmek", "Do not fall here.", "Burada düşme."],
        ["touch", "dokunmak", "Do not touch the stone.", "Taşa dokunma."],
        ["push", "itmek", "Push the door now.", "Kapıyı şimdi it."],
        ["pull", "çekmek", "Pull me up.", "Beni yukarı çek."],
        ["call", "seslenmek / çağırmak", "Call my name.", "Adımı çağır."],
        ["find", "bulmak", "Find the way out.", "Çıkış yolunu bul."],
        ["count", "saymak", "I count the stones.", "Taşları sayıyorum."],
        ["key", "anahtar", "I need a key.", "Bir anahtara ihtiyacım var."],
        ["lock", "kilit / kilitlemek", "The door is locked.", "Kapı kilitli."],
        ["big", "büyük", "A big stone wall.", "Büyük bir taş duvar."],
        ["small", "küçük", "A small key is here.", "Küçük bir anahtar burada."],
        ["back", "geri", "Do not go back.", "Geri gitme."],
        ["front", "ön", "Look at the front.", "Öne bak."],
        ["fast", "hızlı", "Run fast now.", "Şimdi hızlı koş."],
        ["slow", "yavaş", "Be slow here.", "Burada yavaş ol."],
        ["ask", "sormak", "Ask the voice.", "Sese sor."],
        ["know", "bilmek", "I do not know.", "Bilmiyorum."]
      ],
      sentences: [
        ["I count three, four, five stones.", "Üç, dört, beş taş sayıyorum."],
        ["Seven doors are locked in the wall.", "Duvarda yedi kapı kilitli."],
        ["I see six big stones and ten small lights.", "Altı büyük taş ve on küçük ışık görüyorum."],
        ["Do not fall on the cold floor.", "Soğuk zemine düşme."],
        ["Take one slow step front.", "Öne yavaş bir adım at."],
        ["Touch the stone with your hand.", "Taşa elinle dokun."],
        ["Push the big door fast.", "Büyük kapıyı hızlı it."],
        ["Pull the small key out.", "Küçük anahtarı dışarı çek."],
        ["I run back to the wall.", "Duvara geri koşuyorum."],
        ["I call for help.", "Yardım için sesleniyorum."],
        ["Find the key for this lock.", "Bu kilit için anahtarı bul."],
        ["Eight and nine stones are warm.", "Sekiz ve dokuzuncu taşlar sıcak."],
        ["I ask who you are.", "Kim olduğunu soruyorum."],
        ["I do not know this world.", "Bu dünyayı bilmiyorum."],
        ["Run fast and do not look back.", "Hızlı koş ve geriye bakma."]
      ],
      story: {
        title: "Bölüm 2: Yedi Taş",
        image: "assets/a1-s02.jpg",
        en: "I run to the door and push it fast. Closed! A big lock is on the front. I fall to the cold stone floor. On the wall, I count the warm stones: one, two, three, four, five, six, seven! Seven small lights open! I touch stone seven with my fire hand. Wait — a key? No, the wall opens! I call out, \"Hello? Who are you?\" No voice comes back. I take a slow step through the wall and see a dark world. I do not know this room!",
        tr: "Kapıya koşuyorum ve hızla itiyorum. Kapalı! Önünde büyük bir kilit var. Soğuk taş zemine düşüyorum. Duvarda sıcak taşları sayıyorum: bir, iki, üç, dört, beş, altı, yedi! Yedi küçük ışık açılıyor! Ateşli elimle yedinci taşa dokunuyorum. Dur — bir anahtar mı? Hayır, duvar açılıyor! \"Kimsin sen?\" diye sesleniyorum. Geri ses gelmiyor. Duvardan yavaş bir adım atıyorum ve karanlık bir dünya görüyorum. Bu yeri tanımıyorum!",
        cliffhanger: "Duvarın ardında Kaito'yu başka bir dünya ve sessizlik bekliyor.",
        questions: [
          { q: "Kaito duvarda kaç sıcak taş sayıyor?", options: ["Beş", "Yedi", "On"], answer: 1 },
          { q: "Kaito yedinci taşa dokununca ne oluyor?", options: ["Işık sönüyor", "Duvar açılıyor", "Kapı kırılıyor"], answer: 1 }
        ]
      }
    }),

    // ===================== SET 3 (61–90): Kişiler, Aile & Lyra =====================
    makeSet({
      id: "a1-s03",
      order: 3,
      title: "Set 3: Sıra Dışı Yabancı",
      theme: "Kişiler, aile ve Lyra ile ilk tanışma",
      words: [
        ["girl", "kız", "I see a girl.", "Bir kız görüyorum."],
        ["man", "adam", "A man stands there.", "Bir adam orada duruyor."],
        ["woman", "kadın", "The woman is here.", "Kadın burada."],
        ["friend", "arkadaş", "You are my friend.", "Sen benim arkadaşımsın."],
        ["enemy", "düşman", "He is our enemy.", "O bizim düşmanımız."],
        ["brother", "erkek kardeş / abi", "My brother is lost.", "Kardeşim kayıp."],
        ["sister", "kız kardeş", "She is my sister.", "O benim kız kardeşim."],
        ["father", "baba", "My father is brave.", "Babam cesur."],
        ["mother", "anne", "My mother is kind.", "Annem nazik."],
        ["family", "aile", "My family is here.", "Ailem burada."],
        ["people", "insanlar", "People run away.", "İnsanlar kaçıyor."],
        ["king", "kral", "The king is strong.", "Kral güçlü."],
        ["mage", "büyücü", "She is a young mage.", "O genç bir büyücü."],
        ["hero", "kahraman", "I am no hero.", "Ben kahraman değilim."],
        ["stranger", "yabancı", "A stranger is near.", "Bir yabancı yakında."],
        ["young", "genç", "A young girl runs.", "Genç bir kız koşuyor."],
        ["old", "yaşlı / eski", "An old man speaks.", "Yaşlı bir adam konuşuyor."],
        ["strong", "güçlü", "He is very strong.", "O çok güçlü."],
        ["weak", "zayıf", "I feel weak now.", "Şimdi zayıf hissediyorum."],
        ["brave", "cesur", "Be brave, Kaito.", "Cesur ol, Kaito."],
        ["kind", "nazik / iyi kalpli", "Lyra is kind.", "Lyra nazik."],
        ["lost", "kayıp", "I am lost here.", "Burada kayboldum."],
        ["meet", "tanışmak / buluşmak", "We meet in the mist.", "Siste buluşuyoruz."],
        ["speak", "konuşmak", "Speak to me now.", "Şimdi benimle konuş."],
        ["listen", "dinlemek", "Listen to Lyra.", "Lyra'yı dinle."],
        ["trust", "güvenmek", "Do you trust me?", "Bana güveniyor musun?"],
        ["follow", "takip etmek", "Follow me fast.", "Beni hızlı takip et."],
        ["save", "kurtarmak", "Save my brother.", "Ağabeyimi kurtar."],
        ["stay", "kalmak", "Stay here with me.", "Burada benimle kal."],
        ["together", "birlikte", "We go together.", "Birlikte gidiyoruz."]
      ],
      sentences: [
        ["A young girl stands in front of me.", "Önümde genç bir kız duruyor."],
        ["She is a brave mage.", "O cesur bir büyücü."],
        ["I am a stranger here and lost.", "Burada yabancıyım ve kayboldum."],
        ["Listen to my voice and trust me.", "Sesimi dinle ve bana güven."],
        ["Her brother is lost in Eldoria.", "Ağabeyi Eldoria'da kayıp."],
        ["My family is in a new world.", "Ailem başka bir dünyada."],
        ["The old king is very strong.", "Eski kral çok güçlü."],
        ["He is an enemy to all people.", "O tüm insanların düşmanı."],
        ["Stay with me — we are not weak.", "Benimle kal — zayıf değiliz."],
        ["My father and mother say be kind.", "Babam ve annem nazik ol der."],
        ["Do not speak to the stranger.", "Yabancıyla konuşma."],
        ["A hero saves the weak.", "Bir kahraman zayıfları kurtarır."],
        ["Follow my sister fast.", "Kız kardeşimi hızlı takip et."],
        ["We meet as friends now.", "Bugün arkadaş olarak buluşuyoruz."],
        ["We go together now.", "Şimdi birlikte gidiyoruz."]
      ],
      story: {
        title: "Bölüm 3: Gümüş Saçlı Büyücü",
        image: "assets/a1-s03.jpg",
        en: "A young girl stands in front of the wall. Her eyes are strong and kind. \"You are a stranger,\" she says. \"My name is Lyra. I am a mage of Aurelia.\" I speak fast. \"I am lost! My name is Kaito.\" Lyra looks at the fire on my hand. She stops and listens. \"A lost hero? No... Malrik is our enemy. His people are near.\" My hand is weak, but she says, \"Be brave, Kaito. Follow me. My brother is lost too. Stay together, and I trust we save our family!\"",
        tr: "Duvarın önünde genç bir kız duruyor. Gözleri güçlü ve nazik. \"Sen bir yabancısın,\" diyor. \"Adım Lyra. Aurelia'nın bir büyücüsüyüm.\" Hızlı konuşuyorum. \"Kayboldum! Adım Kaito.\" Lyra elimdeki ateşe bakıyor. Duruyor ve dinliyor. \"Kayıp bir kahraman mı? Hayır... Malrik bizim düşmanımız. Adamları yakında.\" Elim zayıf hissediyor ama o diyor ki: \"Cesur ol Kaito. Beni takip et. Benim ağabeyim de kayıp. Birlikte kalalım, ailemizi kurtaracağımıza inanıyorum!\"",
        cliffhanger: "Malrik'in adamları yaklaşıyor ve Lyra'nın ağabeyi de kayıp!",
        questions: [
          { q: "Lyra kimdir?", options: ["Aurelia'dan genç bir büyücü", "Solmere'den bir öğrenci", "Malrik'in kardeşi"], answer: 0 },
          { q: "Malrik'in durumu nedir?", options: ["Kaito'nun arkadaşı", "Düşman ve adamları yakında", "Yaşlı bir öğretmen"], answer: 1 }
        ]
      }
    }),

    // ===================== SET 4 (91–120): Doğa & Renkler =====================
    makeSet({
      id: "a1-s04",
      order: 4,
      title: "Set 4: Gümüş Orman",
      theme: "Orman, doğa, gökyüzü ve renkler",
      words: [
        ["forest", "orman", "This forest is big.", "Bu orman büyük."],
        ["tree", "ağaç", "A tall tree is here.", "Yüksek bir ağaç burada."],
        ["leaf", "yaprak", "A silver leaf falls.", "Gümüş bir yaprak düşüyor."],
        ["flower", "çiçek", "I see a blue flower.", "Mavi bir çiçek görüyorum."],
        ["grass", "çim", "Green grass is soft.", "Yeşil çim yumuşak."],
        ["path", "patika / yol", "Follow this path.", "Bu patikayı takip et."],
        ["sky", "gökyüzü", "The sky is dark.", "Gökyüzü karanlık."],
        ["moon", "ay", "The moon is silver.", "Ay gümüş rengi."],
        ["star", "yıldız", "One bright star shines.", "Bir parlak yıldız parlıyor."],
        ["sun", "güneş", "The sun is warm.", "Güneş sıcak."],
        ["wind", "rüzgar", "The wind is cold.", "Rüzgar soğuk."],
        ["mist", "sis", "White mist is here.", "Beyaz sis burada."],
        ["silver", "gümüş", "A silver moon shines.", "Gümüş bir ay parlıyor."],
        ["red", "kırmızı", "A red light burns.", "Kırmızı bir ışık yanıyor."],
        ["blue", "mavi", "Blue eyes look at me.", "Mavi gözler bana bakıyor."],
        ["green", "yeşil", "Green trees are tall.", "Yeşil ağaçlar uzun."],
        ["white", "beyaz", "White mist falls.", "Beyaz sis iniyor."],
        ["black", "siyah", "Black sky above.", "Yukarıda siyah gökyüzü."],
        ["gold", "altın", "A gold star shines.", "Altın bir yıldız parlıyor."],
        ["bright", "parlak", "The light is bright.", "Işık parlak."],
        ["quiet", "sessiz / sakin", "The forest is quiet.", "Orman sessiz."],
        ["tall", "uzun", "A tall tree stands.", "Uzun bir ağaç duruyor."],
        ["deep", "derin", "The mist is deep.", "Sis derin."],
        ["shine", "parlamak", "The stars shine.", "Yıldızlar parlıyor."],
        ["hide", "saklanmak / saklamak", "Hide in the trees.", "Ağaçların arasına saklan."],
        ["move", "hareket etmek", "Do not move!", "Hareket etme!"],
        ["jump", "zıplamak", "Jump over the stone.", "Taşın üzerinden zıpla."],
        ["grow", "büyümek", "Flowers grow here.", "Burada çiçekler büyür."],
        ["glow", "ışıldamak", "The leaf glows blue.", "Yaprak mavi ışıldıyor."],
        ["shadow", "gölge", "A black shadow moves.", "Siyah bir gölge hareket ediyor."]
      ],
      sentences: [
        ["We walk on a quiet forest path.", "Sessiz bir orman patikasında yürüyoruz."],
        ["Tall green trees grow in the deep mist.", "Uzun yeşil ağaçlar derin siste büyüyor."],
        ["The silver moon shines in the black sky.", "Gümüş ay siyah gökyüzünde parlıyor."],
        ["A blue flower glows on the grass.", "Mavi bir çiçek çimlerin üzerinde ışıldıyor."],
        ["The cold wind moves the red leaf.", "Soğuk rüzgar kırmızı yaprağı hareket ettiriyor."],
        ["A gold star is bright tonight.", "Altın bir yıldız bu gece parlak."],
        ["Hide under the big tree!", "Büyük ağacın altına saklan!"],
        ["A black shadow moves fast.", "Siyah bir gölge hızlı hareket ediyor."],
        ["Jump over the cold stone.", "Taşın üzerinden zıpla."],
        ["The white mist is very deep.", "Beyaz sis çok derin."],
        ["Do not move — listen to the wind.", "Hareket etme — rüzgarı dinle."],
        ["The warm sun will come.", "Sıcak güneş gelecek."]
      ],
      story: {
        title: "Bölüm 4: Parlayan Yapraklar",
        image: "assets/a1-s04.jpg",
        en: "We follow Lyra into a quiet forest. Tall trees grow in deep white mist. Under the black sky, the silver moon and gold stars shine. Blue flowers glow in the green grass! The cold wind moves a red leaf to my step. \"Look!\" Lyra says. \"Solmere is on this path.\" But I stop. A black shadow moves fast under a big tree! \"Hide!\" Lyra calls. We jump into the grass and do not move. In the red light, something small glows!",
        tr: "Lyra'yı sessiz bir ormana doğru takip ediyoruz. Uzun ağaçlar derin beyaz siste büyüyor. Siyah gökyüzünün altında gümüş ay ve altın yıldızlar parlıyor. Yeşil çimlerde mavi çiçekler ışıldıyor! Soğuk rüzgar ayağıma kırmızı bir yaprak savuruyor. \"Bak!\" diyor Lyra. \"Solmere bu patikada.\" Ama ben duruyorum. Büyük bir ağacın altında siyah bir gölge hızla hareket ediyor! \"Saklan!\" diye sesleniyor Lyra. Çimlere zıplıyoruz ve kıpırdamıyoruz. Kırmızı ışıkta küçük bir şey parlamaya başlıyor!",
        cliffhanger: "Gölgenin içinde kırmızı ışıkla parlayan gizemli bir şey var!",
        questions: [
          { q: "Ormandaki çiçekler nasıl ışıldıyor?", options: ["Mavi", "Kırmızı", "Siyah"], answer: 0 },
          { q: "Lyra neden 'Saklan!' diye sesleniyor?", options: ["Soğuk rüzgar çıktığı için", "Siyah bir gölge hareket ettiği için", "Yağmur başladığı için"], answer: 1 }
        ]
      }
    }),

    // ===================== SET 5 (121–150): Hayvanlar & Ignis'in Doğuşu =====================
    makeSet({
      id: "a1-s05",
      order: 5,
      title: "Set 5: Ateşli Yumurta",
      theme: "Hayvanlar, ejderha ve boyut sıfatları",
      words: [
        ["egg", "yumurta", "I see a red egg.", "Kırmızı bir yumurta görüyorum."],
        ["dragon", "ejderha", "A small dragon is born.", "Küçük bir ejderha doğdu."],
        ["wing", "kanat", "Look at its wings.", "Kanatlarına bak."],
        ["horn", "boynuz", "Two gold horns.", "İki altın boynuz."],
        ["tail", "kuyruk", "A warm tail moves.", "Sıcak bir kuyruk hareket ediyor."],
        ["bird", "kuş", "A blue bird flies.", "Mavi bir kuş uçuyor."],
        ["wolf", "kurt", "A black wolf is near.", "Siyah bir kurt yakında."],
        ["cat", "kedi", "A quiet white cat.", "Sessiz beyaz bir kedi."],
        ["dog", "köpek", "A strong brown dog.", "Güçlü kahverengi bir köpek."],
        ["horse", "at", "A fast white horse.", "Hızlı beyaz bir at."],
        ["animal", "hayvan", "It is a kind animal.", "O nazik bir hayvan."],
        ["fly", "uçmak", "Birds fly in the sky.", "Kuşlar gökyüzünde uçar."],
        ["sleep", "uyumak", "The dragon sleeps now.", "Ejderha şimdi uyuyor."],
        ["bite", "ısırmak", "Do not bite my hand!", "Elimi ısırma!"],
        ["break", "kırmak / çatlamak", "The egg breaks open.", "Yumurta çatlayıp açılıyor."],
        ["crack", "çatlak / çatlamak", "I hear a crack.", "Bir çatlama duyuyorum."],
        ["burn", "yanmak / yakmak", "The red stone burns.", "Kırmızı taş yanıyor."],
        ["hot", "sıcak", "This egg is hot!", "Bu yumurta sıcak!"],
        ["cute", "sevimli", "The dragon is cute.", "Ejderha sevimli."],
        ["tiny", "minicik", "Tiny orange wings.", "Minicik turuncu kanatlar."],
        ["loud", "gürültülü / yüksek", "A loud sound comes.", "Yüksek bir ses geliyor."],
        ["soft", "yumuşak", "Soft warm grass.", "Yumuşak sıcak çim."],
        ["hard", "sert", "A hard red stone.", "Sert kırmızı bir taş."],
        ["happy", "mutlu", "The baby is happy.", "Yavru mutlu."],
        ["baby", "yavru / bebek", "A baby dragon!", "Yavru bir ejderha!"],
        ["wild", "vahşi", "A wild wolf runs.", "Vahşi bir kurt koşuyor."],
        ["orange", "turuncu", "Orange fire glows.", "Turuncu ateş ışıldıyor."],
        ["brown", "kahverengi", "Brown forest floor.", "Kahverengi orman zemini."],
        ["hold", "tutmak", "Hold the egg now.", "Yumurtayı şimdi tut."],
        ["keep", "korumak / saklamak", "Keep it warm.", "Onu sıcak tut."]
      ],
      sentences: [
        ["I hold a hot red egg.", "Sıcak kırmızı bir yumurta tutuyorum."],
        ["The hard egg will crack and break.", "Sert yumurta çatlamaya ve kırılmaya başlıyor."],
        ["A tiny baby dragon opens its eyes!", "Minicik yavru bir ejderha gözlerini açıyor!"],
        ["It has orange wings and two gold horns.", "Turuncu kanatları ve iki altın boynuzu var."],
        ["Its small tail is soft and warm.", "Küçük kuyruğu yumuşak ve sıcak."],
        ["The cute dragon sleeps in my hand.", "Sevimli ejderha elimde uyuyor."],
        ["A loud wolf voice comes from the dark.", "Karanlıktan yüksek bir kurt sesi geliyor."],
        ["The blue bird can fly up.", "Mavi kuş yükseğe uçabilir."],
        ["A wild dog is brown and fast.", "Vahşi bir köpek kahverengi ve hızlı."],
        ["Do not bite my hand, Ignis!", "Elimi ısırma, Ignis!"],
        ["Keep this happy animal warm.", "Bu mutlu hayvanı güvende tut."]
      ],
      story: {
        title: "Bölüm 5: Ignis'in Doğuşu",
        image: "assets/a1-s05.jpg",
        en: "No wolf is here — it is a hot red egg on the soft grass! I touch it, and I hear a loud crack! The hard egg breaks open in orange fire. A tiny baby dragon looks up at me! It has two gold horns, small wings, and a warm tail. \"A dragon!\" Lyra says. She cannot stop looking. The cute baby burns my hand? No, it is warm and happy! \"Your name is Ignis,\" I say. Ignis jumps to my hand. Then a wild black wolf calls in the forest — it is not the only one!",
        tr: "Burada kurt yok — yumuşak çimlerin üzerinde sıcak kırmızı bir yumurta var! Dokunuyorum ve yüksek bir çatlama duyuyorum! Sert yumurta turuncu ateş içinde kırılıp açılıyor. Minicik yavru bir ejderha bana bakıyor! İki altın boynuzu, küçük kanatları ve sıcak bir kuyruğu var. \"Bir ejderha!\" diyor Lyra. Gözlerine inanamıyor. Sevimli yavru elimi yakıyor mu? Hayır, ılık ve mutlu! \"Adın Ignis,\" diyorum. Ignis omzuma zıplıyor. Sonra ormanda vahşi siyah bir kurt uluyor — yalnız değil!",
        cliffhanger: "Ignis yumurtadan çıktı ama ormanda vahşi kurt sürüsü yaklaşıyor!",
        questions: [
          { q: "Yumurtadan ne çıkıyor?", options: ["Mavi bir kuş", "Minicik bir ateş ejderhası", "Beyaz bir kedi"], answer: 1 },
          { q: "Bölümün sonunda ormanda ne oluyor?", options: ["Güneş doğuyor", "Vahşi siyah bir kurt uluyor", "Kaito uyuyor"], answer: 1 }
        ]
      }
    }),

    // ===================== SET 6 (151–180): Yerler, Yönler & Solmere =====================
    makeSet({
      id: "a1-s06",
      order: 6,
      title: "Set 6: Solmere Köyü",
      theme: "Yerler, yönler ve fenerli köy",
      words: [
        ["village", "köy", "Solmere is a quiet village.", "Solmere sessiz bir köy."],
        ["town", "kasaba", "A small warm town.", "Küçük sıcak bir kasaba."],
        ["city", "şehir", "A big bright city.", "Büyük parlak bir şehir."],
        ["street", "sokak", "Walk down this street.", "Bu sokaktan aşağı yürü."],
        ["road", "yol", "Follow the stone road.", "Taş yolu takip et."],
        ["bridge", "köprü", "Cross the old bridge.", "Eski köprüden geç."],
        ["house", "ev", "A warm wooden house.", "Sıcak bir ev."],
        ["shop", "dükkan", "The shop is open.", "Dükkan açık."],
        ["market", "pazar", "Meet at the market.", "Pazarda buluşalım."],
        ["tower", "kule", "I see a tall tower.", "Yüksek bir kule görüyorum."],
        ["gate", "büyük kapı", "The village gate opens.", "Köy kapısı açılıyor."],
        ["river", "nehir", "A blue river runs.", "Mavi bir nehir akıyor."],
        ["left", "sol", "Look to the left.", "Sola bak."],
        ["right", "sağ", "Turn to the right.", "Sağa dön."],
        ["north", "kuzey", "Go north now.", "Şimdi kuzeye git."],
        ["south", "güney", "Aurelia is south.", "Aurelia güneyde."],
        ["east", "doğu", "Look to the east.", "Doğuya bak."],
        ["west", "batı", "The sun goes west.", "Güneş batıya gider."],
        ["turn", "dönmek", "Turn left at the bridge.", "Köprüde sola dön."],
        ["cross", "geçmek", "Cross the river.", "Nehri geç."],
        ["enter", "girmek", "Enter the village.", "Köye gir."],
        ["leave", "ayrılmak", "We leave at night.", "Gece ayrılıyoruz."],
        ["far", "uzak", "The city is far.", "Şehir uzak."],
        ["closeby", "yakında", "Solmere is closeby.", "Solmere yakında."],
        ["map", "harita", "Look at this map.", "Bu haritaya bak."],
        ["place", "yer", "A safe place.", "Güvenli bir yer."],
        ["safe", "güvenli", "You are safe here.", "Burada güvendesin."],
        ["lantern", "fener", "Orange lanterns glow.", "Turuncu fenerler ışıldıyor."],
        ["sign", "işaret / tabela", "I see a red sign.", "Kırmızı bir işaret görüyorum."],
        ["welcome", "hoş geldin", "Welcome to Solmere!", "Solmere'ye hoş geldin!"]
      ],
      sentences: [
        ["We run fast on the stone road.", "Taş yolda hızlı koşuyoruz."],
        ["Turn left at the old bridge.", "Eski köprüde sola dön."],
        ["Cross the blue river to enter the village.", "Köye girmek için mavi nehri geç."],
        ["Warm orange lanterns glow on the street.", "Sıcak turuncu fenerler sokakta ışıldıyor."],
        ["The market and small shop are open.", "Pazar ve küçük dükkan açık."],
        ["Starfall is a tall tower in the north.", "Starfall kuzeyde yüksek bir kule."],
        ["This is a safe place for us.", "Burası bizim için güvenli bir yer."],
        ["Look at the map — the city is far.", "Haritaya bak — şehir uzak."],
        ["We see a red sign at the gate.", "Kapıda kırmızı bir işaret görüyoruz."],
        ["An old man says welcome to Solmere.", "Yaşlı bir adam Solmere'ye hoş geldin diyor."],
        ["We must leave before dark.", "Şafaktan önce ayrılmalıyız."]
      ],
      story: {
        title: "Bölüm 6: Fenerli Sığınak",
        image: "assets/a1-s06.jpg",
        en: "We run fast down the road! Ignis sleeps under my hand. \"Turn left!\" Lyra calls. We cross the old bridge over a blue river. Near us, warm orange lanterns glow at a big wooden gate. A sign says: \"Welcome to Solmere.\" We enter the quiet village. Houses, a small shop, and a bright market stand on the street. Far in the north, a tall tower touches the stars. \"That is Starfall,\" Lyra says. \"We are safe here tonight.\" But near the gate, I see a black sign — a shadow enemy is closeby!",
        tr: "Yoldan aşağı hızla koşuyoruz! Ignis ceketimin altında uyuyor. \"Sola dön!\" diye sesleniyor Lyra. Mavi nehrin üzerindeki eski köprüden geçiyoruz. İleride büyük ahşap bir kapıda sıcak turuncu fenerler ışıldıyor. Tabelada \"Solmere'ye hoş geldin\" yazıyor. Sessiz köye giriyoruz. Sokakta evler, küçük bir dükkan ve aydınlık bir pazar var. Uzak kuzeyde yüksek bir kule yıldızlara değiyor. \"Orası Starfall,\" diyor Lyra. \"Bu gece burada güvendeyiz.\" Ama kapının yanında siyah bir işaret görüyorum — bir gölge izcisi yakında!",
        cliffhanger: "Güvenli sandıkları köyün kapısında Malrik'in işareti var!",
        questions: [
          { q: "Uzak kuzeyde yıldızlara değen yüksek kule nedir?", options: ["Solmere", "Starfall", "Aurelia"], answer: 1 },
          { q: "Kaito köy kapısının yanında ne görüyor?", options: ["Siyah bir işaret", "Bir at", "Bir çiçek"], answer: 0 }
        ]
      }
    }),

    // ===================== SET 7 (181–210): Yiyecek & İçecek =====================
    makeSet({
      id: "a1-s07",
      order: 7,
      title: "Set 7: Gece Pazarı",
      theme: "Yiyecek, içecek ve masa sohbeti",
      words: [
        ["food", "yemek / yiyecek", "I want warm food.", "Sıcak yemek istiyorum."],
        ["water", "su", "Drink cold water.", "Soğuk su iç."],
        ["bread", "ekmek", "Hot soft bread.", "Sıcak yumuşak ekmek."],
        ["soup", "çorba", "This soup is warm.", "Bu çorba sıcak."],
        ["meat", "et", "A small piece of meat.", "Küçük bir parça et."],
        ["fish", "balık", "Fresh river fish.", "Taze nehir balığı."],
        ["fruit", "meyve", "Sweet red fruit.", "Tatlı kırmızı meyve."],
        ["apple", "elma", "Ignis likes this apple.", "Ignis bu elmayı seviyor."],
        ["milk", "süt", "Warm white milk.", "Sıcak beyaz süt."],
        ["tea", "çay", "Drink hot tea.", "Sıcak çay iç."],
        ["eat", "yemek yemek", "We eat at the market.", "Pazarda yiyoruz."],
        ["drink", "içmek", "Drink your water.", "Suyunu iç."],
        ["cook", "pişirmek", "She cooks warm soup.", "Sıcak çorba pişiriyor."],
        ["buy", "satın almak", "Buy bread and fruit.", "Ekmek ve meyve al."],
        ["sell", "satmak", "They sell fresh fish.", "Taze balık satıyorlar."],
        ["hungry", "aç", "I am very hungry!", "Çok açım!"],
        ["thirsty", "susuz", "Are you thirsty?", "Susuz musun?"],
        ["sweet", "tatlı", "This fruit is sweet.", "Bu meyve tatlı."],
        ["fresh", "taze", "Fresh warm bread.", "Taze sıcak ekmek."],
        ["delicious", "lezzetli", "The soup is delicious.", "Çorba lezzetli."],
        ["table", "masa", "Sit at the table.", "Masaya otur."],
        ["cup", "fincan / bardak", "A cup of tea.", "Bir fincan çay."],
        ["bowl", "kase", "A big bowl of soup.", "Büyük bir kase çorba."],
        ["plate", "tabak", "Food on the plate.", "Tabakta yemek."],
        ["goldcoin", "altın sikke", "Give one goldcoin.", "Bir altın sikke ver."],
        ["share", "paylaşmak", "Share the bread.", "Ekmeği paylaş."],
        ["give", "vermek", "Give me water.", "Bana su ver."],
        ["take", "almak", "Take an apple.", "Bir elma al."],
        ["sit", "oturmak", "Sit quietly here.", "Burada sessizce otur."],
        ["pay", "ödemek", "Pay at the shop.", "Dükkanda öde."]
      ],
      sentences: [
        ["I am hungry and thirsty after the road.", "Yoldan sonra aç ve susuzum."],
        ["We sit at a small wooden table.", "Küçük bir masaya oturuyoruz."],
        ["They sell fresh bread, meat, and fish.", "Taze ekmek, et ve balık satıyorlar."],
        ["I buy a bowl of delicious warm soup.", "Bir kase lezzetli sıcak çorba alıyorum."],
        ["Lyra drinks a cup of sweet tea.", "Lyra bir fincan tatlı çay içiyor."],
        ["Ignis eats a red apple and drinks milk.", "Ignis kırmızı bir elma yiyor ve süt içiyor."],
        ["She shares a plate of fruit with me.", "Bir tabak meyveyi benimle paylaşıyor."],
        ["Give me cold water, please.", "Bana soğuk su ver."],
        ["Lyra pays one goldcoin at the shop.", "Lyra dükkanda bir altın sikke ödüyor."],
        ["They cook warm food for people.", "Yolcular için sıcak yemek pişiriyorlar."]
      ],
      story: {
        title: "Bölüm 7: Sıcak Çorba ve Gölge",
        image: "assets/a1-s07.jpg",
        en: "We are hungry and thirsty! At the bright market, a kind woman cooks hot food. Lyra pays one goldcoin and buys warm soup, fresh bread, and river fish. We sit at a small table. I drink cold water and eat a bowl of delicious soup. Lyra drinks a cup of sweet tea. Ignis takes a red apple from my plate and eats it fast! People look happy and share milk and fruit. Then the loud market goes quiet. A tall man in black walks by our table and looks at my fire hand!",
        tr: "Aç ve susuzuz! Aydınlık gece pazarında iyi kalpli bir kadın sıcak yemek pişiriyor. Lyra bir altın sikke ödeyip sıcak çorba, taze ekmek ve nehir balığı alıyor. Küçük bir masaya oturuyoruz. Soğuk su içip bir kase lezzetli çorba yiyorum. Lyra bir fincan tatlı çay içiyor. Ignis tabağımdan kırmızı bir elma alıp hızla yiyor! İnsanlar gülümseyip süt ve meyve paylaşıyor. Sonra gürültülü pazar sessizleşiyor. Siyahlı uzun bir adam masamızın önünden geçip doğrudan ateşli elime bakıyor!",
        cliffhanger: "Gürültülü pazar aniden susuyor ve siyahlı adam Kaito'nun elini fark ediyor!",
        questions: [
          { q: "Ignis tabaktan ne alıp yiyor?", options: ["Balık", "Kırmızı bir elma", "Ekmek"], answer: 1 },
          { q: "Pazar neden aniden sessizleşiyor?", options: ["Siyahlı uzun bir adam geliyor", "Yemek bitiyor", "Yağmur başlıyor"], answer: 0 }
        ]
      }
    }),

    // ===================== SET 8 (211–240): Zaman & Günler =====================
    makeSet({
      id: "a1-s08",
      order: 8,
      title: "Set 8: Zamanın İşareti",
      theme: "Zaman kelimeleri, günler ve kırmızı ay",
      words: [
        ["time", "zaman", "We have no time.", "Zamanımız yok."],
        ["day", "gün", "A long dark day.", "Uzun karanlık bir gün."],
        ["night", "gece", "At night we hide.", "Gece saklanıyoruz."],
        ["morning", "sabah", "Leave in the morning.", "Sabah ayrıl."],
        ["evening", "akşam", "In the cold evening.", "Soğuk akşamda."],
        ["dawn", "şafak", "Move at dawn.", "Şafakta hareket et."],
        ["today", "bugün", "Today is dangerous.", "Bugün tehlikeli."],
        ["tomorrow", "yarın", "We reach it tomorrow.", "Yarın ulaşırız."],
        ["yesterday", "dün", "Yesterday was calm.", "Dün sakindi."],
        ["week", "hafta", "One week to go.", "Bir hafta kaldı."],
        ["month", "ay", "One short month.", "Kısa bir ay."],
        ["year", "yıl", "Every dark year.", "Her karanlık yıl."],
        ["hour", "saat (süre)", "Wait one hour.", "Bir saat bekle."],
        ["minute", "dakika", "Run! Five minutes!", "Koş! Beş dakika!"],
        ["second", "saniye", "In one second.", "Bir saniyede."],
        ["always", "her zaman", "I always trust you.", "Sana her zaman güvenirim."],
        ["never", "asla", "Never give up.", "Asla pes etme."],
        ["soon", "yakında / birazdan", "Dawn comes soon.", "Şafak yakında geliyor."],
        ["late", "geç", "We are late!", "Geç kaldık!"],
        ["early", "erken", "Wake up early.", "Erken uyan."],
        ["long", "uzun", "A long road ahead.", "Önde uzun bir yol."],
        ["short", "kısa", "A short night.", "Kısa bir gece."],
        ["start", "başlamak", "The game starts now.", "Oyun şimdi başlıyor."],
        ["end", "son / bitmek", "Is this the end?", "Bu son mu?"],
        ["first", "ilk", "The first key.", "İlk anahtar."],
        ["last", "son / sonuncu", "Our last chance.", "Son şansımız."],
        ["every", "her", "Every night he hunts.", "Her gece avlanır."],
        ["still", "hala", "We still have hope.", "Hala umudumuz var."],
        ["again", "tekrar", "Try again now.", "Şimdi tekrar dene."],
        ["ready", "hazır", "Are you ready?", "Hazır mısın?"]
      ],
      sentences: [
        ["We have no time to wait today.", "Bugün beklemeye zamanımız yok."],
        ["Yesterday I was in a quiet room.", "Dün sessiz bir odadaydım."],
        ["Tomorrow morning we start the long road.", "Yarın sabah uzun yola başlıyoruz."],
        ["We must move early at dawn.", "Şafakta erken hareket etmeliyiz."],
        ["It is late at night now.", "Şimdi gece geç oldu."],
        ["Wait one hour — no, five minutes!", "Bir saat bekle — hayır, beş dakika!"],
        ["The red moon comes soon this month.", "Kırmızı ay bu ay yakında geliyor."],
        ["Every week Malrik looks for the first key.", "Her hafta Malrik ilk anahtarı arıyor."],
        ["Never stop and never look back.", "Asla durma ve asla geriye bakma."],
        ["I am always ready to help.", "Yardım etmeye her zaman hazırım."],
        ["In one second, start again!", "Bir saniyede tekrar dene!"]
      ],
      story: {
        title: "Bölüm 8: Kırmızı Ay'a Üç Gün",
        image: "assets/a1-s08.jpg",
        en: "We run out of the market in one second! We hide in a dark place for ten minutes. \"Who was that?\" I ask. Lyra looks at the red moon sky. \"Every year, on the last night of this month, the red moon comes up. We have three days!\" Tomorrow morning we leave Solmere early at dawn. \"If we are late, Malrik finds the first key before us.\" I look at my warm hand. Yesterday I was a young student. Today I have a dragon and a long road. I still have fear, but I say, \"I am ready!\"",
        tr: "Bir saniyede pazardan dışarı koşuyoruz! On dakika karanlık bir köşede saklanıyoruz. \"O kimdi?\" diye soruyorum. Lyra kırmızı ay gökyüzüne bakıyor. \"Her yıl, bu ayın son gecesinde kırmızı ay doğar. Üç günümüz var!\" Yarın sabah şafakta erken Solmere'den ayrılacağız. \"Geç kalırsak Malrik ilk anahtarı bizden önce bulur.\" Sıcak elime bakıyorum. Dün sıradan bir öğrenciydim. Bugün bir ejderham ve uzun bir yolum var. Hala korkuyorum ama \"Hazırım!\" diyorum.",
        cliffhanger: "Kırmızı ayın doğmasına ve ilk anahtarın uyanmasına sadece 3 gün kaldı!",
        questions: [
          { q: "İlk anahtar için ne kadar zamanları var?", options: ["Üç gün", "Bir yıl", "Beş dakika"], answer: 0 },
          { q: "Ne zaman yola çıkacaklar?", options: ["Dün", "Yarın şafakta erken", "Gelecek hafta"], answer: 1 }
        ]
      }
    }),

    // ===================== SET 9 (241–270): Duygular & Sıfatlar =====================
    makeSet({
      id: "a1-s09",
      order: 9,
      title: "Set 9: Duygu Bağı",
      theme: "Duygular, cesaret ve Ignis ile bağ",
      words: [
        ["feel", "hissetmek", "I feel warm inside.", "İçimde sıcak hissediyorum."],
        ["afraid", "korkmuş", "Do not be afraid.", "Korkma."],
        ["sad", "üzgün", "Why are you sad?", "Neden üzgünsün?"],
        ["angry", "kızgın", "Ignis is angry.", "Ignis kızgın."],
        ["tired", "yorgun", "I am very tired.", "Çok yorgunum."],
        ["calm", "sakin", "Stay calm now.", "Şimdi sakin kal."],
        ["hope", "umut", "I still have hope.", "Hala umudum var."],
        ["love", "sevgi / sevmek", "I love my friends.", "Arkadaşlarımı seviyorum."],
        ["smile", "gülümsemek", "Lyra smiles at me.", "Lyra bana gülümsüyor."],
        ["cry", "ağlamak", "Do not cry.", "Ağlama."],
        ["laugh", "gülmek", "We laugh together.", "Birlikte gülüyoruz."],
        ["dream", "hayal / rüya", "A bright dream.", "Parlak bir hayal."],
        ["good", "iyi", "A good plan.", "İyi bir plan."],
        ["bad", "kötü", "A bad sign.", "Kötü bir işaret."],
        ["true", "gerçek / doğru", "Is this true?", "Bu doğru mu?"],
        ["false", "yanlış / sahte", "That story is false.", "O hikaye yanlış."],
        ["alone", "yalnız", "You are not alone.", "Yalnız değilsin."],
        ["sure", "emin", "Are you sure?", "Emin misin?"],
        ["proud", "gururlu", "I am proud of you.", "Seninle gurur duyuyorum."],
        ["care", "önemsemek", "I care about you.", "Seni önemsiyorum."],
        ["hurt", "incitmek / acımak", "Are you hurt?", "Yaralandın mı?"],
        ["promise", "söz vermek", "I promise to stay.", "Kalacağıma söz veriyorum."],
        ["heart", "kalp", "A brave heart.", "Cesur bir kalp."],
        ["soul", "ruh", "Our souls glow.", "Ruhlarımız ışıldıyor."],
        ["gentle", "nazik / yumuşak", "Be gentle with Ignis.", "Ignis'e nazik ol."],
        ["fierce", "vahşi / güçlü", "A fierce flame.", "Güçlü bir alev."],
        ["silent", "sessiz", "The night is silent.", "Gece sessiz."],
        ["warmth", "sıcaklık", "Feel the warmth.", "Sıcaklığı hisset."],
        ["sorry", "üzgün / özür", "I am sorry.", "Özür dilerim."],
        ["thank", "teşekkür etmek", "Thank you, friend.", "Teşekkürler, arkadaşım."]
      ],
      sentences: [
        ["Do not be afraid — you are not alone.", "Korkma — yalnız değilsin."],
        ["I am tired and sad tonight.", "Bu gece yorgun ve üzgünüm."],
        ["Stay calm and listen to your heart.", "Sakin kal ve kalbini dinle."],
        ["Ignis is small, gentle, and fierce.", "Ignis küçük, nazik ve güçlü."],
        ["Lyra smiles and says I am proud.", "Lyra gülümsüyor ve gurur duyduğunu söylüyor."],
        ["I promise to help and care for you.", "Sana yardım edeceğime ve koruyacağıma söz veriyorum."],
        ["Thank you for the warmth and hope.", "Sıcaklık ve umut için teşekkürler."],
        ["Are you hurt? No, I feel good.", "Yaralandın mı? Hayır, iyi hissediyorum."],
        ["That shadow dream was bad and false.", "O gölge rüyası kötü ve sahteydi."],
        ["We laugh in the silent morning.", "Sessiz sabahta gülüyoruz."]
      ],
      story: {
        title: "Bölüm 9: Yalnız Değilsin",
        image: "assets/a1-s09.jpg",
        en: "In the silent night, I am tired and sad. I sit on the stone floor. \"Is this true?\" I ask. \"I am afraid to hurt you.\" Ignis flies to my heart with gentle warmth. Its orange soul glows bright! Lyra smiles and sits near me. \"You are not alone, Kaito. I am proud of you. I promise we find my brother and end this bad dream together.\" I laugh softly. \"Thank you, Lyra.\" For the first time, I feel calm hope in my heart — until a cold wind comes down on us!",
        tr: "Sessiz gecede yorgun ve üzgünüm. Taş zemine oturuyorum. \"Bu gerçek mi?\" diye soruyorum. \"Sizi incitmekten korkuyorum.\" Ignis yumuşak bir sıcaklıkla kalbime konuyor. Turuncu ruhu parlak ışıldıyor! Lyra gülümseyip yanıma oturuyor. \"Yalnız değilsin Kaito. Seninle gurur duyuyorum. Ağabeyimi bulup bu kötü rüyayı birlikte bitireceğimize söz veriyorum.\" Hafifçe gülüyorum. \"Teşekkürler Lyra.\" İlk kez kalbimde sakin bir umut hissediyorum — ta ki soğuk bir yağmur çatıya vurana kadar!",
        cliffhanger: "Umut doğarken soğuk bir fırtına başlıyor!",
        questions: [
          { q: "Kaito'nun kalbine sıcaklık veren kimdir?", options: ["Malrik", "Ignis", "Yaşlı bir adam"], answer: 1 },
          { q: "Lyra ne sözü veriyor?", options: ["Kötü rüyayı birlikte bitireceklerine", "Solmere'de kalacaklarına", "Kaito'yu bırakacağına"], answer: 0 }
        ]
      }
    }),

    // ===================== SET 10 (271–300): Su, Hava & Hareket =====================
    makeSet({
      id: "a1-s10",
      order: 10,
      title: "Set 10: Mavi Nehir",
      theme: "Hava durumu, su, fırtına ve hareket",
      words: [
        ["rain", "yağmur / yağmak", "Cold rain falls.", "Soğuk yağmur yağıyor."],
        ["storm", "fırtına", "A fierce storm comes.", "Şiddetli bir fırtına geliyor."],
        ["cloud", "bulut", "Dark clouds above.", "Yukarıda kara bulutlar."],
        ["thunder", "gök gürültüsü", "Loud thunder roars.", "Yüksek gök gürültüsü gürlüyor."],
        ["ice", "buz", "Cold blue ice.", "Soğuk mavi buz."],
        ["snow", "kar", "White snow falls.", "Beyaz kar yağıyor."],
        ["wet", "ıslak", "My coat is wet.", "Ceketim ıslak."],
        ["dry", "kuru", "Stay dry inside.", "İçeride kuru kal."],
        ["wave", "dalga", "Big river waves.", "Büyük nehir dalgaları."],
        ["swim", "yüzmek", "I cannot swim!", "Yüzemem!"],
        ["sink", "batmak", "The boat sinks!", "Tekne batıyor!"],
        ["float", "süzülmek / yüzmek", "Wood floats on water.", "Odun suda yüzer."],
        ["boat", "tekne", "Take this small boat.", "Bu küçük tekneyi al."],
        ["climb", "tırmanmak", "Climb to the bank.", "Kıyıya tırman."],
        ["drop", "düşürmek / damla", "Drop the wet rope.", "Islak ipi bırak."],
        ["catch", "yakalamak", "Catch my hand!", "Elimi yakala!"],
        ["slip", "kaymak", "Do not slip here.", "Burada kayma."],
        ["heavy", "ağır", "The rain is heavy.", "Yağmur ağır."],
        ["dryland", "kuru toprak", "Reach dryland fast.", "Kuru toprağa hızlı ulaş."],
        ["shake", "sallamak / titremek", "The bridge shakes.", "Köprü sallanıyor."],
        ["blow", "esmek", "Strong wind blows.", "Güçlü rüzgar esiyor."],
        ["flash", "çakmak / şimşek", "A bright flash hits.", "Parlak bir şimşek çakıyor."],
        ["splash", "sıçramak", "Water splashes up.", "Su yukarı sıçrıyor."],
        ["freeze", "donmak", "The river freezes.", "Nehir donuyor."],
        ["melt", "erimek", "Fire melts the ice.", "Ateş buzu eritir."],
        ["high", "yüksek", "High dark waves.", "Yüksek karanlık dalgalar."],
        ["low", "alçak", "Low grey clouds.", "Alçak gri bulutlar."],
        ["clear", "açık / berrak", "The sky is clear.", "Gökyüzü açık."],
        ["air", "hava", "Cold night air.", "Soğuk gece havası."],
        ["breath", "nefes", "Take a deep breath.", "Derin bir nefes al."]
      ],
      sentences: [
        ["Heavy rain and loud thunder start now.", "Şiddetli yağmur ve yüksek gök gürültüsü şimdi başlıyor."],
        ["Dark clouds are in the cold air.", "Kara bulutlar soğuk havayı dolduruyor."],
        ["The wind blows high waves on the river.", "Rüzgar nehirde yüksek dalgalar estiriyor."],
        ["We jump into a small wet boat.", "Küçük ıslak bir tekneye zıplıyoruz."],
        ["Do not slip — catch my hand!", "Kayma — elimi yakala!"],
        ["The water splashes and the boat shakes.", "Su sıçrıyor ve tekne sallanıyor."],
        ["Ice starts to freeze on the water.", "Buz suyun üzerinde donmaya başlıyor."],
        ["Ignis melts the ice with warm fire.", "Ignis sıcak ateşle buzu eritiyor."],
        ["I take a deep breath and climb up.", "Derin bir nefes alıp yukarı tırmanıyorum."],
        ["We come to dryland safe and dry.", "Kuru toprağa güvenli ulaşıyoruz."]
      ],
      story: {
        title: "Bölüm 10: Fırtına Nehri",
        image: "assets/a1-s10.jpg",
        en: "Dawn comes with a dark storm. Heavy rain falls from low clouds. Loud thunder shakes the air, and a bright flash comes on the river! We find a small boat and jump in. High waves splash over us. My warm top is wet, and I cannot swim! \"Catch my hand!\" Lyra calls. The river starts to freeze with cold blue ice. No! The boat will sink! I take a deep breath. Ignis opens its tiny wings and blows warm fire! The ice melts fast. We climb up to dryland — but there stands a dark house with one red eye!",
        tr: "Şafak karanlık bir fırtınayla geliyor. Alçak bulutlardan şiddetli yağmur yağıyor. Gök gürültüsü havayı sarsıyor ve parlak bir şimşek nehre çarpıyor! Küçük bir tekne bulup atlıyoruz. Yüksek dalgalar üzerimize sıçrıyor. Ceketim ıslak ve yüzemiyorum! \"Elimi yakala!\" diye sesleniyor Lyra. Nehir soğuk mavi buzla donmaya başlıyor. Hayır! Tekne batacak! Derin bir nefes alıyorum. Ignis minicik kanatlarını açıp sıcak ateş üflüyor! Buz hızla eriyor. Kuru toprağa tırmanıyoruz — ama ileride tek kırmızı gözlü karanlık bir harabe ev duruyor!",
        cliffhanger: "Fırtınayı aşıyorlar ama karşılarında kırmızı gözlü karanlık bir harabe ev var!",
        questions: [
          { q: "Nehirdeki buzu kim eritiyor?", options: ["Lyra", "Ignis'in sıcak ateşi", "Güneş"], answer: 1 },
          { q: "Kuru toprağa çıkınca önlerinde ne görüyorlar?", options: ["Starfall kulesini", "Kırmızı gözlü karanlık bir harabe ev", "Sıcak bir pazar"], answer: 1 }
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
