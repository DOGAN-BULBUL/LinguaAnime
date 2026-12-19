// LinguaAnime — B1: Birlikte Çürüme & İhanet (1.501 – 2.600 kelime)
// Set 1–5 (150 benzersiz yeni kelime) TAM OYNANABİLİR | Set 6–37 Tema Planı (Yakında)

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
      return "They face ____ here.";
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

  function makeB1Set(cfg) {
    const words = makeWords(cfg.words);
    const sentences = cfg.sentences.map(([en, tr]) => ({ en, tr }));
    return {
      id: cfg.id,
      levelId: "B1",
      status: "ready",
      order: cfg.order,
      title: cfg.title,
      range: `Kelime ${1500 + (cfg.order - 1) * 30 + 1} – ${1500 + cfg.order * 30}`,
      theme: cfg.theme,
      xpReward: 210 + (cfg.order * 10),
      words,
      sentences,
      quiz: makeQuiz(words, sentences),
      story: cfg.story
    };
  }

  const playableSets = [
    // ===================== B1 SET 1 (1501–1530): Mahkeme ve Zincir =====================
    makeB1Set({
      id: "b1-s01",
      order: 1,
      title: "Set 1: Mahkeme ve Zincir",
      theme: "Yargılanma, zincirler ve Demir Senato",
      words: [
        ["senate", "senato", "The iron senate rules.", "Demir senato yönetir."],
        ["tribunal", "mahkeme", "Stand before the tribunal.", "Mahkemenin önünde dur."],
        ["gavel", "tokmak", "The iron gavel strikes.", "Demir tokmak vurur."],
        ["prosecute", "yargılamak", "They prosecute survivors.", "Sağ kalanları yargılıyorlar."],
        ["indictment", "iddianame", "Read the bloody indictment.", "Kanlı iddianameyi oku."],
        ["treason", "vatana ihanet", "Accused of high treason.", "Vatana ihanetle suçlandı."],
        ["testimony", "tanıklık", "A cold forced testimony.", "Soğuk zorlama tanıklık."],
        ["perjury", "yalan tanıklık", "Built on pure perjury.", "Saf yalan tanıklık üstüne."],
        ["jury", "jüri", "A silent rigged jury.", "Sessiz ayarlanmış jüri."],
        ["cuffed", "kelepçeli", "Hands cuffed in steel.", "Eller çelikte kelepçeli."],
        ["gallows", "darağacı", "Shadow of the gallows.", "Darağacının gölgesi."],
        ["convict", "mahkum etmek", "Convict him before dawn.", "Şafaktan önce mahkum et."],
        ["appeal", "itiraz etmek", "Refuse to appeal.", "İtiraz etmeyi reddet."],
        ["chambers", "meclis odası", "Dark stone chambers.", "Karanlık taş meclis odası."],
        ["magistrate", "yargıç", "A cold blind magistrate.", "Soğuk kör yargıç."],
        ["proclaim", "ilan etmek", "Proclaim him guilty.", "Onu suçlu ilan et."],
        ["subdued", "bastırılmış", "Standing silent, subdued.", "Sessiz ve bastırılmış dur."],
        ["manacle", "zincir / pranga", "Heavy ankle manacles.", "Ağır ayak prangaları."],
        ["contempt", "aşağılama / hakaret", "Eyes full of contempt.", "Aşağılama dolu gözler."],
        ["docket", "dava listesi", "Name on the docket.", "Dava listesinde isim."],
        ["verdictall", "kesin hüküm", "Await the verdictall.", "Kesin hükmü bekle."],
        ["spectator", "izleyici", "Cold silent spectators.", "Soğuk sessiz izleyiciler."],
        ["gazing", "dik bakışlı", "Spectators gazing down.", "Aşağı bakan izleyiciler."],
        ["shackled", "zincirli", "Dragged in shackled.", "Zincirli sürüklendi."],
        ["arraign", "suçlamak", "Arraign the blood vessel.", "Kan taşıyıcısını suçla."],
        ["sentenceall", "tam ceza", "No mercy in sentenceall.", "Cezada merhamet yok."],
        ["corruptcourt", "yoz mahkeme", "A grim corruptcourt.", "Kasvetli yoz mahkeme."],
        ["lawless", "kanunsuz", "A cold lawless era.", "Soğuk kanunsuz dönem."],
        ["defiant", "meydan okuyan", "Stand grim and defiant.", "Sert ve meydan okuyan dur."],
        ["condemnall", "hep mahkum", "Senate will condemnall.", "Senato herkesi mahkum eder."]
      ],
      sentences: [
        ["Hands cuffed in manacles, we face the tribunal.", "Ellerimiz prangalı halde mahkemenin önündeyiz."],
        ["The iron senate calls this treason indictment.", "Demir senato buna vatana ihanet iddianamesi diyor."],
        ["A magistrate strikes the gavel in dark chambers.", "Yargıç karanlık mecliste tokmağı vuruyor."],
        ["The silent jury makes perjury from testimony.", "Ayarlanmış jüri tanıklıktan yalan üretiyor."],
        ["Silent spectators look down with cold contempt.", "Sessiz izleyiciler soğuk aşağılamayla bakıyor."],
        ["They proclaim the survivor guilty before gallows.", "Sağ kalanı darağacından önce suçlu ilan ediyorlar."],
        ["I refuse to appeal to a corruptcourt.", "Yoz mahkemeye itiraz etmeyi reddediyorum."],
        ["Shackled in iron, Mira stays grim and defiant.", "Demire zincirli Mira sert ve meydan okuyan duruyor."],
        ["In this lawless realm, senate will condemnall.", "Bu kanunsuz diyarda senato herkesi mahkum eder."],
        ["The magistrate reads the cold sentenceall.", "Yargıç acımasız cezayı okuyor."]
      ],
      story: {
        title: "B1 Bölüm 1: Demir Senato",
        image: "assets/b1-s01.jpg",
        en: "Ten days after Blackwall fell, the Iron Senate captured us in the ash. Hands cuffed in heavy manacles, Mira and I stand defiant before the tribunal. A cold magistrate strikes the iron gavel: \"Arraign them for high treason!\" The indictment blames us for Blackwall's downfall — used on cold perjury! Spectators stare down with cold contempt. As the corruptcourt reads the death sentenceall toward the gallows, I stare back calmly — waiting for one spark in the darkness!",
        tr: "Blackwall'un düşüşünden on gün sonra Demir Senato bizi küllerde yakaladı. Ellerimiz ağır prangalı halde Mira ve ben mahkemenin önünde meydan okuyan duruyoruz. Soğuk bir yargıç demir tokmağı vuruyor: \"Vatana ihanetten yargılayın!\" İddianame Blackwall'un çöküşünü bize yüklüyor — tamamen yalan tanıklık üstüne! İzleyiciler soğuk aşağılamayla bakıyor. Yoz mahkeme darağacı kararını okurken soğukkanlılıkla karşılık veriyorum — karanlıkta tek bir kıvılcım bekleyerek!",
        cliffhanger: "Demir Senato Ren ve Mira'yı idama mahkum ediyor — tam o an karanlıkta bir kıvılcım bekliyor!",
        questions: [
          { q: "Demir Senato Ren ve Mira'yı neyle suçluyor?", options: ["Hırsızlık", "Vatana ihanet / Blackwall'un düşüşü", "Kaçakçılık"], answer: 1 },
          { q: "Dava ne üzerine kurulu?", options: ["Gerçek kanıt", "Ayarlanmış yalan tanıklık", "Halk oyu"], answer: 1 }
        ]
      }
    }),

    // ===================== B1 SET 2 (1531–1560): Kül Senatosu =====================
    makeB1Set({
      id: "b1-s02",
      order: 2,
      title: "Set 2: Kül Senatosu",
      theme: "Siyasi entrika, oylama ve gizli hizip",
      words: [
        ["politics", "siyaset", "Bloody iron politics.", "Kanlı demir siyaseti."],
        ["factionwar", "hizip savaşı", "A silent factionwar.", "Sessiz hizip savaşı."],
        ["aristocrat", "soylu", "Greedy cold aristocrats.", "Açgözlü soğuk soylular."],
        ["chancellor", "şansölye", "The grim chancellor.", "Kasvetli şansölye."],
        ["ballot", "oy pusulası", "A tainted blood ballot.", "Lekeli kan oyu."],
        ["vote", "oy vermek", "Vote for swift death.", "Hızlı ölüme oy ver."],
        ["bribery", "rüşvetçilik", "Endemic dark bribery.", "Yaygın karanlık rüşvetçilik."],
        ["extortion", "şantaj", "Silent cold extortion.", "Sessiz soğuk şantaj."],
        ["blackmail", "şantaj yapmak", "Blackmail every lord.", "Her lorda şantaj yap."],
        ["influence", "nüfuz / etki", "Deep shadow influence.", "Derin gölge nüfuzu."],
        ["agenda", "gizli ajanda", "A cruel hidden agenda.", "Acımasız gizli ajanda."],
        ["tyrant", "tiran / zalim", "Obey no iron tyrant.", "Hiçbir tirana uyma."],
        ["regime", "rejim / yönetim", "A rotting old regime.", "Çürüyen eski rejim."],
        ["puppet", "kukla", "Only a senate puppet.", "Sadece senato kuklası."],
        ["heirpower", "varis gücü", "Fear his heirpower.", "Varis gücünden kork."],
        ["monopoly", "tekel", "A monopoly on blood.", "Kan üzerinde tekel."],
        ["decadent", "çürümüş / yoz", "Decadent cold halls.", "Çürümüş soğuk salonlar."],
        ["greed", "açgözlülük", "Blinded by raw greed.", "Ham açgözlülükle kör."],
        ["thrive", "güçlenmek", "Wolves thrive in war.", "Kurtlar savaşta güçlenir."],
        ["subvert", "baltalamak", "Subvert the regime.", "Rejimi baltala."],
        ["dissent", "muhalefet", "Crush all loud dissent.", "Tüm muhalefeti ez."],
        ["whisperwar", "fısıltı savaşı", "A tense whisperwar.", "Gergin fısıltı savaşı."],
        ["patron", "hami / destekçi", "Kael's secret patron.", "Kael'in gizli destekçisi."],
        ["funding", "finansman", "Hidden blood funding.", "Gizli kan finansmanı."],
        ["ledgerbook", "hesap defteri", "Audit the ledgerbook.", "Hesap defterini incele."],
        ["senator", "senatör", "One scarred senator.", "Yara izli bir senatör."],
        ["veto", "veto etmek", "Veto the death order.", "Ölüm emrini veto et."],
        ["deadlockvote", "kilitlenen oy", "A cold deadlockvote.", "Soğuk kilitlenen oy."],
        ["treachery", "hainlik", "Silk hides treachery.", "İpek hainliği gizler."],
        ["exposecourt", "meclisi ifşa", "Exposecourt to all.", "Meclisi herkese ifşa et."]
      ],
      sentences: [
        ["Decadent aristocrats thrive on dark politics.", "Çürümüş soylular kanlı siyasetle güçlenir."],
        ["The chancellor controls every puppet senator.", "Şansölye her kukla senatörü yönetiyor."],
        ["Bribery and blackmail make the dark ballot.", "Rüşvet ve şantaj lekeli oylamayı şekillendiriyor."],
        ["This dark regime breaks loud dissent.", "Bu çürüyen rejim her muhalefeti eziyor."],
        ["One scarred senator tries to veto the vote.", "Yara izli bir senatör oyu veto etmeye çalışıyor."],
        ["Dark robes hide treachery and deep greed.", "İpek hainliği ve ham açgözlülüğü gizler."],
        ["Hidden funding ties Kael to a patron.", "Gizli finansman Kael'i bir destekçiye bağlıyor."],
        ["The tyrant uses extortion for blood monopoly.", "Tiran kan tekeli için şantaj kullanıyor."],
        ["A quiet whisperwar turns into factionwar.", "Sessiz fısıltı savaşı hizip savaşına dönüyor."],
        ["We will subvert and exposecourt tonight.", "Bu gece meclisi baltalayıp ifşa edeceğiz."]
      ],
      story: {
        title: "B1 Bölüm 2: Çürüyen Taht",
        image: "assets/b1-s02.jpg",
        en: "The decadent chambers smell of lies and treachery. In this dark politics, every puppet senator votes by bribery and blackmail. The chancellor smiles behind his hidden agenda — a monopoly on Rift blood! Only one scarred senator stands to veto the death ballot: \"This dark regime thrives on greed!\" Before the deadlockvote ends, a loud blast shakes the stone floor — shadows erupt inside the chamber!",
        tr: "Çürümüş salonlar ipek ve hainlik kokuyor. Bu kanlı siyasette her kukla senatör rüşvet ve şantajla oy veriyor. Şansölye gizli ajandasının arkasında gülümsüyor — Yarık kanı üzerinde tekel! Ölüm oyunu veto etmek için tek bir yara izli senatör kalkıyor: \"Bu çürüyen rejim açgözlülükle besleniyor!\" Kilitlenen oylama bitmeden büyük bir patlama taş zemini sarsıyor — meclis salonunun içinde gölgeler beliriyor!",
        cliffhanger: "Ölüm oylaması bitmeden meclis salonunun tabanı patlıyor ve gölgeler içeri dalıyor!",
        questions: [
          { q: "Şansölye neyin üzerinde tekel kurmaya çalışıyor?", options: ["Tuz", "Yarık kanı", "Taş"], answer: 1 },
          { q: "Oylama bitmeden salonda ne oluyor?", options: ["Büyük bir patlama oluyor ve gölgeler içeri dalıyor", "Yağmur yağıyor", "Herkes uyuyor"], answer: 0 }
        ]
      }
    }),

    // ===================== B1 SET 3 (1561–1590): Kırık İttifak =====================
    makeB1Set({
      id: "b1-s03",
      order: 3,
      title: "Set 3: Kırık İttifak",
      theme: "Baskınla kurtuluş, yeni müttefik ve şüphe",
      words: [
        ["rescue", "kurtarma operasyonu", "A bloody bold rescue.", "Kanlı cesur kurtarma."],
        ["raidforce", "baskın birliği", "A silent raidforce hits.", "Sessiz baskın birliği vurur."],
        ["detonate", "patlatmak", "Detonate the west wall!", "Batı duvarını patlat!"],
        ["smokeveil", "duman perdesi", "Slip inside smokeveil.", "Duman perdesine gir."],
        ["shatterlock", "kilit kırma", "Shatterlock with fire.", "Kilidi ateşle kır."],
        ["liberate", "özgürleştirmek", "Liberate the captive.", "Tutsağı özgürleştir."],
        ["warden", "gardiyan", "Knock down the warden.", "Gardiyanı yere ser."],
        ["reinforcement", "takviye birlik", "Block reinforcement!", "Takviyeyi engelle!"],
        ["evac", "tahliye", "Fast rooftop evac.", "Hızlı çatı tahliyesi."],
        ["rooftop", "çatı", "Run the dark rooftop!", "Karanlık çatıdan koş!"],
        ["alleyway", "ara sokak", "Drop to the alleyway.", "Ara sokağa in."],
        ["safehouse", "güvenli ev", "Reach the safehouse.", "Güvenli eve ulaş."],
        ["underground", "yeraltı", "An underground group.", "Yeraltı grubu."],
        ["resistance", "direniş", "The iron resistance.", "Demir direniş."],
        ["insurgent", "isyancı", "Armed grim insurgents.", "Silahlı kasvetli isyancılar."],
        ["doctrine", "doktrin / ilke", "A ruthless war doctrine.", "Acımasız savaş ilkesi."],
        ["recruit", "yeni üye", "Recruit scarred fighters.", "Yara izli savaşçı al."],
        ["skeptic", "şüpheci", "Mira stays a skeptic.", "Mira şüpheci kalır."],
        ["reluctant", "isteksiz", "A reluctant dark pact.", "İsteksiz karanlık anlaşma."],
        ["mutual", "karşılıklı", "Mutual cold hatred.", "Karşılıklı soğuk nefret."],
        ["commonfoe", "ortak düşman", "Share a commonfoe.", "Ortak düşmanı paylaş."],
        ["leverageall", "tam koz", "Both hold leverageall.", "İkisi de koz tutar."],
        ["distrustful", "güvensiz", "Distrustful grim looks.", "Güvensiz sert bakışlar."],
        ["unease", "tedirginlik", "Cold silent unease.", "Soğuk sessiz tedirginlik."],
        ["debrief", "brifing / rapor", "Quick night debrief.", "Hızlı gece raporu."],
        ["briefing", "bilgilendirme", "Grim battle briefing.", "Kasvetli savaş brifingi."],
        ["intel", "istihbarat", "Fresh deadly intel.", "Taze ölümcül istihbarat."],
        ["network", "ağ / şebeke", "A deep spy network.", "Derin casus ağı."],
        ["hideaway", "gizli sığınak", "Locked deep hideaway.", "Kilitli derin sığınak."],
        ["reunited", "yeniden birleşmiş", "Barely reunited alive.", "Zar zor sağ birleştik."]
      ],
      sentences: [
        ["A silent raidforce strikes for a rescue.", "Sessiz baskın birliği cesur kurtarma için vuruyor."],
        ["Detonate the wall under thick smokeveil!", "Kalın duman perdesi altında duvarı patlat!"],
        ["Drop the warden and liberate all prisoners.", "Gardiyanı indir ve tüm tutsakları kurtar."],
        ["Run across the rooftop to the alleyway.", "Çatıdan ara sokağa doğru koş."],
        ["We reach the underground resistance safehouse.", "Yeraltı direnişinin güvenli evine ulaşıyoruz."],
        ["Insurgents share fresh deadly intel in briefing.", "İsyancılar brifingde taze istihbarat paylaşıyor."],
        ["A reluctant pact holds us by commonfoe.", "İsteksiz bir ittifak bizi ortak düşmanla bağlıyor."],
        ["Mira stays skeptic with distrustful eyes.", "Mira güvensiz gözlerle şüpheci kalıyor."],
        ["A deep spy network tracks Kael's step.", "Derin casus ağı Kael'in hareketini izliyor."],
        ["Reunited alive inside the deep hideaway.", "Derin sığınakta sağ olarak birleştik."]
      ],
      story: {
        title: "B1 Bölüm 3: Direnişin Eli",
        image: "assets/b1-s03.jpg",
        en: "An underground raidforce breaks through the smokeveil! Detonate! The west wall shatters as insurgents liberate our chains. I drop the warden and run across the rooftop down to the alleyway! Inside the resistance safehouse, the scarred senator waits. A reluctant pact holds us by a commonfoe — the Iron Senate and Kael! Mira stays skeptic, staring coldly: \"Why save us?\" The senator shows fresh intel on the table: \"Because they give gold for the Rift from day one!\"",
        tr: "Yeraltı baskın birliği duman perdesinden fırlıyor! Patlama! İsyancılar zincirlerimizi kırarken batı duvarı parçalanıyor. Gardiyanı devirip çatıdan ara sokağa koşuyorum! Direnişin güvenli evinde yara izli senatör bekliyor. İsteksiz bir anlaşma bizi ortak düşmanla bağlıyor — Demir Senato ve Kael! Mira şüpheci kalıp soğukça bakıyor: \"Bizi neden kurtardınız?\" Senatör masaya taze istihbarat sürüyor: \"Çünkü Yarığı ilk günden beri onlar finanse etti!\"",
        cliffhanger: "Senatörün istihbaratı: Kızıl Yarığı ilk günden beri Demir Senato finanse etmiş!",
        questions: [
          { q: "Ren ve Mira'yı mahkemeden kim kurtarıyor?", options: ["Yeraltı direnişi ve yara izli senatör", "Kael", "Vael"], answer: 0 },
          { q: "Senatörün masaya koyduğu istihbarat neyi söylüyor?", options: ["Yarığı ilk günden beri Demir Senato'nun finanse ettiğini", "Savaşın bittiğini", "Toma'nın yaşadığını"], answer: 0 }
        ]
      }
    }),

    // ===================== B1 SET 4 (1591–1620): İhanet Kayıtları =====================
    makeB1Set({
      id: "b1-s04",
      order: 4,
      title: "Set 4: İhanet Kayıtları",
      theme: "Finansman kanıtı, karanlık ticaret ve şantaj",
      words: [
        ["treasury", "hazine", "Raid the iron treasury.", "Demir hazineye baskın."],
        ["transfer", "aktarım / transfer", "Secret gold transfer.", "Gizli altın aktarımı."],
        ["account", "hesap", "Hidden blood account.", "Gizli kan hesabı."],
        ["signature", "imza", "The chancellor's signature.", "Şansölyenin imzası."],
        ["forged", "sahte / taklit", "Not a forged seal.", "Sahte mühür değil."],
        ["authentic", "gerçek / asıl", "Cold authentic proof.", "Soğuk gerçek kanıt."],
        ["document", "belge", "Lock every document.", "Her belgeyi kilitle."],
        ["archivefile", "arşiv dosyası", "Steal the archivefile.", "Arşiv dosyasını çal."],
        ["transaction", "işlem / alışveriş", "Dark blood transaction.", "Karanlık kan alışverişi."],
        ["profit", "kar / kazanç", "Profit from war dead.", "Savaş ölülerinden kar."],
        ["merchant", "tüccar", "A corrupt war merchant.", "Yoz savaş tüccarı."],
        ["warehouse", "depo", "Burn the dark warehouse.", "Karanlık depoyu yak."],
        ["shipment", "sevkiyat", "Track the night shipment.", "Gece sevkiyatını izle."],
        ["contract", "sözleşme", "A cursed war contract.", "Lanetli savaş sözleşmesi."],
        ["clause", "madde (sözleşme)", "One fatal dark clause.", "Ölümcül karanlık madde."],
        ["endorse", "onaylamak", "Senators endorse death.", "Senatörler ölümü onaylar."],
        ["complicit", "suç ortağı", "Every lord is complicit.", "Her lord suç ortağı."],
        ["syndicate", "şebeke / sendika", "A ruthless syndicate.", "Acımasız şebeke."],
        ["embezzle", "zimmete geçirmek", "Embezzle war gold.", "Savaş altınını çal."],
        ["audit", "denetim", "A bloody shadow audit.", "Kanlı gölge denetimi."],
        ["exposefile", "dosya ifşası", "Leak the exposefile.", "İfşa dosyasını sızdır."],
        ["undeniable", "inkar edilemez", "Undeniable cold proof.", "İnkar edilemez kanıt."],
        ["incriminate", "suçlamak", "Documents incriminate all.", "Belgeler herkesi suçlar."],
        ["blueprint", "plan / taslak", "The rift blueprint!", "Yarık taslağı!"],
        ["schematic", "şema", "A grim iron schematic.", "Kasvetli demir şema."],
        ["fundingtrail", "para izi", "Follow the fundingtrail.", "Para izini takip et."],
        ["bankroll", "finanse etmek", "Bankroll the blood war.", "Kan savaşını finanse et."],
        ["bloodmoney", "kan parası", "Stacked dark bloodmoney.", "Yığılmış kan parası."],
        ["atrocity", "vahşet", "Paid for raw atrocity.", "Vahşete para ödendi."],
        ["irrefutable", "çürütülemez", "Irrefutable red truth.", "Çürütülemez kızıl gerçek."]
      ],
      sentences: [
        ["The archivefile exposes the secret transfer.", "Arşiv dosyası gizli aktarımı açığa çıkarıyor."],
        ["Authentic signatures incriminate the syndicate.", "Gerçek imzalar şebekeyi suçluyor."],
        ["Merchants profit from dark bloodmoney.", "Tüccarlar karanlık kan parasından kar ediyor."],
        ["Every man in treasury is complicit.", "Hazinedeki her lord suç ortağı."],
        ["We follow the fundingtrail to the warehouse.", "Para izini depoya kadar takip ediyoruz."],
        ["A cursed contract holds one fatal clause.", "Lanetli sözleşme ölümcül bir madde içeriyor."],
        ["This schematic is the first rift blueprint.", "Bu şema asıl yarık taslağıdır."],
        ["Irrefutable documents show cold atrocity.", "Çürütülemez belgeler vahşeti kanıtlıyor."],
        ["Senators endorse death to bankroll power.", "Senatörler gücü finanse etmek için ölümü onaylıyor."],
        ["Undeniable proof sparks our exposefile.", "İnkar edilemez kanıt ifşa dosyamızı ateşliyor."]
      ],
      story: {
        title: "B1 Bölüm 4: Kan Parası",
        image: "assets/b1-s04.jpg",
        en: "We enter the senate treasury warehouse at night and steal the archivefile! Inside lies irrefutable proof: authentic signatures, bloodmoney transactions, and the first rift blueprint! Every corrupt man is complicit — they used Kael to bankroll a fake war for power and profit! My hands shake over one fatal contract clause: \"Trigger a new Rift inside the capital if survivors resist!\" The syndicate plans to burn the dead city tonight!",
        tr: "Geceleyin senatonun hazine deposuna baskın yapıp arşiv dosyasını çalıyoruz! İçinde çürütülemez kanıtlar yatıyor: gerçek imzalar, kan parası işlemleri ve orijinal yarık taslağı! Her yoz lord suç ortağı — gücü ve karı finanse etmek için Kael'e yapay bir savaş kurdurmuşlar! Ellerim sözleşmenin ölümcül maddesinde titriyor: \"Sağ kalanlar direnirse başkentte Üçüncü Yarığı tetikleyin!\" Şebeke bu gece tüm şehri yakmayı planlıyor!",
        cliffhanger: "Senatonun acil planı ortaya çıktı: direniş başlarsa başkentin göbeğinde Üçüncü Yarığı açacaklar!",
        questions: [
          { q: "Hazine deposunda bulunan taslak nedir?", options: ["Bir gemi planı", "Orijinal yarık taslağı ve kan parası belgeleri", "Bir köprü"], answer: 1 },
          { q: "Sözleşmedeki ölümcül madde ne emrediyor?", options: ["Direniş olursa başkentte Üçüncü Yarığı tetiklemeyi", "Barış yapmayı", "Altın dağıtmayı"], answer: 0 }
        ]
      }
    }),

    // ===================== B1 SET 5 (1621–1650): İç Savaş Başlar =====================
    makeB1Set({
      id: "b1-s05",
      order: 5,
      title: "Set 5: İç Savaş Başlar",
      theme: "İsyan çağrısı, iki cepheli savaş ve kararlılık",
      words: [
        ["civilwar", "iç savaş", "A brutal civilwar erupts.", "Acımasız iç savaş patlıyor."],
        ["uprising", "ayaklanma", "Spark the city uprising!", "Şehir ayaklanmasını ateşle!"],
        ["manifesto", "bildiri", "Broadcast the grim manifesto.", "Kasvetli bildiriyi yay."],
        ["rallycry", "toplanma çağrısı", "Hear our iron rallycry.", "Demir toplanma çağrımızı duy."],
        ["overthrow", "devirmek", "Overthrow the rotten rule.", "Çürük yönetimi devir."],
        ["defiance", "meydan okuma", "Pure cold defiance.", "Saf soğuk meydan okuma."],
        ["sovereign", "bağımsız / egemen", "Stand sovereign and free.", "Bağımsız ve özgür dur."],
        ["frontline", "ön cephe", "March to the frontline!", "Ön cepheye yürü!"],
        ["bannercall", "sancak çağrısı", "Answer the bannercall.", "Sancak çağrısına yanıt ver."],
        ["insurrection", "başkaldırı", "Light the insurrection.", "Başkaldırıyı ateşle."],
        ["mutiny", "isyan (asker)", "Soldiers launch a mutiny.", "Askerler isyan başlatıyor."],
        ["deserter", "kaçak asker", "Deserters join our ranks.", "Kaçaklar safımıza katılıyor."],
        ["enlist", "katılmak (ordu)", "Survivors enlist fast.", "Sağ kalanlar hızla katılıyor."],
        ["fortify", "tahkim etmek", "Fortify the west dock.", "Batı iskelesini tahkim et."],
        ["checkpoint", "kontrol noktası", "Seize every checkpoint.", "Her kontrol noktasını al."],
        ["outpost", "karakol", "Burn the outer outpost.", "Dış karakolu yak."],
        ["crossroadswar", "iki cephe", "A grim crossroadswar.", "Kasvetli iki cephe."],
        ["declare", "ilan etmek", "Declare open rebellion.", "Açık isyan ilan et."],
        ["rebellion", "isyan", "Feed the dark rebellion.", "Karanlık isyanı besle."],
        ["factionless", "tarafsız / özgür", "No longer factionless.", "Artık tarafsız değil."],
        ["independent", "bağımsız", "Strike independent now.", "Şimdi bağımsız vur."],
        ["claimback", "geri almak", "Claimback our dead land.", "Ölü toprağımızı geri al."],
        ["unleash", "serbest bırakmak", "Unleash cursed flame!", "Lanetli alevi sal!"],
        ["ignition", "tutuşma / kıvılcım", "The dark ignition.", "Karanlık tutuşma."],
        ["escalation", "tırmanış", "Bloody war escalation.", "Kanlı savaş tırmanışı."],
        ["standalone", "tek başına durma", "Never standalone again.", "Bir daha tek başına değil."],
        ["twofronts", "iki cephe", "Fight on twofronts.", "İki cephede savaş."],
        ["reckoningwar", "hesaplaşma savaşı", "Begin the reckoningwar.", "Hesaplaşma savaşını başlat."],
        ["noquarter", "merhamet yok", "Give noquarter tonight.", "Bu gece merhamet yok."],
        ["sparkrevolt", "isyan kıvılcımı", "Throw the sparkrevolt!", "İsyan kıvılcımını at!"]
      ],
      sentences: [
        ["We declare open rebellion and start civilwar.", "Açık isyan ilan edip iç savaşı başlatıyoruz."],
        ["Men start a mutiny to overthrow tyrants.", "Askerler tiranları devirmek için isyan başlatıyor."],
        ["Our manifesto sparks a city uprising.", "Bildirimiz şehir ayaklanmasını ateşliyor."],
        ["Defiance turns deserters into frontline men.", "Meydan okuma kaçakları cephe savaşçısına çeviriyor."],
        ["We take every checkpoint and fortify docks.", "Her kontrol noktasını alıp iskeleleri tahkim ediyoruz."],
        ["Stand sovereign — never pawn to Senate.", "Bağımsız dur — asla Senato piyonu olma."],
        ["Our grim insurrection fights on twofronts.", "Kasvetli başkaldırımız iki cephede savaşıyor."],
        ["Throw the sparkrevolt and hear our rallycry!", "İsyan kıvılcımını at ve çağrımızı duy!"],
        ["Unleash cursed flame to claimback our land.", "Toprağımızı geri almak için lanetli alevi sal."],
        ["Give noquarter in this dark reckoningwar.", "Bu kanlı hesaplaşma savaşında merhamet yok."]
      ],
      story: {
        title: "B1 Bölüm 5: İki Cephe",
        image: "assets/b1-s05.jpg",
        en: "We show the syndicate documents across the city! Mutiny spreads through Blackwall remnants as men throw down Senate banners! Standing high above the ruins, I lift my curseblade in cold defiance: \"No more pawns! We fight Kael and the Senate — on twofronts!\" The iron rallycry roars into the dark sky! Civilwar begins tonight — and far across the red horizon, Vael's dark eye opens!",
        tr: "Şebeke belgelerini tüm şehre sızdırıyoruz! Askerler Senato sancaklarını yere atarken isyan Blackwall kalıntılarına yayılıyor! Harabelerin tepesinde lanetli kılıcımı soğuk meydan okumayla kaldırıyorum: \"Artık piyon yok! Hem Kael'le hem Senato'yla iki cephede savaşıyoruz!\" Demir toplanma çağrısı karanlık göğe yankılanıyor! İç savaş bu gece başlıyor — ve kızıl ufkun ötesinde Vael'in karanlık gözü açılıyor!",
        cliffhanger: "Ren artık kimsenin piyonu değil — hem Senato'ya hem Kael'e karşı iki cepheli iç savaş başladı!",
        questions: [
          { q: "Belgeler sızdırılınca şehirde ne oluyor?", options: ["Sessizlik çöküyor", "Askerler isyan başlatıp Senato sancaklarını atıyor", "Herkes uyuyor"], answer: 1 },
          { q: "Ren kimlere karşı savaş ilan ediyor?", options: ["Sadece iblislere", "Hem Kael'e hem Demir Senato'ya (iki cephe)", "Köylülere"], answer: 1 }
        ]
      }
    })
  ];

  const soonSets = Array.from({ length: 32 }, (_, i) => {
    const order = i + 6;
    return {
      id: `b1-s${String(order).padStart(2, "0")}`,
      levelId: "B1",
      status: "soon",
      order,
      title: order === 19 ? `Set ${order}: Akademideki Hain` : order === 37 ? `Set ${order}: B1 Finali — Kırılan Güven` : `Set ${order}: B1 Bölüm ${order}`,
      theme: "İç savaş, ihanet, komutan kayıpları ve siyasi entrika"
    };
  });

  window.LINGUA_B1 = {
    levelId: "B1",
    status: "ready",
    targetWords: 1100,
    targetSets: 37,
    _helpers: { makeB1Set },
    sets: [...playableSets, ...soonSets]
  };
})();
