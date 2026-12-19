// LinguaAnime — A2 Part 4: Sets 16–20 (Words 1,051–1,200)
(function () {
  const { makePlayableSet } = window.LINGUA_A2._helpers;

  const part4 = [
    // ===================== A2 SET 16 (1051–1080): Asılı Köprü =====================
    makePlayableSet({
      id: "a2-s16",
      order: 16,
      title: "Set 16: Asılı Köprü",
      theme: "Yükseklik, fırtına, kesilen halat ve uçurum",
      words: [
        ["chasm", "uçurum yarığı", "A deep dark chasm.", "Derin karanlık yarık."],
        ["plank", "kalas", "Step on the wet plank.", "Islak kalasa bas."],
        ["cable", "halat / kablo", "The thick iron cable.", "Kalın demir halat."],
        ["sway", "sallanmak", "The bridge starts to sway.", "Köprü sallanmaya başlıyor."],
        ["gust", "sert rüzgar", "A sudden cold gust.", "Ani soğuk rüzgar."],
        ["abyss", "dip / uçurum", "Stare into the abyss.", "Dipsiz uçuruma bak."],
        ["vertigo", "baş dönmesi", "Cold dizzy vertigo.", "Soğuk baş dönmesi."],
        ["gripfast", "sıkı tutunmak", "Gripfast to the rope!", "İpe sıkı tutun!"],
        ["snap", "kopmak", "The cable starts to snap.", "Halat kopmaya başlıyor."],
        ["dangle", "sarkmak", "Dangle over the void.", "Boşlukta sark."],
        ["void", "boşluk", "Black endless void.", "Kara sonsuz boşluk."],
        ["haul", "çekmek / sürüklemek", "Haul him back up!", "Onu yukarı çek!"],
        ["leap", "sıçramak", "Leap across the gap!", "Boşluktan sıçra!"],
        ["gap", "boşluk / aralık", "A wide deadly gap.", "Geniş ölümcül aralık."],
        ["steep", "dik", "A steep stone ridge.", "Dik taş sırt."],
        ["ridge", "sırt / tepe", "Stand on the ridge.", "Sırtta dur."],
        ["howling", "uluyan", "Howling icy gusts.", "Uluyan buzlu rüzgar."],
        ["shuddered", "titredi", "The old span shuddered.", "Eski köprü titredi."],
        ["span", "köprü açıklığı", "Cross the broken span.", "Kırık açıklığı geç."],
        ["balanceit", "dengede tutmak", "Balanceit in wind.", "Rüzgarda dengede tut."],
        ["creak", "gıcırdamak", "Wet wood begins to creak.", "Islak tahta gıcırdıyor."],
        ["sever", "koparmak / kesmek", "Sever the iron rope!", "Demir ipi kes!"],
        ["plummet", "çakılmak / düşmek", "Watch him plummet.", "Düşüşünü izle."],
        ["echoes", "yankılar", "Deep chasm echoes.", "Derin yarık yankıları."],
        ["edgefall", "kenardan düşüş", "Near a fatal edgefall.", "Ölümcül düşüşe yakın."],
        ["fatal", "ölümcül", "One fatal step.", "Tek ölümcül adım."],
        ["steady", "dengeli / sakin", "Keep your steps steady.", "Adımlarını dengeli tut."],
        ["footing", "basacak yer", "Lose your footing!", "Dengeni kaybet!"],
        ["anchor", "çapa / sabitlemek", "Hold the stone anchor.", "Taş çapayı tut."],
        ["crossclear", "karşıya sağ geçmek", "Crossclear before snap.", "Kopmadan karşıya geç."]
      ],
      sentences: [
        ["The bridge starts to sway over the abyss.", "Köprü uçurumun üzerinde sallanmaya başlıyor."],
        ["A cold gust makes the wet wood creak.", "Soğuk rüzgar ıslak tahtayı gıcırdıyor."],
        ["Keep your footing steady on the plank.", "Kalasta dengeni sabit tut."],
        ["One fatal cable starts to snap!", "Ölümcül bir halat kopmaya başlıyor!"],
        ["Do not dangle over the dark void.", "Karanlık boşlukta sarkma."],
        ["Haul him up to the stone anchor!", "Onu taş çapaya doğru çek!"],
        ["Leap across the wide chasm gap!", "Geniş yarık boşluğundan sıçra!"],
        ["Sever the rope so scouts plummet!", "İzciler düşsün diye ipi kes!"],
        ["Stand on the steep ridge in wind.", "Rüzgarda dik sırtta dur."],
        ["Crossclear the span with steady grip.", "Sağlam tutuşla köprüyü geç."]
      ],
      story: {
        title: "A2 Bölüm 16: Kopan Halat",
        image: "assets/a2-s16.jpg",
        en: "Kael's hunters chase our rebels to an old bridge over a deep chasm. Cold howling gusts make the wet plank span sway and creak! \"Keep your footing steady!\" I shout. Half our squad leaps across the gap — then a hunter sever the iron cable with steel! The bridge snaps! Three rebels plummet into the abyss. I dangle by one hand, hauling Mira's brother up to the anchor. Behind the smoke on the ridge stands Kael — watching silently!",
        tr: "Kael'in avcıları asilerimizi dipsiz bir yarığın üzerindeki asılı köprüye sıkıştırıyor. Uluyan soğuk rüzgarlar ıslak kalas köprüyü sallayıp gıcırdatıyor! \"Adımlarınızı sabit tutun!\" diye bağırıyorum. Mangamızın yarısı boşluktan sıçrıyor — sonra bir avcı demir halatı çelikle kesiyor! Köprü kopuyor! Üç asi uçuruma çakılıyor. Tek elle sarkarak Mira'nın ağabeyini çapaya çekiyorum. Sırttaki dumanın arkasında Kael duruyor — sessizce izleyerek!",
        cliffhanger: "Kael halatı kestirip üç asiyi uçuruma yolluyor ve dumanın ardından soğukça izliyor!",
        questions: [
          { q: "Avcı neyi keserek köprüyü koparıyor?", options: ["Bir ağacı", "Demir halatı", "Bir kalkanı"], answer: 1 },
          { q: "Sırttaki dumanın arkasında kim izliyor?", options: ["Kael", "Toma", "Demirci"], answer: 0 }
        ]
      }
    }),

    // ===================== A2 SET 17 (1081–1110): İkinci Yarık =====================
    makePlayableSet({
      id: "a2-s17",
      order: 17,
      title: "Set 17: İkinci Yarık",
      theme: "Büyüyen kıyamet, gökyüzünün yarılması ve kehanet",
      words: [
        ["prophecy", "kehanet", "A grim dark prophecy.", "Kasvetli bir kehanet."],
        ["omen", "alamet / işaret", "A red sky omen.", "Kırmızı gökyüzü alameti."],
        ["eclipse", "tutulma", "A bloody sun eclipse.", "Kanlı güneş tutulması."],
        ["crimson", "kızıl", "Crimson rift tears.", "Kızıl yarık açılıyor."],
        ["fissure", "çatlak / yarık", "A wide rock fissure.", "Geniş kaya yarığı."],
        ["quake", "deprem", "A heavy dark quake.", "Ağır karanlık deprem."],
        ["rumble", "gürleme", "Deep earth rumble.", "Derin yer gürlemesi."],
        ["erupt", "patlamak", "Black fire erupts.", "Kara ateş patlıyor."],
        ["cataclysm", "felaket / kıyamet", "A brutal cataclysm.", "Acımasız felaket."],
        ["doomsday", "kıyamet günü", "The red doomsday.", "Kırmızı kıyamet günü."],
        ["skybreak", "göğün yarılması", "Watch the skybreak.", "Göğün yarılmasını izle."],
        ["swarm", "sürü", "A dark fiend swarm.", "Karanlık iblis sürüsü."],
        ["horde", "ordu / güruh", "A deadly blood horde.", "Ölümcül kan ordusu."],
        ["descendall", "topyekün iniş", "Fiends descendall.", "İblisler hep birlikte iniyor."],
        ["blacken", "kararmak", "The clouds blacken.", "Bulutlar kararıyor."],
        ["horizonred", "kızıl ufuk", "A burning horizonred.", "Yanan kızıl ufuk."],
        ["tremor", "sarsıntı", "Another sharp tremor.", "Bir başka sert sarsıntı."],
        ["collapsein", "içe çökme", "The caves collapsein.", "Mağaralar içe çöküyor."],
        ["unseal", "mührü açmak", "Unseal the second gate.", "İkinci kapının mührünü aç."],
        ["beacon", "işaret ateşi", "Light the war beacon!", "Savaş ateşini yak!"],
        ["warningbell", "uyarı çanı", "Strike the warningbell.", "Uyarı çanını çal."],
        ["panic", "panik", "Cold panic spreads.", "Soğuk panik yayılıyor."],
        ["chaos", "kaos", "Total bloody chaos.", "Tam kanlı kaos."],
        ["aftermath", "sonuç / enkaz", "Grim war aftermath.", "Kasvetli savaş enkazı."],
        ["doomed", "lanetli / mahkum", "This realm is doomed.", "Bu diyar mahkum."],
        ["inevitable", "kaçınılmaz", "An inevitable war.", "Kaçınılmaz bir savaş."],
        ["witnessing", "tanık olma", "Witnessing the end.", "Sona tanık olmak."],
        ["cinders", "kor parçaları", "Falling hot cinders.", "Düşen sıcak korlar."],
        ["ashstorm", "kül fırtınası", "A thick dark ashstorm.", "Kalın kara kül fırtınası."],
        ["noescape", "kaçış yok", "Noescape left here.", "Burada kaçış yok."]
      ],
      sentences: [
        ["A deep tremor and rumble start the quake.", "Derin sarsıntı ve gürleme depremi haber veriyor."],
        ["The sky turns black in a red eclipse omen.", "Gökyüzü kırmızı tutulma alametiyle kararıyor."],
        ["A crimson fissure opens across the ridge.", "Sırtta kızıl bir yarık açılıyor."],
        ["Hot cinders fall in a thick ashstorm.", "Kalın kül fırtınasında sıcak korlar düşüyor."],
        ["Strike the warningbell before panic spreads.", "Panik yayılmadan uyarı çanını çal."],
        ["A deadly horde swarm comes out of chaos.", "Ölümcül bir sürü kaostan dışarı taşıyor."],
        ["The prophecy says this cataclysm comes.", "Kehanet bu felaketten bahsetmişti."],
        ["This doomed world faces inevitable ruin.", "Bu mahkum dünya kaçınılmaz yıkımla yüzleşiyor."],
        ["Light the beacon for all rebels left.", "Kalan tüm asiler için işaret ateşini yak."],
        ["There is noescape from the skybreak.", "Göğün yarılmasından kaçış yok."]
      ],
      story: {
        title: "A2 Bölüm 17: İkinci Yarık Açılıyor",
        image: "assets/a2-s17.jpg",
        en: "Before Kael can strike, a heavy quake shakes the mountain! Deep rumble breaks the stone ridge. A dark eclipse turns the sky black — then a second crimson fissure opens above us! Falling hot cinders start an ashstorm. From the skybreak erupts a grim fiend swarm! Chaos hits rebels and Kael's hunters! The prophecy is true: the inevitable cataclysm has arrived. And high inside the rift glows Vael's dark shadow!",
        tr: "Kael saldıramadan dev bir deprem dağı sarsıyor! Derin bir gürleme taş sırtı yarıyor. Karanlık bir tutulma gökyüzünü siyaha çeviriyor — sonra üzerimizde ikinci kızıl yarık açılıyor! Düşen sıcak korlar kül fırtınası başlatıyor. Göğün yarılmasından korkunç bir iblis sürüsü fırlıyor! Kaos iki tarafı da vuruyor — hem asileri hem Kael'in avcılarını. Kehanet doğru: kaçınılmaz felaket geldi. Ve yarığın yükseklerinde Vael'in karanlık silueti parlıyor!",
        cliffhanger: "Gökyüzünde İkinci Yarık açıldı — iblis sürüsü hem asilere hem Kael'e saldırıyor!",
        questions: [
          { q: "Kael saldıramadan ne oluyor?", options: ["Deprem ve İkinci Kızıl Yarık açılıyor", "Yağmur yağıyor", "Savaş bitiyor"], answer: 0 },
          { q: "İkinci yarığın içinde kimin silueti parlıyor?", options: ["Toma'nın", "Vael'in", "Demircinin"], answer: 1 }
        ]
      }
    }),

    // ===================== A2 SET 18 (1111–1140): Mira'nın İntikamı =====================
    makePlayableSet({
      id: "a2-s18",
      order: 18,
      title: "Set 18: Mira'nın İntikamı",
      theme: "Geçmişle yüzleşme, ikiz bıçak ve ağır yara",
      words: [
        ["vendetta", "kan davası / intikam", "A cold blood vendetta.", "Soğuk kan davası."],
        ["avenging", "öcünü alma", "Avenging her fallen kin.", "Düşen ailesinin öcü."],
        ["duel", "düello", "A deadly steel duel.", "Ölümcül çelik düello."],
        ["clash", "çarpışmak", "Blades clash in sparks.", "Kılıçlar kıvılcımlarla çarpışıyor."],
        ["ferocity", "vahşilik", "Fight with raw ferocity.", "Ham vahşilikle savaş."],
        ["relentless", "amansız", "A relentless fast strike.", "Amansız hızlı darbe."],
        ["slash", "kesik / yarmak", "One fatal steel slash.", "Tek ölümcül çelik kesik."],
        ["thrust", "saplamak", "Thrust at the gap.", "Boşluğa sapla."],
        ["feint", "aldatmaca", "A clever blade feint.", "Akıllıca kılıç aldatmacası."],
        ["stance", "duruş", "Lock your sword stance.", "Kılıç duruşunu kilitle."],
        ["reflex", "refleks", "Cold steel reflex.", "Soğuk çelik refleks."],
        ["outpace", "hızla geçmek", "Outpace the dark guard.", "Karanlık muhafızı geç."],
        ["overpower", "alt etmek", "Try to overpower him.", "Onu alt etmeye çalış."],
        ["backstep", "geri adım", "Quick cold backstep.", "Hızlı soğuk geri adım."],
        ["lunge", "atılmak", "Lunge through ash!", "Külün içinden atıl!"],
        ["scarsall", "eski yaralar", "Scarsall tell pain.", "Eski yaralar acıyı anlatır."],
        ["grief", "keder / yas", "Turn grief into iron.", "Kederi demire çevir."],
        ["coldfurious", "soğuk öfkeli", "Her eyes coldfurious.", "Gözleri soğuk öfkeli."],
        ["remorse", "pişmanlık", "Zero cold remorse.", "Sıfır soğuk pişmanlık."],
        ["reckoning", "hesaplaşma", "The day of reckoning.", "Hesaplaşma günü."],
        ["debtpaid", "ödenen borç", "A blood debtpaid.", "Ödenen kan borcu."],
        ["executioner", "cellat", "Blackwall's executioner.", "Blackwall'ın celladı."],
        ["butcher", "kasap / zalim", "The border butcher.", "Sınır kasabı."],
        ["spare", "bağışlamak", "Do not spare him!", "Onu bağışlama!"],
        ["finishoff", "işini bitirmek", "Finishoff the beast.", "Canavarın işini bitir."],
        ["unforgiving", "affetmez", "Unforgiving cold eyes.", "Affetmez soğuk gözler."],
        ["resolvefirm", "sarsılmaz irade", "Stand with resolvefirm.", "Sarsılmaz iradeyle dur."],
        ["crimsonblade", "kızıl bıçak", "Draw the crimsonblade.", "Kızıl bıçağı çek."],
        ["sparksfly", "kıvılcım saçılması", "Sparksfly in rain.", "Yağmurda kıvılcımlar saçılır."],
        ["fallenfoe", "düşen düşman", "Stand over fallenfoe.", "Düşen düşmanın üstünde dur."]
      ],
      sentences: [
        ["Mira fights a relentless duel with ferocity.", "Mira vahşi bir amansızlıkla düello ediyor."],
        ["A blade feint opens a quick steel slash.", "Bir kılıç aldatmacası hızlı bir kesiği açıyor."],
        ["Blades clash and sparksfly in ash.", "Kılıçlar çarpışıp külde kıvılcım saçıyor."],
        ["She turns cold grief into sharp reflex.", "Soğuk kederi keskin reflekse çeviriyor."],
        ["Blackwall's executioner shows no remorse.", "Blackwall'ın celladı sıfır pişmanlık gösteriyor."],
        ["Backstep fast, then lunge and thrust!", "Hızlı geri adım at, sonra atıl ve sapla!"],
        ["This day of reckoning pays her vendetta.", "Bu hesaplaşma günü kan davasını ödüyor."],
        ["Do not spare the cold border butcher!", "Acımasız sınır kasabını bağışlama!"],
        ["Her unforgiving eyes lock the stance.", "Affetmez gözleri duruşu kilitliyor."],
        ["The fallenfoe drops the crimsonblade.", "Düşen düşman kızıl bıçağı düşürüyor."]
      ],
      story: {
        title: "A2 Bölüm 18: Hesaplaşma",
        image: "assets/a2-s18.jpg",
        en: "In the chaos stands the butcher who tortured Mira's brother — Blackwall's executioner! Mira steps out with coldfurious eyes. \"This duel is for me!\" Blades clash as sparksfly through falling ash. A fast feint, a backstep, then a relentless thrust! Her scarred arm bleeds, and grief turns to iron ferocity. One fatal slash drops the executioner! Unforgiving, she whispers: \"Debtpaid.\" Behind us, Kael throws his blade down — and asks for a truce!",
        tr: "Kaosun içinde Mira'nın ağabeyine işkence eden kasap duruyor — Blackwall'ın celladı! Mira soğuk öfkeli gözlerle öne çıkıyor. \"Bu düello benim!\" Kılıçlar düşen küllerde kıvılcımlar saçarak çarpışıyor. Hızlı bir aldatmaca, geri adım, sonra amansız bir saplama! Yara izli kolu kanıyor ama keder demir vahşiliğine dönüşüyor. Tek ölümcül bir kesik celladı yere seriyor! Affetmeden fısıldıyor: \"Borç ödendi.\" Arkamızda Kael kılıcını yere atıyor — ve ateşkes istiyor!",
        cliffhanger: "Mira intikamını aldı — tam o an Kael kılıcını yere bırakıp ateşkes istiyor!",
        questions: [
          { q: "Mira düelloda kiminle yüzleşiyor?", options: ["Toma ile", "Ağabeyine işkence eden Blackwall celladıyla", "Vael ile"], answer: 1 },
          { q: "Düello bitince Kael ne yapıyor?", options: ["Kaçıyor", "Kılıcını atıp ateşkes istiyor", "Ağlıyor"], answer: 1 }
        ]
      }
    }),

    // ===================== A2 SET 19 (1141–1170): Kanlı Sınav =====================
    makePlayableSet({
      id: "a2-s19",
      order: 19,
      title: "Set 19: Kanlı Sınav",
      theme: "Kael ile pazarlık, rütbe ve ağır test",
      words: [
        ["negotiate", "müzakere etmek", "Never negotiate blindly.", "Körü körüne müzakere etme."],
        ["ultimatum", "ültimatom", "One final ultimatum.", "Son bir ültimatom."],
        ["condition", "koşul / şart", "Cold bitter condition.", "Sert acı koşul."],
        ["terms", "şartlar", "Read the war terms.", "Savaş şartlarını oku."],
        ["demand", "talep etmek", "Demand the full truth.", "Tam gerçeği talep et."],
        ["concede", "taviz vermek", "Refuse to concede.", "Taviz vermeyi reddet."],
        ["rank", "rütbe", "Burn his officer rank.", "Subay rütbesini yak."],
        ["command", "komuta", "Seize gate command.", "Kapı komutasını al."],
        ["authority", "yetki", "Question his authority.", "Yetkisini sorgula."],
        ["trial", "yargılama / sınav", "A cruel blood trial.", "Acımasız kan sınavı."],
        ["verdict", "hüküm / karar", "Steel gives the verdict.", "Hükmü çelik verir."],
        ["sentence", "ceza", "Death is the sentence.", "Ceza ölümdür."],
        ["condemn", "kınamak / mahkum", "Condemn the traitor.", "Haini mahkum et."],
        ["justify", "haklı çıkarmak", "Cannot justify blood.", "Kanı haklı çıkaramaz."],
        ["excuse", "bahane", "No excuse for murder.", "Cinayete bahane yok."],
        ["pragmatic", "pragmatik / çıkarcı", "Cold pragmatic mind.", "Soğuk pragmatik zihin."],
        ["calculate", "hesaplamak", "Calculate every death.", "Her ölümü hesapla."],
        ["odds", "ihtimal / şans", "Grim survival odds.", "Kasvetli sağ kalma ihtimali."],
        ["gamble", "kumar oynamak", "Gamble with our lives.", "Hayatlarımızla kumar oyna."],
        ["leverage", "koz", "Hold the only leverage.", "Tek kozu elinde tut."],
        ["hostage", "rehine", "No hostage taken.", "Rehine alınmadı."],
        ["standoff", "karşı karşıya gelme", "A tense blade standoff.", "Gergin kılıç restleşmesi."],
        ["deadlock", "çıkmaz", "A cold bloody deadlock.", "Soğuk kanlı çıkmaz."],
        ["confrontall", "tam yüzleşme", "Final confrontall.", "Son tam yüzleşme."],
        ["revealit", "ortaya dök", "Revealit right now!", "Şimdi ortaya dök!"],
        ["alibi", "mazeret", "A weak fake alibi.", "Zayıf sahte mazeret."],
        ["culprit", "suçlu", "Face the real culprit.", "Gerçek suçluyla yüzleş."],
        ["accountable", "sorumlu", "Hold Kael accountable.", "Kael'i sorumlu tut."],
        ["guilty", "suçlu", "Forever guilty.", "Sonsuza dek suçlu."],
        ["judgment", "yargı", "Final steel judgment.", "Son çelik yargı."]
      ],
      sentences: [
        ["In a cold standoff we face a deadlock.", "Gergin restleşmede çıkmazla yüzleşiyoruz."],
        ["I refuse to negotiate with no leverage.", "Koz olmadan müzakere etmeyi reddediyorum."],
        ["Kael gives cold pragmatic war terms.", "Kael soğuk pragmatik savaş şartları sunuyor."],
        ["He tries to justify Ashveil with grim odds.", "Ashveil'i kasvetli ihtimallerle haklı çıkarmaya çalışıyor."],
        ["No excuse saves a guilty culprit.", "Hiçbir bahane suçlu faili kurtarmaz."],
        ["Steel gives the verdict and trial.", "Çelik son hükmü ve yargıyı veriyor."],
        ["Demand his authority and take command!", "Yetkisini talep et ve komutayı al!"],
        ["Do not gamble our lives on a fake alibi.", "Hayatlarımızla sahte mazeret üzerine kumar oynama."],
        ["Hold every leader accountable tonight.", "Bu gece her subayı sorumlu tut."],
        ["My ultimatum leaves no room to concede.", "Ültimatomum taviz için sıfır alan bırakıyor."]
      ],
      story: {
        title: "A2 Bölüm 19: Çıkmaz",
        image: "assets/a2-s19.jpg",
        en: "Blade standoff in the burning ashstorm! Kael stands calm, no blade in hand. \"You cannot justify killing your men!\" I shout. His cold pragmatic answer freezes me: \"Ashveil's sacrifice saved three years of Blackwall life! Calculate the odds, Ren — lose one village, or lose all people!\" I refuse to concede to his guilty excuse. He holds one grim leverage: Vael's next target is already in Blackwall's walls — and only Kael knows who!",
        tr: "Yanan kül fırtınasında kılıç restleşmesi! Kael sakin ve silahsız duruyor. \"Kendi adamlarını öldürmeyi haklı çıkaramazsın!\" diye bağırıyorum. Soğuk pragmatik cevabı beni donduruyor: \"Ashveil'in kurban edilmesi Blackwall'a üç yıl kazandırdı! İhtimalleri hesapla Ren — tek köyü feda et ya da tüm insanlığı kaybet!\" Suçlu bahanesine boyun eğmeyi reddediyorum. Elinde kasvetli bir koz tutuyor: Vael'in sıradaki hedefi zaten Blackwall surlarının içinde — ve kim olduğunu yalnızca Kael biliyor!",
        cliffhanger: "Kael korkunç bir koz sürüyor: Vael'in sıradaki hedefi zaten Blackwall'ın içinde!",
        questions: [
          { q: "Kael Ashveil'i feda etmesini nasıl savunuyor?", options: ["Yanlışlıkla olduğunu söylüyor", "Blackwall'a üç yıl kazandırdığını savunuyor", "İnkar ediyor"], answer: 1 },
          { q: "Kael'in elindeki koz nedir?", options: ["Yeni bir kılıç", "Vael'in sıradaki hedefinin Blackwall içinde olduğunu bilmesi", "Bir harita"], answer: 1 }
        ]
      }
    }),

    // ===================== A2 SET 20 (1171–1200): Ölüme Yemin =====================
    makePlayableSet({
      id: "a2-s20",
      order: 20,
      title: "Set 20: Ölüme Yemin",
      theme: "Sadakat testi, kan bağı ve ağır dönüş",
      words: [
        ["allegiance", "bağlılık / sadakat", "Prove your allegiance.", "Sadakatini kanıtla."],
        ["loyalty", "vefa", "Blood loyalty lasts.", "Kan vefası kalır."],
        ["fidelity", "sadakat", "Fidelity under fire.", "Ateş altında sadakat."],
        ["devotion", "adanmışlık", "Fierce cold devotion.", "Sert soğuk adanmışlık."],
        ["honorbound", "onura bağlı", "Honorbound to steel.", "Çeliğe onura bağlı."],
        ["pledge", "söz / taahhüt", "Make one grim pledge.", "Kasvetli bir söz ver."],
        ["sacred", "kutsal / bozulmaz", "A sacred iron oath.", "Bozulmaz demir yemin."],
        ["unbroken", "kırılmamış", "Our line stays unbroken.", "Hattımız kırılmaz kalır."],
        ["steadfast", "sarsılmaz", "Stand steadfast now.", "Şimdi sarsılmaz dur."],
        ["witnessoath", "yemin tanığı", "Ash is my witnessoath.", "Kül yemin tanığımdır."],
        ["trustagain", "yeniden güvenmek", "Hard to trustagain.", "Yeniden güvenmek zor."],
        ["forgive", "affetmek", "I never forgive him.", "Onu asla affetmem."],
        ["unforgiven", "affedilmemiş", "Sins stay unforgiven.", "Günahlar affedilmez kalır."],
        ["redemption", "kefaret", "Earn cold redemption.", "Soğuk kefaret kazan."],
        ["atone", "kefaret ödemek", "Atone in war blood.", "Savaş kanıyla kefaret öde."],
        ["backbone", "omurga / dirayet", "Iron backbone holds.", "Demir dirayet dayanır."],
        ["resilience", "direnç", "Pure dark resilience.", "Saf karanlık direnç."],
        ["gritback", "dişini sıkıp dön", "Gritback into hell.", "Dişini sıkıp cehenneme dön."],
        ["companion", "yoldaş", "A silent true companion.", "Sessiz gerçek yoldaş."],
        ["kinship", "akrabalık / bağ", "Blood kinship burns.", "Kan bağı yanıyor."],
        ["brotherhood", "kardeşlik", "Iron brotherhood stays.", "Demir kardeşliği kalır."],
        ["unshakeable", "sarsılmaz", "Unshakeable dark will.", "Sarsılmaz karanlık irade."],
        ["solidify", "pekiştirmek", "Solidify the truce.", "Ateşkesi pekiştir."],
        ["sealit", "mühürlemek", "Sealit with blood.", "Kanla mühürle."],
        ["marchback", "geri yürümek", "Marchback to Blackwall.", "Blackwall'a geri yürü."],
        ["returnfire", "ateşe karşılık", "Ready to returnfire.", "Karşılık vermeye hazır."],
        ["stormahead", "öndeki fırtına", "Face the stormahead.", "Öndeki fırtınayla yüzleş."],
        ["nochoice", "seçenek yok", "Nochoice left now.", "Artık seçenek yok."],
        ["finaltest", "son sınav", "Our true finaltest.", "Gerçek son sınavımız."],
        ["ironheart", "demir kalp", "Stand with ironheart.", "Demir kalple dur."]
      ],
      sentences: [
        ["Hard to trustagain when lies stay unforgiven.", "Günahlar affedilmezken yeniden güvenmek zor."],
        ["Kael must atone for Ashveil in blood.", "Kael Ashveil için kanla kefaret ödemeli."],
        ["Solidify the truce — nochoice left now.", "Ateşkesi pekiştir — artık seçenek yok."],
        ["Stand steadfast with unshakeable ironheart.", "Sarsılmaz demir kalple sabit dur."],
        ["Our brotherhood stays unbroken under fire.", "Kardeşliğimiz ateş altında kırılmaz kalır."],
        ["Make one grim pledge on cold ash.", "Soğuk külde kasvetli bir söz ver."],
        ["Redemption cannot erase dead friends.", "Kefaret ölü arkadaşları silemez."],
        ["We marchback toward the Blackwall stormahead.", "Blackwall fırtınasına doğru geri yürüyoruz."],
        ["Iron backbone holds our dark resilience.", "Demir dirayet karanlık direncimizi besliyor."],
        ["Loyalty is tested only at the finaltest.", "Sadakat yalnızca son sınavda kanıtlanır."]
      ],
      story: {
        title: "A2 Bölüm 20: Zoraki Dönüş",
        image: "assets/a2-s20.jpg",
        en: "I will never forgive Kael — still, there is nochoice. We solidify a grim cold truce: Kael leads our rebels back into Blackwall before Vael takes the castle! Mira stands steadfast near her brother, unforgiving ironheart locked. As our broken brotherhood marches back toward the smoking wall, the sky burns darker than ever. One pledge seals my heart: stop Vael first — then execute Kael alone!",
        tr: "Kael'i asla affetmeyeceğim — yine de başka seçenek yok. Kasvetli soğuk bir ateşkesi pekiştiriyoruz: Vael kaleyi almadan Kael asilerimizi Blackwall'a geri sokacak! Mira ağabeyinin yanında sarsılmaz, affetmez demir kalbiyle duruyor. Kırık kardeşliğimiz dumanlı duvara geri yürürken gökyüzü her zamankinden kara yanıyor. Tek bir yemin zihnimi mühürlüyor: önce Vael'i durdur — sonra Kael'i bizzat infaz et!",
        cliffhanger: "Zoraki ateşkes kuruldu — ama Ren yemin ediyor: Vael'den sonra Kael'in infazı bizzat onun elinden olacak!",
        questions: [
          { q: "Ren Kael'i affediyor mu?", options: ["Evet", "Hayır, önce Vael'i durdurup sonra Kael'i infaz etmeye yemin ediyor", "Unutuyor"], answer: 1 },
          { q: "Birlik nereye geri yürüyor?", options: ["Ashveil'e", "Blackwall'a", "Pazara"], answer: 1 }
        ]
      }
    })
  ];

  const rest = window.LINGUA_A2.sets.filter((s) => s.order <= 15 || s.order > 20);
  window.LINGUA_A2.sets = [...rest.slice(0, 15), ...part4, ...rest.slice(15)];
})();
