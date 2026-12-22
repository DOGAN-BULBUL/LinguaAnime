// LinguaAnime — B2: Kül Taç & Krallıkların İttifakı (2.611 – 3.810 kelime)
// Set 1–10 (300 yeni kelime) TAM OYNANABİLİR | Set 11–40 Tema Planı (Yakında)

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

  function makeB2Set(cfg) {
    const words = makeWords(cfg.words);
    const sentences = cfg.sentences.map(([en, tr]) => ({ en, tr }));
    return {
      id: cfg.id,
      levelId: "B2",
      status: "ready",
      order: cfg.order,
      title: cfg.title,
      range: `Kelime ${2610 + (cfg.order - 1) * 30 + 1} – ${2610 + cfg.order * 30}`,
      theme: cfg.theme,
      xpReward: 260 + (cfg.order * 10),
      words,
      sentences,
      quiz: makeQuiz(words, sentences),
      story: cfg.story
    };
  }

  const playableSets = [
    // ===================== B2 SET 1 (2611–2640): Güney Cephesi =====================
    makeB2Set({
      id: "b2-s01",
      order: 1,
      title: "Set 1: Güney Cephesi",
      theme: "Yanmış sınır, çöl kumu ve yeni güç dengesi",
      words: [
        ["frontiers", "sınır bölgeleri", "Cross the grim frontiers.", "Kasvetli sınırları geç."],
        ["badlands", "çorak arazi", "Scorched red badlands.", "Kavruk kızıl çorak arazi."],
        ["dune", "kumul / kum tepesi", "Wind shapes each dune.", "Rüzgar kumulu şekillendirir."],
        ["arid", "kurak", "An arid dead valley.", "Kurak ölü vadi."],
        ["mirage", "serap", "A cruel heat mirage.", "Acımasız sıcak serap."],
        ["caravan", "kervan", "A burned steel caravan.", "Yanmış çelik kervan."],
        ["mercenary", "paralı asker", "A cold hired mercenary.", "Soğuk paralı asker."],
        ["bounty", "ödül / kelle parası", "High red bounty.", "Yüksek kelle parası."],
        ["warhorse", "savaş atı", "Armor on a warhorse.", "Savaş atında zırh."],
        ["saddle", "eyer", "Grip the iron saddle.", "Demir eyeri kavra."],
        ["stirrup", "üzengi", "Stand in the stirrup.", "Üzengide yüksel."],
        ["outskirts", "kenar mahalle", "Reach city outskirts.", "Şehir kenarına ulaş."],
        ["garrisoned", "garnizonlu", "Garrisoned dry gate.", "Garnizonlu kuru kapı."],
        ["toll", "geçiş ücreti / bedel", "Pay a heavy toll.", "Ağır bedel öde."],
        ["checkpointed", "denetimli", "Every pass checkpointed.", "Her geçit denetimli."],
        ["desertion", "firar", "Execute for desertion.", "Firardan idam et."],
        ["conscript", "zorunlu asker", "Pale young conscript.", "Solgun genç asker."],
        ["warpath", "savaş yolu", "Walk the red warpath.", "Kırmızı savaş yolunda yürü."],
        ["heatwave", "sıcak dalgası", "A brutal heatwave.", "Acımasız sıcak dalgası."],
        ["parched", "kavrulmuş / susuz", "Parched dry throats.", "Kavrulmuş kuru boğazlar."],
        ["canteen", "matara", "Empty tin canteen.", "Boş teneke matara."],
        ["dustveil", "toz perdesi", "Blind inside dustveil.", "Toz perdesinde kör."],
        ["scorchwind", "yakıcı rüzgar", "Hot scorchwind hits.", "Sıcak yakıcı rüzgar vurur."],
        ["encampment", "ordu kampı", "A vast encampment.", "Geniş ordu kampı."],
        ["pavilion", "komuta çadırı", "Crimson war pavilion.", "Kızıl savaş çadırı."],
        ["bannersall", "tüm sancaklar", "Count bannersall.", "Tüm sancakları say."],
        ["neutrality", "tarafsızlık", "Cold false neutrality.", "Soğuk sahte tarafsızlık."],
        ["territorial", "bölgesel", "Territorial dark greed.", "Bölgesel karanlık hırs."],
        ["domain", "hüküm alanı", "Enter the lord domain.", "Lordun alanına gir."],
        ["southfront", "güney cephesi", "Reach the southfront.", "Güney cephesine ulaş."]
      ],
      sentences: [
        ["We cross the arid badlands toward southfront.", "Kurak çorak araziden güney cephesine geçiyoruz."],
        ["A cold mercenary hunts the high bounty.", "Soğuk paralı asker yüksek ödülü kovalıyor."],
        ["Parched dust empties every dry canteen.", "Kavruk toz her kuru matarayı boşaltıyor."],
        ["Heatwave mirage twists above the red dune.", "Sıcak dalgası serabı kırmızı kumulun üstünde bükülüyor."],
        ["Iron warhorses reach the garrisoned outskirts.", "Demir savaş atları garnizonlu kenara ulaşıyor."],
        ["Territorial greed ends false neutrality.", "Bölgesel hırs sahte tarafsızlığı bitiriyor."],
        ["A wide encampment guards the crimson pavilion.", "Geniş kamp kızıl çadırı koruyor."],
        ["Hot scorchwind blows a thick dustveil.", "Sıcak rüzgar kalın toz perdesi estiriyor."],
        ["Pale conscripts fear death for desertion.", "Solgun askerler firar cezasından korkuyor."],
        ["We enter the cold dark domain tonight.", "Bu gece soğuk karanlık alana giriyoruz."]
      ],
      story: {
        title: "B2 Bölüm 1: Kavruk Sınır",
        image: "assets/b2-s01.jpg",
        en: "Across the arid badlands, scorchwind cuts our faces as we march to the southfront. Our canteens are empty and our mouths parched under a heavy heatwave. Beyond a dustveil stands a wide encampment of southern warlords — crimson pavilions and bannersall high over territorial greed. A cold mercenary blocks the outskirts gate, smiling at the bounty poster in his hand: \"Step into this domain, scarred boy — the warlord calls for your head!\"",
        tr: "Kurak çorak arazide güney cephesine yürürken yakıcı rüzgar yüzlerimizi kesiyor. Ağır sıcak dalgasında mataralarımız boş ve ağızlarımız kavrulmuş. Toz perdesinin ötesinde güneyli savaş lordlarının dev kampı yükseliyor — bölgesel hırsla dalgalanan kızıl çadırlar ve sancaklar. Soğuk paralı bir asker kenar kapıyı kesip elindeki ödül afişine gülüyor: \"Bu alana adım at yara izli çocuk — savaş lordu kelleni istiyor!\"",
        cliffhanger: "Güney sınırında kellelerine ödül konmuş halde paralı askerlerle burun buruna geldiler!",
        questions: [
          { q: "Paralı asker kapıda neye sırıtıyor?", options: ["Elindeki ödül/kelle afişine", "Sıcak yemeğe", "Yağmura"], answer: 0 },
          { q: "Güneydeki kampın üstünde ne dalgalanıyor?", options: ["Kızıl çadırlar ve sancaklar", "Beyaz bayrak", "Hiçbir şey"], answer: 0 }
        ]
      }
    }),

    // ===================== B2 SET 2 (2641–2670): Kül Sancağı =====================
    makeB2Set({
      id: "b2-s02",
      order: 2,
      title: "Set 2: Kül Sancağı",
      theme: "Güney lordu, güç gösterisi ve zorunlu müzakere",
      words: [
        ["audience", "huzura kabul", "Demand an audience.", "Huzura kabul iste."],
        ["escort", "refakat / muhafız", "An armed iron escort.", "Silahlı demir refakat."],
        ["disarmall", "hepsini silahsızlandır", "Guards disarmall.", "Muhafızlar silahsızlandırır."],
        ["subjugate", "boyun eğdirmek", "Subjugate rival lords.", "Rakip lordlara boyun eğdir."],
        ["hegemony", "egemenlik", "Claim southern hegemony.", "Güney egemenliğini al."],
        ["tyranny", "zorbalık", "Rule by cold tyranny.", "Soğuk zorbalıkla yönet."],
        ["autocrat", "tek adam / diktatör", "A ruthless autocrat.", "Acımasız tek adam."],
        ["dynasty", "hanedan", "Build a blood dynasty.", "Kan hanedanı kur."],
        ["lineagepower", "soy gücü", "Fear ancient lineagepower.", "Kadim soy gücünden kork."],
        ["imposing", "heybetli", "An imposing steel throne.", "Heybetli çelik taht."],
        ["intimidating", "korkutucu", "Intimidating dark hall.", "Korkutucu karanlık salon."],
        ["retainers", "sadık adamlar", "Cold veteran retainers.", "Soğuk gazi adamlar."],
        ["enforcer", "infazcı / adam", "A scarred enforcer.", "Yara izli infazcı."],
        ["brute", "kaba kuvvet", "A giant armored brute.", "Dev zırhlı kaba güç."],
        ["boast", "övünmek", "Warlords love to boast.", "Lordlar övünmeyi sever."],
        ["mockery", "alay", "A hollow cold mockery.", "Boş soğuk alay."],
        ["insult", "hakaret", "One fatal royal insult.", "Ölümcül hakaret."],
        ["provoke", "kışkırtmak", "Try to provoke a duel.", "Düello kışkırtmaya çalış."],
        ["restraintall", "tam sükunet", "Hold cold restraintall.", "Tam sükunet tut."],
        ["diplomacy", "diplomasi", "Blood-stained diplomacy.", "Kan lekeli diplomasi."],
        ["negotiator", "müzakereci", "A sharp cold negotiator.", "Keskin soğuk müzakereci."],
        ["bargainchip", "pazarlık kozu", "No weak bargainchip.", "Zayıf koz yok."],
        ["concession", "taviz", "Extract one concession.", "Tek bir taviz kopar."],
        ["leverageall2", "büyük koz", "Show leverageall2!", "Büyük kozu göster!"],
        ["stunroom", "salonu dondurma", "Truth will stunroom.", "Gerçek salonu dondurur."],
        ["silencehalls", "salonu susturma", "Silencehalls in ice.", "Salonu buz gibi sustur."],
        ["unmovedlord", "sarsılmaz lord", "An unmovedlord glares.", "Sarsılmaz lord bakar."],
        ["counterterm", "karşı şart", "State the counterterm.", "Karşı şartı söyle."],
        ["testmettle", "cesaret testi", "Time to testmettle.", "Cesaret testi zamanı."],
        ["ashbanner", "kül sancağı", "Raise the ashbanner.", "Kül sancağını kaldır."]
      ],
      sentences: [
        ["Armed escort leads us into imposing pavilion.", "Silahlı refakat bizi heybetli çadıra götürüyor."],
        ["The autocrat holds southern domain by tyranny.", "Diktatör güneyi soğuk zorbalıkla tutuyor."],
        ["Retainers and enforcers try to provoke a fight.", "Adamlar ve infazcılar kavga kışkırtıyor."],
        ["Cold restraintall stops us from falling to mockery.", "Soğuk sükunet alaya kapılmamızı önlüyor."],
        ["Diplomacy here calls for a cold bargainchip.", "Burada diplomasi soğuk pazarlık kozu ister."],
        ["Extract one concession from the unmovedlord.", "Sarsılmaz lorddan tek bir taviz kopar."],
        ["This proof will stunroom and silencehalls.", "Bu kanıt salonu dondurup susturacak."],
        ["He chases full hegemony over every dynasty.", "Her hanedan üzerinde tam egemenlik kovalıyor."],
        ["Lift the ashbanner to give our counterterm.", "Karşı şartımızı vermek için kül sancağını kaldır."],
        ["Every negotiator faces a deadly testmettle.", "Her müzakereci ölümcül cesaret testiyle yüzleşir."]
      ],
      story: {
        title: "B2 Bölüm 2: Kül Tahtı",
        image: "assets/b2-s02.jpg",
        en: "An armed escort drags us inside the imposing pavilion. On an iron throne sits Marek — a cold autocrat of tyranny! His enforcer brute mocks our scars, trying to provoke a duel. Holding cold restraintall, I throw Kael's blood-sealed Rift blueprint on his marble table! That bargainchip stuns the hall into silence! Marek stops boasting, staring coldly at the obsidian emblem: \"Where did you find the Architect's seal?\"",
        tr: "Silahlı refakat bizi heybetli çadıra sürüklüyor. Demir tahtta zorbalık diktatörü Marek oturuyor! İnfazcı kaba adamı yara izlerimizle alay edip düello kışkırtmaya çalışıyor. Soğuk sükunetle Kael'in kan mühürlü Yarık taslağını mermer masasına atıyorum! O pazarlık kozu salonu sessizliğe donduruyor! Marek övünmeyi bırakıp obsidyen ambleme soğukça bakıyor: \"Mimar'ın mührünü nereden buldunuz?\"",
        cliffhanger: "Lord Marek'in tepkisi her şeyi değiştiriyor: Mimar'ın sembolünü tanıyor ve nereden bulduklarını soruyor!",
        questions: [
          { q: "Ren masaya hangi pazarlık kozunu fırlatıyor?", options: ["Altın sikke", "Kael'in kan mühürlü Yarık taslağını", "Bir kılıç"], answer: 1 },
          { q: "Lord Marek sembolü görünce ne yapıyor?", options: ["Gülüyor", "Sessizleşip nereden bulduklarını soruyor", "Uyuyor"], answer: 1 }
        ]
      }
    }),

    // ===================== B2 SET 3 (2671–2700): Kızıl Elçilik =====================
    makeB2Set({
      id: "b2-s03",
      order: 3,
      title: "Set 3: Kızıl Elçilik",
      theme: "Zirve diplomasisi, rakip krallıklar ve kırılgan birlik",
      words: [
        ["delegation", "heyet / delegasyon", "Three rival delegations.", "Üç rakip heyet."],
        ["embassy", "elçilik", "The dark stone embassy.", "Karanlık taş elçilik."],
        ["diplomat", "diplomat", "A wary cold diplomat.", "Tedbirli soğuk diplomat."],
        ["envoyall", "tüm elçiler", "Gather envoyall now.", "Tüm elçileri topla."],
        ["treaty", "antlaşma", "Forge a fragile treaty.", "Kırılgan antlaşma yap."],
        ["accord", "uzlaşma / anlaşma", "Sign the blood accord.", "Kan anlaşmasını imzala."],
        ["ratify", "onaylamak", "Lords refuse to ratify.", "Lordlar onaylamayı reddeder."],
        ["clauseall", "tüm maddeler", "Dispute clauseall.", "Tüm maddelere itiraz et."],
        ["stalemate", "çıkmaz", "A cold tense stalemate.", "Soğuk gergin çıkmaz."],
        ["mediation", "arabuluculuk", "Attempt grim mediation.", "Kasvetli arabuluculuk dene."],
        ["confer", "istişare etmek", "Confer behind drapes.", "Perde ardında istişare."],
        ["factionall", "tüm hizipler", "Unite factionall.", "Tüm hizipleri birleştir."],
        ["hostility", "düşmanlık", "Open fiery hostility.", "Açık ateşli düşmanlık."],
        ["distrustall", "tam güvensizlik", "Cold room distrustall.", "Soğuk oda güvensizliği."],
        ["skeptical", "kuşkucu", "Skeptical lord stares.", "Kuşkucu lord bakar."],
        ["concur", "hemfikir olmak", "Few lords concur.", "Az lord hemfikir olur."],
        ["dissenting", "muhalif", "One dissenting voice.", "Tek muhalif ses."],
        ["coalitionall", "büyük koalisyon", "Build coalitionall.", "Büyük koalisyon kur."],
        ["pledgeall", "ortak yemin", "Swear pledgeall.", "Ortak yemin et."],
        ["unanimous", "oybirliğiyle", "A rare unanimous vote.", "Nadir oybirliği oyu."],
        ["mandate", "yetki belgesi", "Hold the war mandate.", "Savaş yetkisini tut."],
        ["dispatchall", "herkese emir", "Send dispatchall.", "Herkese emir gönder."],
        ["conclave", "yüksek meclis", "A deadly high conclave.", "Ölümcül yüksek meclis."],
        ["protocol", "protokol", "Break iron protocol.", "Demir protokolü kır."],
        ["precedent", "emsal", "Set a bloody precedent.", "Kanlı emsal oluştur."],
        ["sanction", "yaptırım", "Threaten war sanction.", "Savaş yaptırımı tehdidi."],
        ["embargo", "ambargo", "Lift the steel embargo.", "Çelik ambargosunu kaldır."],
        ["concessional", "tavizli", "A fragile concessional.", "Kırılgan tavizli."],
        ["fragilepact", "kırılgan pakt", "Seal fragilepact.", "Kırılgan paktı mühürle."],
        ["envoydanger", "elçi tehlikesi", "Sense envoydanger.", "Elçi tehlikesi sez."]
      ],
      sentences: [
        ["Hostile delegations enter the dark stone embassy.", "Düşman heyetler karanlık taş elçiliğe giriyor."],
        ["Open hostility turns conclave into cold stalemate.", "Açık düşmanlık meclisi soğuk çıkmaza çeviriyor."],
        ["Skeptical men refuse to concur and ratify treaty.", "Kuşkucu adamlar antlaşmayı onaylamayı reddediyor."],
        ["One dissenting voice brings a steel embargo.", "Tek muhalif ses çelik ambargosu getiriyor."],
        ["We confer in shadow to build coalitionall.", "Büyük koalisyon için gölgede istişare ediyoruz."],
        ["Break protocol to stop a dark precedent.", "Karanlık emsali durdurmak için protokolü kır."],
        ["War mandate holds every factionall tonight.", "Savaş yetkisi bu gece tüm hizipleri tutuyor."],
        ["Mediation ends the cold room distrustall.", "Arabuluculuk soğuk oda güvensizliğini bitiriyor."],
        ["Unanimous accord seals one fragilepact.", "Oybirliğiyle anlaşma kırılgan paktı mühürlüyor."],
        ["Suddenly Mira senses sharp envoydanger!", "Aniden Mira keskin elçi tehlikesi seziyor!"]
      ],
      story: {
        title: "B2 Bölüm 3: Zirve",
        image: "assets/b2-s03.jpg",
        en: "Three delegations meet inside the embassy conclave. Hostility freezes the room into stalemate — men skeptical, refusing to ratify a treaty. As mediation stalls, I put the Rift Architect's emblem before envoyall: \"Alone, every domain dies. Together, we break him!\" A unanimous vote builds coalitionall — until Mira sees the quiet diplomat drop white dust into Marek's wine!",
        tr: "Üç heyet elçilik meclisinde buluşuyor. Düşmanlık odayı çıkmaza donduruyor — adamlar kuşkucu, antlaşmayı onaylamayı reddediyor. Arabuluculuk tıkanırken Yarık Mimarı'nın amblemini tüm elçilerin önüne koyuyorum: \"Tek başına her diyar ölür. Birlikte onu kırarız!\" Oybirliğiyle bir oylama büyük koalisyonu kuruyor — ta ki Mira sessiz diplomatın Marek'in şarabına beyaz toz bıraktığını görene kadar!",
        cliffhanger: "Büyük koalisyon imzalanır imzalanmaz, sessiz bir diplomat Lord Marek'in şarabına zehir atıyor!",
        questions: [
          { q: "Zirvede lordları birleştiren şey nedir?", options: ["Yarık Mimarı'nın amblemi ve ortak tehlike", "Altın", "Hava durumu"], answer: 0 },
          { q: "Mira kimi fark ediyor?", options: ["Marek'in şarabına toz atan sessiz diplomatı", "Toma'yı", "Vael'i"], answer: 0 }
        ]
      }
    }),

    // ===================== B2 SET 4 (2701–2730): İkinci Hain =====================
    makeB2Set({
      id: "b2-s04",
      order: 4,
      title: "Set 4: İkinci Hain",
      theme: "Zehirli kadeh, hızlı kurtarma ve diplomatik suikast",
      words: [
        ["toxin", "toksin / zehir", "Fast black toxin.", "Hızlı siyah toksin."],
        ["sabotaged", "sabote edilmiş", "Sabotaged red cup.", "Sabote edilmiş kırmızı kadeh."],
        ["lethal", "ölümcül", "A lethal bitter drop.", "Ölümcül acı damla."],
        ["vial", "şişe / tüp", "Drop the glass vial!", "Cam şişeyi bırak!"],
        ["powder", "toz", "Pale white powder.", "Solgun beyaz toz."],
        ["laced", "karıştırılmış", "Wine laced with ash.", "Külle karıştırılmış şarap."],
        ["spilled", "dökülmüş", "Spilled poisoned wine.", "Dökülmüş zehirli şarap."],
        ["shattercup", "kırılan kadeh", "Strike to shattercup!", "Kadehi kırmak için vur!"],
        ["disarmfast", "hızlı silahsızlandırma", "Move disarmfast!", "Hızlı silahsızlandır!"],
        ["restrain", "zapt etmek", "Restrain the diplomat!", "Diplomatı zapt et!"],
        ["apprehend", "yakalamak / tutuklamak", "Apprehend the killer!", "Katili yakala!"],
        ["seized", "ele geçirilen", "Vial seized cold.", "Şişe soğukça alındı."],
        ["fuming", "köpüren / öfkeli", "Marek stands fuming.", "Marek öfkeyle duruyor."],
        ["outraged", "öfke dolu", "Outraged warlords draw.", "Öfkeli lordlar kılıç çeker."],
        ["accused", "suçlanan", "Accused spy laughs.", "Suçlanan casus güler."],
        ["defiantlaugh", "meydan okuyan gülüş", "A cold defiantlaugh.", "Soğuk meydan okuyan gülüş."],
        ["suicidepill", "intihar hapı", "Bit the suicidepill!", "İntihar hapını ısırdı!"],
        ["foam", "köpük", "White foam on mouth.", "Ağızda beyaz köpük."],
        ["collapsedead", "ölü yığılma", "Collapsedead cold.", "Soğuk ölü yığılma."],
        ["deadend", "çıkmaz sokak", "Another cold deadend.", "Bir başka soğuk çıkmaz."],
        ["untraceable", "iz sürülemez", "Untraceable dark plot.", "İz sürülemez karanlık plan."],
        ["deepcover", "derin gizli kimlik", "Years in deepcover.", "Yıllarca derin kimlikte."],
        ["sleeperagent", "uyuyan ajan", "An elite sleeperagent.", "Seçkin uyuyan ajan."],
        ["infiltration", "sızma", "High-level infiltration.", "Üst düzey sızma."],
        ["paranoid", "paranoyak", "Lords grow paranoid.", "Lordlar paranoyak oluyor."],
        ["suspectall", "herkesten şüphe", "Cold room suspectall.", "Soğuk oda şüphesi."],
        ["lockdownall", "tam tecrit", "Order lockdownall!", "Tam tecrit emret!"],
        ["cleanseroom", "odayı temizle", "Cleanseroom of spies.", "Odayı casustan temizle."],
        ["grimwarning", "kasvetli uyarı", "One grimwarning left.", "Tek kasvetli uyarı kaldı."],
        ["unseenwar", "görünmez savaş", "Deep in unseenwar.", "Görünmez savaşta derin."]
      ],
      sentences: [
        ["The lethal toxin laced Marek's red wine.", "Ölümcül toksin Marek'in kırmızı şarabına karıştı."],
        ["Mira strikes fast to shattercup across stone.", "Mira kadehi taşta kırmak için hızla vuruyor."],
        ["Restrain and apprehend the sleeperagent now!", "Uyuyan ajanı şimdi zapt edip yakala!"],
        ["White powder drops from the glass vial.", "Cam şişeden beyaz toz dökülüyor."],
        ["Outraged men glare in cold suspectall.", "Öfkeli adamlar soğuk şüpheyle bakıyor."],
        ["The deepcover killer bites a suicidepill.", "Derin kimlikli katil intihar hapını ısırıyor."],
        ["White foam shows his grim collapsedead.", "Beyaz köpük kasvetli düşüşünü gösteriyor."],
        ["Untraceable infiltration leaves men paranoid.", "İz sürülemez sızma adamları paranoyak ediyor."],
        ["Call lockdownall across the stone embassy.", "Taş elçilikte tam tecrit çağır."],
        ["This deadend shows we fight unseenwar.", "Bu çıkmaz görünmez savaş verdiğimizi gösteriyor."]
      ],
      story: {
        title: "B2 Bölüm 4: Görünmez Zehir",
        image: "assets/b2-s04.jpg",
        en: "Mira leaps up and slashes Marek's goblet — shattercup! Spilled wine eats through marble with lethal toxin! We apprehend the diplomat and hold a white powder vial. \"Sleeperagent!\" Marek roars, fuming. With a cold defiantlaugh, the deepcover killer bites a suicidepill and collapses dead! A deadend — showing the Rift Architect already holds spies inside every throne!",
        tr: "Mira öne sıçrayıp Marek'in kadehini kesiyor — kadeh parçalanıyor! Dökülen şarap ölümcül toksinle mermeri yakıyor! Diplomatı yakalayıp beyaz toz şişesini tutuyoruz. \"Uyuyan ajan!\" diye kükrüyor Marek öfkeyle. Soğuk meydan okuyan bir gülüşle derin kimlikli katil intihar hapını ısırıp ölü yığılıyor! Bir çıkmaz — Yarık Mimarı'nın her tahtın içinde casusları olduğunu gösteriyor!",
        cliffhanger: "Uyuyan ajan konuşmadan intihar hapıyla öldü — ama o sırada çöl ufuklarından dev toz bulutu yükseliyor!",
        questions: [
          { q: "Mira Marek'i nasıl kurtarıyor?", options: ["Zehirli kadehi kılıcıyla kırarak", "İksir vererek", "Kaçırarak"], answer: 0 },
          { q: "Yakalanan diplomat neden konuşturulamıyor?", options: ["İntihar hapı ısırıp öldüğü için", "Kaçtığı için", "Uyuduğu için"], answer: 0 }
        ]
      }
    }),

    // ===================== B2 SET 5 (2731–2760): Çöl Kuşatması =====================
    makeB2Set({
      id: "b2-s05",
      order: 5,
      title: "Set 5: Çöl Kuşatması",
      theme: "Kum fırtınasında kuşatma, ateş okları ve direniş",
      words: [
        ["sandstorm", "kum fırtınası", "A blinding sandstorm.", "Kör edici kum fırtınası."],
        ["oasis", "vaha", "Guard the last oasis.", "Son vahayı koru."],
        ["siegetower", "kuşatma kulesi", "Burn the siegetower!", "Kuşatma kulesini yak!"],
        ["ramp", "rampa", "Defend the stone ramp.", "Taş rampayı savun."],
        ["barricaded", "barikatlı", "Barricaded mud gates.", "Barikatlı çamur kapılar."],
        ["entrenched", "siperde", "Archers entrenched low.", "Okçular alçak siperde."],
        ["ballista", "dev arbalet", "Load the iron ballista!", "Demir dev arbaleti yükle!"],
        ["bolt", "arbalet oku", "Heavy steel bolt flies.", "Ağır çelik ok uçar."],
        ["igniteall", "hepsini ateşle", "Igniteall pitch pits!", "Tüm zift çukurlarını yak!"],
        ["pitch", "zift", "Boiling black pitch.", "Kaynayan kara zift."],
        ["moatfire", "hendek ateşi", "Blazing moatfire burns.", "Yanan hendek ateşi."],
        ["scorchsand", "kavruk kum", "Blood on scorchsand.", "Kavruk kumda kan."],
        ["outlast", "daha çok dayan", "Outlast the siege.", "Kuşatmadan çok dayan."],
        ["endureheat", "sıcağa dayan", "Endureheat in armor.", "Zırhta sıcağa dayan."],
        ["relentless2", "bitmeyen", "Relentless2 wave hits.", "Bitmeyen dalga vurur."],
        ["fortified", "tahkim edilmiş", "Fortified oasis wall.", "Tahkim edilmiş vaha duvarı."],
        ["crumbling2", "dökülen", "Crumbling2 dry stone.", "Dökülen kuru taş."],
        ["repairfast", "hızlı onar", "Repairfast the breach.", "Gediği hızlı onar."],
        ["exhaustedall", "hep bitkin", "Men stand exhaustedall.", "Adamlar bitkin duruyor."],
        ["drought", "kuraklık", "Harsh bitter drought.", "Sert acı kuraklık."],
        ["rationwater", "su tayını", "Strict rationwater.", "Sıkı su tayını."],
        ["dehydrated", "susuz kalmış", "Weak dehydrated men.", "Zayıf susuz adamlar."],
        ["rallyheat", "sıcakta moral", "Shout one rallyheat.", "Sıcakta moral çağır."],
        ["pushoff", "geri püskürt", "Pushoff the ladders!", "Merdivenleri geri it!"],
        ["collapsewall", "yıkılan duvar", "Avoid collapsewall.", "Yıkılan duvardan kaç."],
        ["breakthrough2", "yarma harekatı", "Stop breakthrough2.", "Yarma harekatını durdur."],
        ["heldfirm", "sağlam tuttu", "Oasis gate heldfirm.", "Vaha kapısı sağlam durdu."],
        ["dawnrelief", "şafak kurtuluşu", "Pray for dawnrelief.", "Şafak kurtuluşu bekle."],
        ["smokeveil2", "duman perdesi", "Thick smokeveil2.", "Kalın duman perdesi."],
        ["siegebroken", "kırılan kuşatma", "At last siegebroken!", "Sonunda kuşatma kırıldı!"]
      ],
      sentences: [
        ["A dark sandstorm covers the last oasis.", "Karanlık kum fırtınası son vahayı örtüyor."],
        ["Hold the ballista and fire heavy bolts!", "Dev arbaleti tut ve ağır oklar at!"],
        ["Hot pitch ignites a blazing moatfire.", "Sıcak zift yanan hendek ateşi çıkarıyor."],
        ["Barricaded men stay entrenched under the sun.", "Barikatlı adamlar güneş altında siperde kalıyor."],
        ["Drought forces hard rationwater tonight.", "Kuraklık bu gece sıkı su tayını zorluyor."],
        ["Pushoff the siegetower ladders in smoke!", "Dumanda kuşatma kulesi merdivenlerini it!"],
        ["Dehydrated men endureheat to heldfirm.", "Susuz adamlar sağlam tutmak için sıcağa dayanıyor."],
        ["Repairfast the crumbling2 fortified rampart.", "Dökülen tahkim edilmiş suru hızlı onar."],
        ["Outlast the relentless2 wave until dawnrelief.", "Şafak kurtuluşuna kadar bitmeyen dalgaya dayan."],
        ["One last push leaves the siegebroken!", "Son bir itiş kuşatmayı kırıyor!"]
      ],
      story: {
        title: "B2 Bölüm 5: Kum ve Zift",
        image: "assets/b2-s05.jpg",
        en: "No time to rest! A wide sandstorm hides the Architect's men attacking the last oasis! Hot pitch erupts into blazing moatfire as iron ballista bolts break their siegetower! Dehydrated, exhaustedall, Marek's men fight with us to pushoff every ladder! Under cold odds, the gate heldfirm — siegebroken at dawnrelief! But as dust clears, we see Marek bleeding from a dark black shadow creeping up his arm!",
        tr: "Dinlenmeye zaman yok! Geniş bir kum fırtınası son vahaya saldıran Mimar'ın adamlarını gizliyor! Demir arbalet okları kuşatma kulelerini kırarken sıcak zift hendek ateşine patlıyor! Susuz ve bitkin Marek'in adamları her merdiveni itmek için bizimle savaşıyor! Soğuk ihtimallere rağmen kapı sağlam duruyor — şafakta kuşatma kırılıyor! Ama toz açılırken Marek'in koluna tırmanan karanlık siyah bir gölgeden kanadığını görüyoruz!",
        cliffhanger: "Kuşatma kırıldı — ama Lord Marek'in koluna karanlık bir Yarık salgını tırmanmaya başladı!",
        questions: [
          { q: "Vahayı savunmak için hendekte ne yakılıyor?", options: ["Kaynayan kara zift", "Odun", "Kuru ot"], answer: 0 },
          { q: "Toz açıldığında Marek'in kolunda ne görülüyor?", options: ["Karanlık siyah bir iz / salgın", "Altın bileklik", "Sargı"], answer: 0 }
        ]
      }
    })
  ];

  const soonSets = Array.from({ length: 30 }, (_, i) => {
    const order = i + 11;
    return {
      id: `b2-s${String(order).padStart(2, "0")}`,
      levelId: "B2",
      status: "soon",
      order,
      title: order === 20 ? `Set ${order}: Krallıklar Konseyi` : order === 40 ? `Set ${order}: B2 Finali — Surların Çöküşü` : `Set ${order}: B2 Bölüm ${order}`,
      theme: "Diplomasi, savaş stratejisi, geçmişin sırları ve ahlaki ikilemler"
    };
  });

  window.LINGUA_B2 = {
    levelId: "B2",
    status: "ready",
    targetWords: 1200,
    targetSets: 40,
    _helpers: { makeB2Set },
    sets: [...playableSets, ...soonSets]
  };
})();
