// LinguaAnime — A2 Part 3: Sets 11–15 (Words 901–1,050)
// Replaces roadmap entries 11–15 inside window.LINGUA_A2.sets

(function () {
  const { makePlayableSet } = window.LINGUA_A2._helpers;

  const part3 = [
    // ===================== A2 SET 11 (901–930): Eldor Harabeleri =====================
    makePlayableSet({
      id: "a2-s11",
      order: 11,
      title: "Set 11: Eldor Harabeleri",
      theme: "Yıkılmış başkent, sütunlar ve kül fırtınası",
      words: [
        ["capital", "başkent", "The dead capital Eldor.", "Ölü başkent Eldor."],
        ["palace", "saray", "A shattered black palace.", "Parçalanmış kara saray."],
        ["pillar", "sütun", "Broken marble pillars.", "Kırık mermer sütunlar."],
        ["statue", "heykel", "A headless stone statue.", "Başsız taş heykel."],
        ["courtyard", "avlu", "Ash fills the courtyard.", "Kül avluyu dolduruyor."],
        ["arch", "kemer", "A burned stone arch.", "Yanmış taş kemer."],
        ["rubble", "moloz", "Climb over cold rubble.", "Soğuk molozun üstünden tırman."],
        ["debris", "enkaz", "Debris blocks the road.", "Enkaz yolu kapatıyor."],
        ["collapseall", "tam çöküş", "One step collapseall.", "Tek adımda tam çöküş."],
        ["spire", "sivri kule", "A crooked black spire.", "Eğri kara kule."],
        ["moat", "hendek", "A dry dead moat.", "Kuru ölü hendek."],
        ["battlement", "sur burcu", "Stand on the battlement.", "Sur burcunda dur."],
        ["marble", "mermer", "Stained white marble.", "Lekeli beyaz mermer."],
        ["charred", "kömürleşmiş", "Charred wooden gates.", "Kömürleşmiş ahşap kapılar."],
        ["desolate", "ıssız / viran", "A desolate capital.", "Viran bir başkent."],
        ["echochamber", "yankı odası", "An empty echochamber.", "Boş yankı odası."],
        ["grandhall", "büyük salon", "The dead grandhall.", "Ölü büyük salon."],
        ["thronehall", "taht salonu", "Enter the thronehall.", "Taht salonuna gir."],
        ["bannerfall", "düşen sancak", "A torn bannerfall.", "Yırtık düşen sancak."],
        ["ashfall", "kül yağışı", "Cold silent ashfall.", "Soğuk sessiz kül yağışı."],
        ["wander", "dolaşmak", "Shadows wander here.", "Gölgeler burada dolaşıyor."],
        ["survey", "gözlemlemek", "Survey the ruin.", "Harabeyi gözlemle."],
        ["explore", "keşfetmek", "Explore the palace.", "Sarayı keşfet."],
        ["uncover", "ortaya çıkarmak", "Uncover hidden stairs.", "Gizli merdivenleri ortaya çıkar."],
        ["buried", "gömülü", "Buried under rubble.", "Moloz altında gömülü."],
        ["crumbling", "çöken / ufalanan", "Crumbling dark stone.", "Ufalanan kara taş."],
        ["haunted", "perili / uğursuz", "A haunted courtyard.", "Uğursuz avlu."],
        ["ghostly", "hayaletimsi", "Ghostly ash figures.", "Hayaletimsi kül şekilleri."],
        ["remainsall", "tüm kalıntılar", "Search remainsall.", "Tüm kalıntıları ara."],
        ["deadcity", "ölü şehir", "Welcome to deadcity.", "Ölü şehre hoş geldin."]
      ],
      sentences: [
        ["We reach the desolate capital under ashfall.", "Kül yağışı altında viran başkente ulaşıyoruz."],
        ["Broken pillars and rubble are in the courtyard.", "Kırık sütunlar ve moloz avluyu dolduruyor."],
        ["A dark statue guards the crumbling arch.", "Başsız bir heykel ufalanan kemeri koruyor."],
        ["Charred debris blocks the grandhall gate.", "Kömürleşmiş enkaz büyük salon kapısını kapatıyor."],
        ["We survey the haunted palace from above.", "Uğursuz sarayı yukarıdan gözlemliyoruz."],
        ["Uncover the buried stairs near the spire.", "Sivri kule yanındaki gömülü merdivenleri ortaya çıkar."],
        ["Ghostly shadows wander the deadcity.", "Hayaletimsi gölgeler ölü şehirde dolaşıyor."],
        ["Stained marble leads toward the thronehall.", "Lekeli mermer taht salonuna götürüyor."],
        ["Cross the dry moat by the battlement.", "Sur burcundan kuru hendeği geç."],
        ["Explore every place of the dead palace.", "Ölü sarayın her köşesini keşfet."]
      ],
      story: {
        title: "A2 Bölüm 11: Kül Başkenti",
        image: "assets/a2-s11.jpg",
        en: "Under cold ashfall, we reach Eldor — the dead capital. A dry moat and charred gates welcome us. We climb rubble past broken marble pillars and a dark statue. In the haunted courtyard, ghostly shadows wander the silent ruins. \"Survey the spire,\" Mira says. We explore the crumbling grandhall and uncover buried stairs leading down below the thronehall! From below rises a cold steel sound — chains moving on stone!",
        tr: "Soğuk kül yağışı altında sonunda Eldor'a — ölü başkente — giriyoruz. Kuru bir hendek ve kömürleşmiş kapılar bizi karşılıyor. Kırık mermer sütunları ve başsız bir heykeli geçip molozlara tırmanıyoruz. Uğursuz avluda hayaletimsi gölgeler sessiz harabelerde dolaşıyor. \"Sivri kuleyi gözlemle,\" diyor Mira. Ufalanan büyük salonu keşfedip taht salonunun altına inen gömülü merdivenleri ortaya çıkarıyoruz! Aşağıdan soğuk metalik bir ses yükseliyor — taşta sürüklenen zincirler!",
        cliffhanger: "Taht salonunun altındaki gömülü merdivenlerden sürüklenen zincir sesleri yükseliyor!",
        questions: [
          { q: "Eldor'un avlusunda ne dolaşıyor?", options: ["Hayaletimsi gölgeler", "Köylüler", "Kuşlar"], answer: 0 },
          { q: "Gömülü merdivenlerin altından ne sesi geliyor?", options: ["Yağmur", "Taşta sürüklenen zincirler", "Şarkı"], answer: 1 }
        ]
      }
    }),

    // ===================== A2 SET 12 (931–960): Tahtın Kanı =====================
    makePlayableSet({
      id: "a2-s12",
      order: 12,
      title: "Set 12: Tahtın Kanı",
      theme: "Kraliyet sırrı, tutsak ve beklenmedik müttefik",
      words: [
        ["prisoner", "tutsak / mahkum", "A pale chained prisoner.", "Solgun zincirli tutsak."],
        ["dungeon", "zindan", "Deep in the dark dungeon.", "Karanlık zindanın derininde."],
        ["bar", "demir parmaklık", "Bend the iron bars.", "Demir parmaklıkları bük."],
        ["chainlock", "zincir kilidi", "Cut the heavy chainlock.", "Ağır zincir kilidini kes."],
        ["torture", "işkence", "Marks of cruel torture.", "Acımasız işkence izleri."],
        ["starve", "aç bırakmak", "Left here to starve.", "Aç kalmaya bırakılmış."],
        ["feeble", "cılız / bitkin", "A feeble broken voice.", "Bitkin kırık ses."],
        ["mutter", "mırıldanmak", "He mutters a warning.", "Bir uyarı mırıldanıyor."],
        ["heir", "varis", "The true royal heir.", "Gerçek kraliyet varisi."],
        ["lineage", "soy / hanedan", "A cursed blood lineage.", "Lanetli kan soyu."],
        ["bloodline", "kan bağı", "The old king's bloodline.", "Eski kralın kan bağı."],
        ["rightful", "meşru / haklı", "The rightful throne heir.", "Tahtın meşru varisi."],
        ["usurper", "gaspçı", "Kill the cruel usurper.", "Acımasız gaspçıyı öldür."],
        ["regent", "naip / vekil", "A cold dark regent.", "Soğuk karanlık naip."],
        ["coronation", "taç giyme", "A bloody coronation.", "Kanlı taç giyme."],
        ["decree", "ferman", "A grim royal decree.", "Kasvetli kraliyet fermanı."],
        ["banished", "sürülmüş", "Banished into ash.", "Küllere sürülmüş."],
        ["pardon", "af", "No pardon for traitors.", "Hainlere af yok."],
        ["ransom", "fidye", "Demand a blood ransom.", "Kan fidyesi iste."],
        ["free", "özgür / kurtarmak", "Free the captive now!", "Tutsağı şimdi kurtar!"],
        ["release", "serbest bırakmak", "Release the iron lock.", "Demir kilidi bırak."],
        ["cradle", "beşik / köken", "The cradle of curses.", "Lanetlerin beşiği."],
        ["oathbound", "yemine bağlı", "Oathbound to the crown.", "Taca yemine bağlı."],
        ["heirloom", "yadigar", "A bloody steel heirloom.", "Kanlı çelik yadigar."],
        ["signet", "mühür yüzüğü", "A broken gold signet.", "Kırık altın mühür."],
        ["confession", "itiraf", "A dying man's confession.", "Ölen adamın itirafı."],
        ["whispering", "fısıldayan", "Whispering dark walls.", "Fısıldayan karanlık duvarlar."],
        ["mercy", "merhamet", "No mercy in war.", "Savaşta merhamet yok."],
        ["plead", "yalvarmak", "He refuses to plead.", "Yalvarmayı reddediyor."],
        ["ally", "müttefik", "An unlikely dark ally.", "Beklenmedik karanlık müttefik."]
      ],
      sentences: [
        ["In the dungeon sits a feeble chained prisoner.", "Zindanda bitkin zincirli bir tutsak oturuyor."],
        ["Cut the chainlock and break the iron bars.", "Zincir kilidini kes ve demir parmaklıkları bük."],
        ["He mutters a cold man's confession.", "Ölen adamın itirafını mırıldanıyor."],
        ["Cuts of torture show Vael showed no mercy.", "İşkence izleri Vael'in merhamet etmediğini gösteriyor."],
        ["He holds a broken royal signet heirloom.", "Kırık kraliyet mühür yadigarı tutuyor."],
        ["The rightful heir was banished into ash.", "Meşru varis küllere sürüldü."],
        ["Our bloodline carries the cursed lineage.", "Kan bağımız lanetli soyu taşıyor."],
        ["Free the ally before he starves to death.", "Açlıktan ölmeden müttefiki kurtar."],
        ["He does not plead for pardon.", "Af için yalvarmayı reddediyor."],
        ["This secret decree names the usurper.", "Bu gizli ferman gaspçıyı adlandırıyor."]
      ],
      story: {
        title: "A2 Bölüm 12: Zindandaki Varis",
        image: "assets/a2-s12.jpg",
        en: "Below the thronehall lies a wet dungeon. Behind iron bars sits a feeble chained prisoner. Left to starve! I cut the chainlock and free him. Pain of torture covers his arms. He mutters a cold confession, lifting a broken royal signet heirloom: \"I am Mira's brother! I did not betray Ashveil! Vael forced my seal by torture — and Kael signed the decree!\" Mira falls down, pale. We hold a broken ally... as bells roar outside!",
        tr: "Taht salonunun altında ıslak bir zindan yatıyor. Demir parmaklıkların ardında bitkin, zincirli bir tutsak asılı. Açlıktan ölmeye terk edilmiş! Zincir kilidini kesip onu kurtarıyorum. Kolları işkence izleriyle dolu. Kırık bir kraliyet mühür yadigarını kaldırıp soğuk bir itiraf mırıldanıyor: \"Ben Mira'nın ağabeyiyim! Ashveil'e ihanet etmedim! Vael mührümü işkenceyle aldı — ve fermanı Kael imzaladı!\" Mira yüzü bembeyaz dizlerinin üzerine çöküyor. Kırık bir müttefik kazandık... dışarıda savaş boruları yankılanırken!",
        cliffhanger: "Mira'nın ağabeyi hain değil — işkence altında esirmiş! Ama dışarıda kuşatma boruları çalıyor!",
        questions: [
          { q: "Zindandaki tutsak kim çıkıyor?", options: ["Kael", "Mira'nın kayıp ağabeyi", "Toma"], answer: 1 },
          { q: "Ashveil fermanını gerçekte kim imzaladı?", options: ["Kael", "Mira", "Demirci"], answer: 0 }
        ]
      }
    }),

    // ===================== A2 SET 13 (961–990): Gece Pususu =====================
    makePlayableSet({
      id: "a2-s13",
      order: 13,
      title: "Set 13: Gece Pususu",
      theme: "Çemberde sıkışma, ok yağmuru ve kaçış",
      words: [
        ["surround", "kuşatmak", "Killers surround the hall.", "Katiller salonu kuşatıyor."],
        ["encircle", "çembere almak", "Fiends encircle us!", "İblisler bizi çembere alıyor!"],
        ["volley", "yaylım ateşi", "A dark arrow volley.", "Karanlık ok yağmuru."],
        ["barricade", "barikat kurmak", "Barricade the iron door.", "Demir kapıya barikat kur."],
        ["wedge", "kama / sıkıştırmak", "Wedge the broken gate.", "Kırık kapıyı sıkıştır."],
        ["shove", "sertçe itmek", "Shove rubble at the door.", "Kapıya moloz it."],
        ["breach", "yarık / gedik", "Plug the wall breach!", "Duvar gediğini kapat!"],
        ["flank", "yan kanat", "Guard our left flank!", "Sol kanadımızı koru!"],
        ["rear", "arka taraf", "Cover the rear fast!", "Arkayı hızlı koru!"],
        ["rally", "toparlanmak", "Rally behind the wall!", "Duvarın ardında toparlan!"],
        ["signalhorn", "savaş borusu", "A cold signalhorn blows.", "Soğuk savaş borusu çalıyor."],
        ["crossfire", "çapraz ateş", "Caught in dark crossfire.", "Karanlık çapraz ateşte."],
        ["vaultover", "üzerinden atlamak", "Vaultover the low wall.", "Alçak duvardan atla."],
        ["duck", "eğilmek", "Duck! Arrows fly!", "Eğil! Oklar uçuyor!"],
        ["parry", "savuşturmak", "Parry the heavy steel!", "Ağır çeliği savuştur!"],
        ["counter", "karşı saldırı", "Fast deadly counter!", "Hızlı ölümcül karşı saldırı!"],
        ["recoil", "geri tepmek", "Steel makes him recoil.", "Çelik onu geri teptiriyor."],
        ["stagger", "sendelemek", "He starts to stagger.", "Sendelemeye başlıyor."],
        ["disarm", "silahsız bırakmak", "Disarm the dark scout!", "Karanlık izciyi silahsız bırak!"],
        ["momentum", "ivme / hız", "Use fast momentum.", "Hızlı ivme kullan."],
        ["shatterwall", "duvar kırma", "One hit shatterwall.", "Tek darbe duvar kırma."],
        ["smokecloud", "duman bulutu", "Throw a smokecloud!", "Duman bulutu at!"],
        ["scramble", "tırmanarak kaçmak", "Scramble up the rubble.", "Molozdan tırmanarak kaç."],
        ["corner", "köşeye sıkışmak", "Do not get cornered.", "Köşeye sıkışma."],
        ["breakout", "çemberden çıkış", "Lead a fast breakout!", "Hızlı çıkışa öncülük et!"],
        ["evade", "sıyrılmak", "Evade the dark spear.", "Karanlık mızraktan sıyrıl."],
        ["dreadhorn", "korku borusu", "The dreadhorn roars.", "Korku borusu kükrüyor."],
        ["onslaught", "amansız saldırı", "Stop the onslaught!", "Amansız saldırıyı durdur!"],
        ["grit", "dişini sıkmak / irade", "Hold with iron grit.", "Demir iradeyle dayan."],
        ["surviveit", "bundan sağ çıkmak", "We must surviveit.", "Bundan sağ çıkmalıyız."]
      ],
      sentences: [
        ["Dreadhorn blows as killers surround us.", "Korku borusu çalarken katiller bizi kuşatıyor."],
        ["Duck! A dark arrow volley hits the arch.", "Eğil! Karanlık ok yağmuru kemere çarpıyor."],
        ["Barricade the breach with heavy rubble.", "Gediğe ağır molozla barikat kur."],
        ["Guard the left flank and the rear!", "Sol kanadı ve arkayı koru!"],
        ["I parry steel and strike a counter.", "Çeliği savuşturup karşı saldırı vuruyorum."],
        ["Disarm the spy and make him stagger.", "Casusu silahsız bırakıp sendelet."],
        ["Throw a smokecloud to evade crossfire!", "Çapraz ateşten sıyrılmak için duman bulutu at!"],
        ["Scramble fast and lead the breakout!", "Hızlı tırman ve çemberden çıkışa öncülük et!"],
        ["Hold with iron grit in the onslaught.", "Amansız saldırıya karşı demir iradeyle dayan."],
        ["Vaultover the wall to surviveit!", "Sağ çıkmak için duvardan atla!"]
      ],
      story: {
        title: "A2 Bölüm 13: Çapraz Ateş",
        image: "assets/a2-s13.jpg",
        en: "The dreadhorn roars! Dark hunters encircle the dungeon exit. Arrow volley hits the marble! \"Duck!\" I shove Mira's brother behind a pillar and barricade the breach. Steel crashes as I parry and counter, disarming a hunter. We are outnumbered in dark crossfire! \"Smokecloud!\" Mira throws ash smoke into the hall. Holding iron grit, we vaultover the rubble for a fast breakout — but a small arrow hits Mira's shoulder!",
        tr: "Korku borusu kükrüyor! Karanlık avcılar zindan çıkışını çembere alıyor. Ok yağmuru mermere çarpıyor! \"Eğil!\" Mira'nın ağabeyini sütunun arkasına itip gediğe barikat kuruyorum. Savuşturup karşı saldırı vururken çelik çarpışıyor, bir avcıyı silahsız bırakıyorum. Acımasız çapraz ateşte sayıca azız! \"Duman bulutu!\" Mira salona kül dumanı fırlatıyor. Demir iradeyle umutsuz bir çıkış için molozdan atlıyoruz — ama zehirli bir ok Mira'nın omzuna saplanıyor!",
        cliffhanger: "Çemberden sıyrılırken zehirli bir ok Mira'nın omzuna saplanıyor!",
        questions: [
          { q: "Mira çıkış açmak için salona ne fırlatıyor?", options: ["Duman bulutu / kül dumanı", "Taş", "Mum"], answer: 0 },
          { q: "Bölüm sonunda kime zehirli ok saplanıyor?", options: ["Ren'e", "Mira'nın omzuna", "Ağabeyine"], answer: 1 }
        ]
      }
    }),

    // ===================== A2 SET 14 (991–1020): Zehir ve Yara =====================
    makePlayableSet({
      id: "a2-s14",
      order: 14,
      title: "Set 14: Zehir ve Bedel",
      theme: "Zehirlenme, şifa arayışı ve ağır fedakarlık",
      words: [
        ["poison", "zehir", "Black poison spreads.", "Siyah zehir yayılıyor."],
        ["venom", "zehir (hayvan/iblis)", "Fiend venom burns.", "İblis zehri yakıyor."],
        ["antidote", "panzehir", "Find the red antidote!", "Kırmızı panzehiri bul!"],
        ["herb", "şifalı ot", "A rare silver herb.", "Nadir gümüş ot."],
        ["bandage", "bandaj / sargı", "Tie the wet bandage.", "Islak sargıyı bağla."],
        ["clothwrap", "bez sargı", "Wrap the clothwrap tight.", "Bez sargıyı sıkı sar."],
        ["dart", "ok / iğne", "A thin poison dart.", "İnce zehirli ok."],
        ["extract", "çıkarmak", "Extract the blade tip.", "Bıçak ucunu çıkar."],
        ["sting", "yakmak / acıtmak", "Cold venom stings hard.", "Soğuk zehir sert yakıyor."],
        ["swollen", "şişmiş", "A swollen dark wound.", "Şişmiş koyu yara."],
        ["palewhite", "bembeyaz", "Her lips turn palewhite.", "Dudakları bembeyaz oluyor."],
        ["unconscious", "bilinçsiz", "She falls unconscious.", "Bilinçsiz düşüyor."],
        ["pulseweak", "zayıf nabız", "Pulseweak and fading.", "Nabız zayıf ve sönüyor."],
        ["clutch", "sıkıca tutmak", "Clutch her cold hand.", "Soğuk elini sıkı tut."],
        ["stitch", "dikiş atmak", "Stitch the deep cut.", "Derin kesiği dik."],
        ["grind", "ezmek / öğütmek", "Grind the silver herb.", "Gümüş otu ez."],
        ["brew", "demlemek / kaynatmak", "Brew bitter antidote.", "Acı panzehir kaynat."],
        ["sip", "yudumlamak", "Take one slow sip.", "Yavaş bir yudum al."],
        ["recover", "iyileşmek", "Will she recover?", "İyileşecek mi?"],
        ["linger", "sürmek / kalmak", "Pain lingers long.", "Acı uzun sürüyor."],
        ["weakness", "zayıflık", "Fight the weakness.", "Zayıflıkla savaş."],
        ["delirium", "hezeyan", "Dark fever delirium.", "Karanlık ateş hezeyanı."],
        ["mourn", "yas tutmak", "No time to mourn.", "Yas tutacak zaman yok."],
        ["refuse", "reddetmek", "Refuse to lose her.", "Onu kaybetmeyi reddet."],
        ["cost", "bedel", "Pay any dark cost.", "Her karanlık bedeli öde."],
        ["drain", "tüketmek", "The cure drains blood.", "Çare kanı tüketiyor."],
        ["pulseback", "nabzın dönmesi", "A faint pulseback!", "Zayıf bir nabız dönüşü!"],
        ["exhausted", "bitkin", "Exhausted but alive.", "Bitkin ama hayatta."],
        ["scarred", "yara izli", "A scarred dark mark.", "Yara izli koyu iz."],
        ["owed", "borçlu", "A life now owed.", "Artık borçlu bir hayat."]
      ],
      sentences: [
        ["Extract the poison dart before venom spreads.", "Zehir yayılmadan zehirli oku çıkar."],
        ["Her face turns palewhite and unconscious.", "Yüzü bembeyaz olup bilincini kaybediyor."],
        ["Pulseweak! We must brew the antidote fast.", "Nabız zayıf! Panzehiri hızlı kaynatmalıyız."],
        ["Grind the silver herb and tie the bandage.", "Gümüş otu ez ve bandajı bağla."],
        ["The dark wound is swollen and stings.", "Karanlık yara şişmiş ve yakıyor."],
        ["I refuse to lose her to this venom.", "Onu bu zehire kaybetmeyi reddediyorum."],
        ["The blood brew drains my power.", "Kan çaresi kendi gücümü tüketiyor."],
        ["One slow sip brings a pulseback.", "Yavaş bir yudum zayıf nabzı geri getiriyor."],
        ["Exhausted, she opens her scarred eyes.", "Bitkin halde yara izli gözlerini açıyor."],
        ["Every life saved has a dark cost.", "Kurtarılan her canın karanlık bir bedeli var."]
      ],
      story: {
        title: "A2 Bölüm 14: Son Yudum",
        image: "assets/a2-s14.jpg",
        en: "We hide inside a dark cellar. Mira falls unconscious — mouth palewhite, pulseweak! Black venom stings from the dart in her shoulder. I extract the end and tie a tight bandage. No herb antidote works! Her brother whispers: \"Only one thing breaks Vael's venom — cursed blood.\" I cut my scarred hand and drop red fire into the bitter brew. It drains my power cold. One slow sip... pulseback! Mira breathes — but my black veins now climb my neck!",
        tr: "Karanlık bir mahzene saklanıyoruz. Mira bilincini kaybediyor — dudakları bembeyaz, nabzı zayıf! Siyah zehir omzundaki oktan yakarak yayılıyor. Ucu çıkarıp sıkı bir bandaj bağlıyorum. Hiçbir ot panzehir etki etmiyor! Ağabeyi fısıldıyor: \"Vael'in zehrini tek bir şey kırar — lanetli kan.\" Yara izli avucumu kesip acı karışıma kırmızı ateş damlatıyorum. Gücümü buz gibi tüketiyor. Yavaş bir yudum... zayıf bir nabız dönüşü! Mira nefes alıyor — ama siyah damarlarım artık boynuma tırmanıyor!",
        cliffhanger: "Mira kurtuldu — ama kanını verdiği için lanetli siyah damarlar Ren'in boynuna tırmanıyor!",
        questions: [
          { q: "Vael'in zehrini kıran tek şey nedir?", options: ["Soğuk su", "Ren'in lanetli kanı", "Altın sikke"], answer: 1 },
          { q: "Bunun Ren üzerindeki bedeli nedir?", options: ["Siyah damarlar boynuna tırmanıyor", "Kılıcı kırılıyor", "Uyuyor"], answer: 0 }
        ]
      }
    }),

    // ===================== A2 SET 15 (1021–1050): Demir Kardeşliği =====================
    makePlayableSet({
      id: "a2-s15",
      order: 15,
      title: "Set 15: Demir Kardeşliği",
      theme: "Ağır ittifak, yeni plan ve yaklaşan kuşatma",
      words: [
        ["pact", "anlaşma / pakt", "Seal a bloody pact.", "Kanlı bir anlaşma mühürle."],
        ["faction", "fraksiyon / grup", "A rogue iron faction.", "Asi demir grubu."],
        ["rebel", "asi", "Armed rebels gather.", "Silahlı asiler toplanıyor."],
        ["outcast", "dışlanmış", "A band of outcasts.", "Dışlanmışlar grubu."],
        ["council", "konsey", "A grim war council.", "Kasvetli savaş konseyi."],
        ["plan", "plan", "One final grim plan.", "Son kasvetli bir plan."],
        ["strategy", "strateji", "Cold brutal strategy.", "Soğuk acımasız strateji."],
        ["targetgate", "hedef kapı", "Strike the targetgate.", "Hedef kapıya vur."],
        ["supplies", "ikmal / erzak", "Share scarce supplies.", "Az erzağı paylaş."],
        ["armament", "teçhizat", "Check every armament.", "Her teçhizatı kontrol et."],
        ["reinforce", "takviye etmek", "Reinforce the north wall.", "Kuzey duvarını takviye et."],
        ["mobilize", "seferber etmek", "Mobilize the rebels.", "Asileri seferber et."],
        ["unite", "birleşmek", "Unite or die alone.", "Birleş ya da yalnız öl."],
        ["truce", "ateşkes", "A fragile cold truce.", "Kırılgan soğuk ateşkes."],
        ["swearoath", "yemin etmek", "Swearoath in ash.", "Külde yemin et."],
        ["vow", "yemin / ant", "A grim silent vow.", "Kasvetli sessiz ant."],
        ["standby", "hazırda beklemek", "Standby at the gate.", "Kapıda hazırda bekle."],
        ["marchout", "sefere çıkmak", "Marchout at midnight.", "Gece yarısı sefere çık."],
        ["strikeplan", "saldırı planı", "Lock the strikeplan.", "Saldırı planını kilitle."],
        ["risky", "riskli", "A risky night raid.", "Riskli gece baskını."],
        ["desperate", "umutsuz / gözü kara", "A desperate last move.", "Umutsuz son hamle."],
        ["unyielding", "boyun eğmez", "Unyielding iron will.", "Boyun eğmez demir irade."],
        ["determined", "kararlı", "Cold determined eyes.", "Soğuk kararlı gözler."],
        ["resolveall", "tam kararlılık", "Move with resolveall.", "Tam kararlılıkla ilerle."],
        ["warhorn", "savaş borusu", "The warhorn sounds.", "Savaş borusu çalıyor."],
        ["bannerup", "sancak çekmek", "Raise the bannerup.", "Sancağı çek."],
        ["marchon", "ilerlemeye devam", "Marchon into dark.", "Karanlığa doğru ilerle."],
        ["edgewar", "savaş eşiği", "At the edgewar now.", "Artık savaş eşiğindeyiz."],
        ["countdownnow", "son saniyeler", "Countdownnow begins.", "Son saniyeler başlıyor."],
        ["riseup", "ayağa kalkmak", "Outcasts riseup now!", "Dışlanmışlar ayağa kalkıyor!"]
      ],
      sentences: [
        ["Rebels and outcasts meet in a grim council.", "Asiler ve dışlanmışlar kasvetli konseyde buluşuyor."],
        ["Seal a dark pact — unite or die alone.", "Kanlı bir anlaşma mühürle — birleş ya da yalnız öl."],
        ["Hold every armament and share supplies.", "Her teçhizatı kontrol et ve az erzağı paylaş."],
        ["A cold truce leads to a risky strategy.", "Kırılgan bir ateşkes riskli bir stratejiye götürüyor."],
        ["Lock the strikeplan for the targetgate.", "Hedef kapı için saldırı planını kilitle."],
        ["Unyielding eyes swearoath in cold ash.", "Boyun eğmez gözler soğuk külde yemin ediyor."],
        ["Reinforce the wall before warhorn sounds.", "Savaş borusu çalmadan hattı takviye et."],
        ["A desperate faction is ready to marchout.", "Gözü kara bir grup sefere çıkmaya hazırlanıyor."],
        ["We stand at the edgewar with iron vow.", "Demir yeminle savaş eşiğindeyiz."],
        ["Outcasts riseup as countdownnow begins!", "Son saniyeler başlarken dışlanmışlar ayağa kalkıyor!"]
      ],
      story: {
        title: "A2 Bölüm 15: Kül Paktı",
        image: "assets/a2-s15.jpg",
        en: "Exhausted, Mira opens her eyes and stands in our grim council. A faction of armed rebels and outcasts waits in the shadows — men who survived Kael's hunts. \"Unite or die alone!\" I speak coldly, hiding the black veins at my neck. We seal a blood pact and lock the risky strikeplan: take back Blackwall's targetgate before dawn! As the warhorn sounds, a scout shouts from the wall — Kael's banners are marching toward us!",
        tr: "Bitkin haldeki Mira gözlerini açıp kasvetli konseyimize katılıyor. Gölgelerde silahlı asilerden ve dışlanmışlardan oluşan bir grup bekliyor — Kael'in tasfiyelerinden sağ çıkan adamlar. \"Birleşin ya da yalnız ölün!\" diye soğukça konuşuyorum, boynumdaki siyah damarları gizleyerek. Kanlı bir anlaşma mühürleyip riskli saldırı planını kilitliyoruz: şafaktan önce Blackwall'ın hedef kapısını geri al! Savaş borusu çalarken bir gözcü duvardan bağırıyor — Kael'in kendi sancakları dosdoğru üzerimize yürüyor!",
        cliffhanger: "Asi ittifakı kurulduğu an Kael'in ordusu doğrudan sığınaklarına saldırıya geçiyor!",
        questions: [
          { q: "Konseyde kimler birleşiyor?", options: ["Asiler ve dışlanmışlar", "Vael ve iblisler", "Sadece çocuklar"], answer: 0 },
          { q: "Bölüm sonunda gözcü ne haber veriyor?", options: ["Yağmur bitti", "Kael'in sancakları üzerlerine yürüyor", "Yemek geldi"], answer: 1 }
        ]
      }
    })
  ];

  const rest = window.LINGUA_A2.sets.filter((s) => s.order <= 10 || s.order > 15);
  window.LINGUA_A2.sets = [...rest.slice(0, 10), ...part3, ...rest.slice(10)];
})();
