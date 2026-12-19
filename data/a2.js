// LinguaAnime — A2: Surların Dışı & Avcılar (601 – 1.500 kelime)
// Set 1–5 (150 benzersiz yeni kelime) TAM OYNANABİLİR | Set 6–30 Tema Planı (Yakında)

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
      return "We see ____ here.";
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

  function makePlayableSet(cfg) {
    const words = makeWords(cfg.words);
    const sentences = cfg.sentences.map(([en, tr]) => ({ en, tr }));
    return {
      id: cfg.id,
      levelId: "A2",
      status: "ready",
      order: cfg.order,
      title: cfg.title,
      range: `Kelime ${600 + (cfg.order - 1) * 30 + 1} – ${600 + cfg.order * 30}`,
      theme: cfg.theme,
      xpReward: 160 + (cfg.order * 10),
      words,
      sentences,
      quiz: makeQuiz(words, sentences),
      story: cfg.story
    };
  }

  const playableSets = [
    // ===================== A2 SET 1 (601–630): Surların Dışı =====================
    makePlayableSet({
      id: "a2-s01",
      order: 1,
      title: "Set 1: Surların Dışı",
      theme: "İlk dış sefer, harabe keşfi ve Vael'in izi",
      words: [
        ["ruin", "harabe / yıkıntı", "Walk through the ruin.", "Harabeden geç."],
        ["outsideworld", "dış dünya", "The outsideworld is dead.", "Dış dünya ölü."],
        ["track", "iz / iz sürmek", "Track the dark blood.", "Karanlık kanın izini sür."],
        ["footprints", "ayak izleri", "Deep footprints in ash.", "Külde derin ayak izleri."],
        ["scout", "izci / gözcü", "Send one fast scout.", "Bir hızlı izci gönder."],
        ["squad", "manga / ekip", "A small iron squad.", "Küçük demir bir manga."],
        ["banner", "sancak", "A burned black banner.", "Yanmış siyah sancak."],
        ["remains", "kalıntılar", "Find the cold remains.", "Soğuk kalıntıları bul."],
        ["evidence", "kanıt", "Keep this blood evidence.", "Bu kan kanıtını sakla."],
        ["survive", "hayatta kalmak", "Survive until dawn.", "Şafağa kadar sağ kal."],
        ["scavenge", "aramak / yağmalamak", "Scavenge old steel.", "Eski çelik topla."],
        ["march", "yürümek (askeri)", "March toward Eldor.", "Eldor'a doğru yürü."],
        ["signal", "işaret / sinyal", "Wait for the signal.", "İşareti bekle."],
        ["flare", "işaret fişeği", "Fire a red flare!", "Kırmızı işaret fişeği at!"],
        ["skyline", "ufuk çizgisi", "Smoke on the skyline.", "Ufukta duman."],
        ["wasteland", "çorak toprak", "A cold gray wasteland.", "Soğuk gri çorak toprak."],
        ["crater", "krater / çukur", "A deep dark crater.", "Derin karanlık krater."],
        ["fog", "yoğun sis", "Cold fog hides steel.", "Soğuk sis çeliği gizler."],
        ["rust", "pas", "Red rust on iron.", "Demirde kırmızı pas."],
        ["shattered", "parçalanmış", "A shattered stone gate.", "Parçalanmış taş kapı."],
        ["abandoned", "terk edilmiş", "An abandoned tower.", "Terk edilmiş kule."],
        ["silentwalk", "sessiz yürüyüş", "Keep a silentwalk.", "Sessiz yürüyüşte kal."],
        ["alert", "tetikte / uyarı", "Stay alert now.", "Şimdi tetikte kal."],
        ["patrol", "devriye", "A night patrol.", "Gece devriyesi."],
        ["ambush", "pusu", "Watch for ambush!", "Pusuya dikkat et!"],
        ["trap", "tuzak", "A steel floor trap.", "Zemin çelik tuzağı."],
        ["caution", "dikkat / temkin", "Move with caution.", "Temkinle hareket et."],
        ["clue", "ipucu", "One dark clue left.", "Tek karanlık ipucu kaldı."],
        ["northwind", "kuzey rüzgarı", "Cold northwind blows.", "Soğuk kuzey rüzgarı eser."],
        ["exile", "sürgün", "We live in exile.", "Sürgünde yaşıyoruz."]
      ],
      sentences: [
        ["We live in exile past the shattered gate.", "Parçalanmış kapının ötesinde sürgünde yaşıyoruz."],
        ["Stay alert — watch for an ambush in the fog.", "Tetikte kal — siste pusu kolla."],
        ["Follow the deep footprints in the wasteland.", "Çorak topraktaki derin ayak izlerini takip et."],
        ["A burned banner shows the abandoned tower.", "Yanmış bir sancak terk edilmiş kuleyi gösteriyor."],
        ["Find one clue before the patrol arrives.", "Devriye gelmeden önce tek bir ipucu bul."],
        ["Keep cold rust iron for the squad.", "Manga için paslı demir sakla."],
        ["Wait for the red flare signal.", "Kırmızı işaret fişeği sinyalini bekle."],
        ["Move with caution near a dark trap.", "Karanlık bir tuzağın yanında temkinle hareket et."],
        ["We march through cold northwind and ruin.", "Soğuk kuzey rüzgarı ve harabelerden yürüyoruz."],
        ["This evidence shows we must survive.", "Bu kanıt sağ kalmamız gerektiğini gösteriyor."]
      ],
      story: {
        title: "A2 Bölüm 1: Sürgün",
        image: "assets/a2-s01.jpg",
        en: "Three days after Vael's warning, Mira and I march into the wasteland in exile. Behind us, Blackwall hunts our name. Cold northwind blows through a shattered ruin. In thick fog, I track deep footprints toward an abandoned tower. \"Caution,\" Mira says. \"Ambush.\" She stops near a steel trap covered in rust! Then I find one dark clue near a burned banner: a black ring with Vael's royal seal — and fresh blood toward Eldor!",
        tr: "Vael'in uyarısından üç gün sonra Mira ve ben sürgün olarak çorak toprağa yürüyoruz. Arkamızda Blackwall adımızı avlıyor. Soğuk kuzey rüzgarı parçalanmış bir harabenin içinden esiyor. Yoğun siste terk edilmiş bir kuleye giden derin ayak izlerini takip ediyorum. \"Dikkat,\" diyor Mira. \"Pusu.\" Paslı bir çelik tuzağın yanında duruyor! Sonra yanmış bir sancağın yanında karanlık bir ipucu buluyorum: Vael'in kraliyet mührünü taşıyan siyah bir yüzük — ve doğrudan kuzeye, Eldor'a işaret eden taze kan!",
        cliffhanger: "Terk edilmiş kulede Vael'in mühürlü yüzüğü ve Eldor'a giden taze kan izi var!",
        questions: [
          { q: "Ren ve Mira sürgünde nereye doğru yürüyor?", options: ["Blackwall'a", "Çorak toprağa ve kuzeye", "Ashveil'e"], answer: 1 },
          { q: "Ren yanmış sancağın yanında ne buluyor?", options: ["Sıcak ekmek", "Vael'in mührünü taşıyan siyah bir yüzük", "Kırık kalkan"], answer: 1 }
        ]
      }
    }),

    // ===================== A2 SET 2 (631–660): Sessiz Cesetler =====================
    makePlayableSet({
      id: "a2-s02",
      order: 2,
      title: "Set 2: Sessiz Cesetler",
      theme: "Kayıp keşif mangası ve korkunç iz",
      words: [
        ["missing", "kayıp", "The squad is missing.", "Manga kayıp."],
        ["casualty", "kayıp / zayiat", "Every casualty hurts.", "Her kayıp acıtır."],
        ["slaughter", "katliam", "A grim silent slaughter.", "Kasvetli sessiz katliam."],
        ["witness", "tanık", "No witness left alive.", "Sağ kalan tanık yok."],
        ["freezeover", "buz tutmak", "Blood starts to freezeover.", "Kan donmaya başlıyor."],
        ["torn", "yırtılmış", "A torn black cloak.", "Yırtılmış siyah pelerin."],
        ["shatter", "paramparça etmek", "Shatter the iron door.", "Demir kapıyı parçala."],
        ["drag", "sürüklemek", "Drag him into shadow.", "Onu gölgeye sürükle."],
        ["trail", "iz / patika", "A fresh blood trail.", "Taze kan izi."],
        ["stain", "leke", "A dark red stain.", "Koyu kırmızı leke."],
        ["silence", "sessizlik", "Cold dead silence.", "Soğuk ölü sessizlik."],
        ["horror", "dehşet", "Eyes full of horror.", "Dehşet dolu gözler."],
        ["dread", "korku / endişe", "A cold dread rises.", "Soğuk bir endişe yükseliyor."],
        ["kneel", "diz çökmek", "Kneel beside the body.", "Cesedin yanında diz çök."],
        ["identify", "kimliğini tespit etmek", "Identify the dead man.", "Ölü adamı tanı."],
        ["crest", "arma / nişan", "Blackwall's iron crest.", "Blackwall'ın demir arması."],
        ["tag", "künye", "Take his steel tag.", "Çelik künyesini al."],
        ["fallenman", "düşmüş asker", "Honor the fallenman.", "Düşmüş askeri an."],
        ["report", "rapor", "No report came back.", "Hiç rapor dönmedi."],
        ["orders", "emirler", "Kael's brutal orders.", "Kael'in acımasız emirleri."],
        ["execute", "infaz etmek", "Orders to execute.", "İnfaz emirleri."],
        ["merciless", "merhametsiz", "A merciless killer.", "Merhametsiz bir katil."],
        ["coldblood", "soğukkanlılıkla", "Killed in coldblood.", "Soğukkanlılıkla öldürüldü."],
        ["doubt", "şüphe", "Cold doubt grows.", "Soğuk şüphe büyüyor."],
        ["blame", "suçlamak", "Do not blame yourself.", "Kendini suçlama."],
        ["guilt", "suçluluk", "Heavy cold guilt.", "Ağır soğuk suçluluk."],
        ["bury", "gömmek", "No time to bury.", "Gömmeye zaman yok."],
        ["swear", "yemin etmek", "Swear on cold steel.", "Soğuk çeliğe yemin et."],
        ["vengeance", "intikam", "Live for vengeance.", "İntikam için yaşa."],
        ["prey", "av", "We are the prey.", "Biz avız."]
      ],
      sentences: [
        ["The missing patrol left a red blood trail.", "Kayıp devriye kırmızı bir kan izi bıraktı."],
        ["No witness survived the cold slaughter.", "Soğuk katliamdan hiç tanık sağ çıkmadı."],
        ["I kneel and take the fallenman's steel tag.", "Diz çöküp düşmüş askerin çelik künyesini alıyorum."],
        ["A torn crest lies near the dark stain.", "Yırtık bir arma koyu lekenin yanında duruyor."],
        ["No report came back from this silence.", "Bu sessizlikten hiç rapor dönmedi."],
        ["Kael sends merciless orders to execute us.", "Kael bizi infaz etmek için merhametsiz emirler verdi."],
        ["Heavy guilt and cold doubt grow fast.", "Ağır suçluluk ve soğuk şüphe hızla büyüyor."],
        ["No time to bury the dead tonight.", "Bu gece ölüleri gömmeye zaman yok."],
        ["Swear vengeance on cold black steel.", "Soğuk kara çeliğe intikam yemini et."],
        ["The killer hunts us as prey.", "Katil bizi av olarak kovalıyor."]
      ],
      story: {
        title: "A2 Bölüm 2: İnfaz Emri",
        image: "assets/a2-s02.jpg",
        en: "Dead silence is in the ruined tower. Three missing scouts lie in a dark blood trail — killed in coldblood. I kneel and take one steel tag. Not fiend claws... clean steel cuts! Mira pulls a paper from the fallenman's coat. Her eyes open in horror. \"Kael's orders!\" she whispers. A merciless sign to execute Ren — and leave no witness! No fiends killed this squad. Dark hunters are right behind us as prey!",
        tr: "Ölü sessizlik yıkık kuleyi dolduruyor. Kayıp üç izci koyu bir kan izinin içinde yatıyor — soğukkanlılıkla öldürülmüşler. Diz çöküp bir çelik künye alıyorum. İblis izi değil... temiz çelik kesikleri! Mira düşmüş askerin ceketinden bir kağıt çekiyor. Gözleri dehşetle büyüyor. \"Kael'in emirleri!\" diye fısıldıyor. Ren'i infaz etmek — ve tek bir tanık bırakmamak için merhametsiz bir emir! Bu mangayı iblisler öldürmedi. İnsan avcılar tam arkamızda!",
        cliffhanger: "Kayıp mangayı iblisler değil, Kael'in infaz emrini taşıyan insan avcılar öldürmüş!",
        questions: [
          { q: "Kayıp üç izciyi kim öldürmüş?", options: ["İblisler", "Temiz çelik kullanan insan avcılar", "Fırtına"], answer: 1 },
          { q: "Kael'in kağıttaki emri nedir?", options: ["Ren'i infaz edin, tanık bırakmayın", "Geri dönün", "Yemek paylaşın"], answer: 0 }
        ]
      }
    }),

    // ===================== A2 SET 3 (661–690): Demirci Mahzeni =====================
    makePlayableSet({
      id: "a2-s03",
      order: 3,
      title: "Set 3: Demirci Mahzeni",
      theme: "Silah onarımı, çelik ve karanlık anlaşma",
      words: [
        ["forge", "ocak / demirci", "A hidden iron forge.", "Gizli demir ocağı."],
        ["anvil", "örs", "Steel hits the anvil.", "Çelik örse vuruyor."],
        ["blacksmith", "demirci", "An old blind blacksmith.", "Yaşlı kör bir demirci."],
        ["cellar", "mahzen", "Down in the dark cellar.", "Karanlık mahzende."],
        ["sharpen", "bilemek", "Sharpen your cold blade.", "Soğuk kılıcını bile."],
        ["temper", "sertleştirmek (çelik)", "Temper black iron.", "Kara demiri sertleştir."],
        ["meltdown", "eritmek", "Meltdown old steel.", "Eski çeliği erit."],
        ["metal", "metal", "Cold dark metal.", "Soğuk karanlık metal."],
        ["weapon", "silah", "A deadly new weapon.", "Ölümcül yeni silah."],
        ["dagger", "hançer", "A hidden silver dagger.", "Gizli gümüş hançer."],
        ["sheath", "kın", "Pull from the sheath.", "Kınından çek."],
        ["hilt", "kabza", "Wrap the iron hilt.", "Demir kabzayı sar."],
        ["edge", "keskin ağız", "A razor fine edge.", "Jilet gibi keskin ağız."],
        ["handle", "tutacak / başa çıkmak", "Handle the weight.", "Ağırlığı kaldır."],
        ["repair", "onarmak", "Repair the torn armor.", "Yırtık zırhı onar."],
        ["supply", "erzak / tedarik", "Low weapon supply.", "Düşük silah stoğu."],
        ["bargain", "pazarlık / anlaşma", "A dangerous bargain.", "Tehlikeli bir anlaşma."],
        ["price", "bedel / fiyat", "Pay a heavy price.", "Ağır bir bedel öde."],
        ["debt", "borç", "A blood debt stays.", "Kan borcu kalır."],
        ["trade", "takas", "No fair trade here.", "Burada adil takas yok."],
        ["coal", "kömür", "Black hot coal.", "Kara sıcak kömür."],
        ["glowheat", "kor ısı", "Bright glowheat burns.", "Parlak kor ısı yanıyor."],
        ["furnace", "fırın / ocak", "The red furnace roars.", "Kırmızı fırın kükrüyor."],
        ["soot", "is / kurum", "Thick black soot.", "Kalın siyah is."],
        ["sweat", "ter", "Cold sweat on skin.", "Tende soğuk ter."],
        ["grip", "kavrayış", "Tighten your grip.", "Kavrayışını sık."],
        ["swing", "savurmak", "Swing the blade fast!", "Kılıcı hızlı savur!"],
        ["balance", "denge", "Find blade balance.", "Kılıç dengesini bul."],
        ["worth", "değer", "Worth the heavy risk.", "Ağır riske değer."],
        ["unbreakable", "kırılmaz", "An unbreakable edge.", "Kırılmaz bir keskin ağız."]
      ],
      sentences: [
        ["We climb down into a dark cellar forge.", "Karanlık bir mahzen ocağına iniyoruz."],
        ["An old blacksmith sharpens my steel edge.", "Yaşlı bir demirci çelik ağzımı biliyor."],
        ["Red coal and furnace glowheat are in the soot air.", "Kırmızı kömür ve fırın ısısı isli havayı dolduruyor."],
        ["He repairs our armor and crafts a dagger.", "Zırhımızı onarıp bir hançer dövüyor."],
        ["Hold tight to the iron hilt.", "Demir kabzadaki kavrayışını sık."],
        ["Swing the weapon to feel its balance.", "Dengesini hissetmek için silahı savur."],
        ["Every bargain has a heavy blood price.", "Her anlaşmanın ağır bir kan bedeli vardır."],
        ["This unbreakable blade is worth the debt.", "Bu kırılmaz kılıç borca değer."],
        ["Pull the cold metal from its sheath.", "Soğuk metali kınından çek."],
        ["Low supply forces a hard trade.", "Düşük tedarik riskli bir takasa zorluyor."]
      ],
      story: {
        title: "A2 Bölüm 3: Kırılmaz Çelik",
        image: "assets/a2-s03.jpg",
        en: "Below the ruins burns a secret furnace. A dark blacksmith hits hot metal on an anvil. Soot and sweat cover his face. \"Your blade cannot kill Vael's iron,\" he says. He tempers my sword with black coal and my cursed blood! Sparks glow red. When I swing the weapon, the balance is unbreakable! \"One bargain,\" the blacksmith whispers as he sheaths a hidden dagger. \"Pay this price: tell me why Kael killed my boy at the north gate!\"",
        tr: "Harabelerin altında gizli bir fırın yanıyor. Yara izli bir demirci sıcak metali örse vuruyor. İs ve ter yüzünü kaplıyor. \"Kılıcın Vael'in demirini kesemez,\" diye uyarıyor. Kılıcımı kara kömür ve kendi lanetli kanımla sertleştiriyor! Kıvılcımlar kırmızı parlıyor. Silahı savurduğumda denge kırılmaz oluyor! \"Tek bir anlaşma,\" diye fısıldıyor demirci gizli bir hançeri kınına koyarken. \"Bedelini öde: bana Kael'in oğlumu kuzey kapısında neden öldürdüğünü söyle!\"",
        cliffhanger: "Demircinin yeni silahı için istediği bedel: Kael'in kendi oğlunu neden öldürdüğünü öğrenmek!",
        questions: [
          { q: "Demirci Ren'in kılıcını neyle sertleştiriyor?", options: ["Suyla", "Kara kömür ve Ren'in lanetli kanıyla", "Altınla"], answer: 1 },
          { q: "Demirci kılıcın bedeli olarak ne istiyor?", options: ["Kael'in oğlunu neden öldürdüğünü öğrenmek", "Altın sikke", "Bir at"], answer: 0 }
        ]
      }
    }),

    // ===================== A2 SET 4 (691–720): Kara Borsa =====================
    makePlayableSet({
      id: "a2-s04",
      order: 4,
      title: "Set 4: Kara Borsa",
      theme: "Yasak ticaret, casuslar ve rüşvet",
      words: [
        ["alley", "dar sokak", "Meet in the alley.", "Dar sokakta buluş."],
        ["broker", "aracı / simsar", "A shady info broker.", "Karanlık bilgi simsarı."],
        ["bribe", "rüşvet", "Bribe the gate guard.", "Kapı muhafızına rüşvet ver."],
        ["rumor", "söylenti", "A grim dark rumor.", "Kasvetli bir söylenti."],
        ["spy", "casus", "A silent spy watches.", "Sessiz bir casus izliyor."],
        ["informant", "muhbir", "Trust no informant.", "Hiçbir muhbire güvenme."],
        ["wanted", "aranan", "A wanted blood sign.", "Aranan kan işareti."],
        ["reward", "ödül", "High gold reward.", "Yüksek altın ödül."],
        ["poster", "afiş / ilan", "Our face on a poster.", "Afişte bizim yüzümüz."],
        ["crowd", "kalabalık", "Hide in the crowd.", "Kalabalıkta saklan."],
        ["stall", "tezgah", "Pass the dark stall.", "Karanlık tezgahı geç."],
        ["coin", "madeni para", "Drop a silver coin.", "Gümüş para bırak."],
        ["cheat", "hile yapmak", "He tries to cheat.", "Hile yapmaya çalışıyor."],
        ["steal", "çalmak", "Steal the night map.", "Gece haritasını çal."],
        ["whispered", "fısıldanan", "A whispered dark plan.", "Fısıldanan karanlık plan."],
        ["suspicious", "şüpheli", "Too suspicious here.", "Burası fazla şüpheli."],
        ["glare", "ters bakmak", "Cold men glare back.", "Soğuk adamlar ters bakıyor."],
        ["hooded", "kapüşonlu", "A hooded spy turns.", "Kapüşonlu casus dönüyor."],
        ["exit", "çıkış", "Find the back exit.", "Arka çıkışı bul."],
        ["blockade", "barikat", "A steel blockade.", "Çelik barikat."],
        ["curfew", "sokağa çıkma yasağı", "Move before curfew.", "Yasaktan önce hareket et."],
        ["blackmarket", "kara borsa", "Enter the blackmarket.", "Kara borsaya gir."],
        ["fake", "sahte", "A fake royal seal.", "Sahte kraliyet mührü."],
        ["counterfeit", "taklit", "Counterfeit iron tags.", "Taklit demir künyeler."],
        ["sellout", "hain / satıcı", "A dirty sellout.", "Kirli bir hain."],
        ["notice", "fark etmek", "Notice the hidden spy.", "Gizli casusu fark et."],
        ["slipaway", "sıvışmak", "Slipaway into fog.", "Sise doğru sıvış."],
        ["verify", "doğrulamak", "Verify the rumor.", "Söylentiyi doğrula."],
        ["deadline", "son süre", "Midnight deadline.", "Gece yarısı son süre."],
        ["pricey", "pahalı", "Truth is pricey.", "Gerçek pahalıdır."]
      ],
      sentences: [
        ["We enter the blackmarket before curfew.", "Yasaktan önce kara borsaya giriyoruz."],
        ["My face is on a wanted reward poster.", "Yüzüm aranan ödül afişinde."],
        ["Hide in the crowd near the dark stall.", "Karanlık tezgahın yanındaki kalabalıkta saklan."],
        ["Mira drops a coin to bribe the informant.", "Mira muhbire rüşvet vermek için para bırakıyor."],
        ["A hooded spy glares from the alley.", "Kapüşonlu bir casus dar sokaktan ters bakıyor."],
        ["Notice the suspicious fake seal on it.", "Üzerindeki şüpheli sahte mührü fark et."],
        ["Truth is pricey when every sellout cheats.", "Her hain hile yaparken gerçek pahalıdır."],
        ["Slipaway through the narrow back exit!", "Dar arka çıkıştan sıvış!"],
        ["Steel blockade closes before dark deadline.", "Çelik barikat gece yarısı süresinden önce kapanıyor."],
        ["Verify the rumor about Vael's spy.", "Vael'in casusu hakkındaki söylentiyi doğrula."]
      ],
      story: {
        title: "A2 Bölüm 4: Aranan İsim",
        image: "assets/a2-s04.jpg",
        en: "In the blackmarket alley, our faces are on a wanted poster — big gold reward! We hide in the crowd in hooded cloaks. A suspicious broker takes Mira's coin and drops a whispered rumor: \"Kael did not only open the north gate. He sells blood to Vael!\" I freeze. Then I notice a spy behind the stall lifting a steel dagger! \"Blockade at the exit!\" Mira shouts. We slipaway into smoke before curfew bells ring.",
        tr: "Kara borsa sokağında yüzlerimiz aranan afişinde asılı — büyük altın ödül! Kapüşonlu pelerinlerle kalabalıkta saklanıyoruz. Şüpheli bir simsar Mira'nın parasını alıp fısıldanan bir söylenti bırakıyor: \"Kael sadece kuzey kapısını açmadı. Vael'e kan satıyor!\" Donup kalıyorum. Sonra tezgahın arkasında çelik hançer çeken bir casusu fark ediyorum! \"Çıkışta barikat var!\" diye fısıldıyor Mira. Yasak çanları çalmadan dumana karışıp sıvışıyoruz.",
        cliffhanger: "Yeni gerçek: Kael sadece kapıyı açmamış — Vael'e düzenli olarak insan kanı satıyor!",
        questions: [
          { q: "Kara borsa simsarının fısıldadığı söylenti nedir?", options: ["Kael'in Vael'e kan sattığı", "Vael'in öldüğü", "Barış yapıldığı"], answer: 0 },
          { q: "Tezgahın arkasında kim hançer çekiyor?", options: ["Toma", "Gizli bir casus", "Demirci"], answer: 1 }
        ]
      }
    }),

    // ===================== A2 SET 5 (721–750): Şifreli Emir =====================
    makePlayableSet({
      id: "a2-s05",
      order: 5,
      title: "Set 5: Şifreli Emir",
      theme: "İstihbarat, şifre çözme ve hainin adı",
      words: [
        ["cipher", "şifre", "Break the iron cipher.", "Demir şifreyi kır."],
        ["code", "kod", "A secret battle code.", "Gizli savaş kodu."],
        ["scroll", "parşömen", "A blood-stained scroll.", "Kan lekeli parşömen."],
        ["stamp", "mühür / damga", "A crimson wax stamp.", "Kızıl mum mühür."],
        ["wax", "balmumu", "Crack the black wax.", "Siyah mumu kır."],
        ["decode", "çözmek (şifre)", "Decode the grim order.", "Kasvetli emri çöz."],
        ["suspect", "şüpheli", "One cold suspect left.", "Tek soğuk şüpheli kaldı."],
        ["proof", "kanıt", "Solid steel proof.", "Sağlam çelik kanıt."],
        ["convince", "ikna etmek", "Convince the survivors.", "Sağ kalanları ikna et."],
        ["deny", "inkar etmek", "He cannot deny this.", "Bunu inkar edemez."],
        ["admit", "itiraf etmek", "Admit your dark sin.", "Karanlık günahını itiraf et."],
        ["confess", "itiraf etmek", "Make the spy confess.", "Casusu itiraf ettir."],
        ["traitorname", "hainin adı", "Read the traitorname.", "Hainin adını oku."],
        ["target", "hedef", "You are the target.", "Hedef sensin."],
        ["location", "konum", "Find the rift location.", "Yarığın konumunu bul."],
        ["coordinate", "koordinat", "Check the coordinate.", "Koordinatı kontrol et."],
        ["midnight", "gece yarısı", "Strike at midnight.", "Gece yarısı saldır."],
        ["rendezvous", "buluşma noktası", "A trap rendezvous.", "Tuzak buluşma noktası."],
        ["capture", "yakalamak", "Capture the scout alive.", "İzciyi canlı yakala."],
        ["interrogate", "sorgulamak", "Interrogate him cold.", "Onu soğukça sorgula."],
        ["shackles", "kelepçe / zincir", "Lock him in shackles.", "Onu kelepçeye vur."],
        ["cell", "hücre", "A wet stone cell.", "Islak taş hücre."],
        ["reveal", "ortaya çıkarmak", "Reveal the truth.", "Gerçeği ortaya çıkar."],
        ["shocking", "şok edici", "A shocking blood twist.", "Şok edici kanlı sürpriz."],
        ["betrayal", "ihanet", "A cruel cold betrayal.", "Acımasız soğuk ihanet."],
        ["stun", "sersemletmek", "The truth stuns me.", "Gerçek beni sersemletiyor."],
        ["gripfear", "korku sarması", "Gripfear hits hard.", "Korku sertçe sarıyor."],
        ["countdown", "geri sayım", "The final countdown.", "Son geri sayım."],
        ["nextmove", "sonraki hamle", "Plan the nextmove.", "Sonraki hamleyi planla."],
        ["resolve", "kararlılık", "Cold iron resolve.", "Soğuk demir kararlılık."]
      ],
      sentences: [
        ["We capture the hooded spy and lock shackles.", "Kapüşonlu casusu yakalayıp kelepçeye vuruyoruz."],
        ["Crack the black wax stamp on the scroll.", "Parşömendeki siyah mum mührü kır."],
        ["Decode the cipher before midnight countdown.", "Gece yarısı geri sayımından önce şifreyi çöz."],
        ["This proof reveals a shocking cold betrayal.", "Bu kanıt şok edici soğuk bir ihaneti ortaya çıkarıyor."],
        ["He cannot deny it when he must confess.", "İtiraf etmek zorunda kalınca inkar edemez."],
        ["Read the traitorname and the rift location.", "Hainin adını ve yarığın konumunu oku."],
        ["The target is Eldor's last safe gate.", "Hedef Eldor'un son güvenli kapısı."],
        ["We interrogate him in the wet cell.", "Onu ıslak hücrede sorguluyoruz."],
        ["The truth stuns us with cold gripfear.", "Gerçek bizi soğuk korkuyla sersemletiyor."],
        ["Choose the nextmove with iron resolve.", "Sonraki hamleyi demir kararlılıkla planla."]
      ],
      story: {
        title: "A2 Bölüm 5: İkinci İsim",
        image: "assets/a2-s05.jpg",
        en: "We capture the spy alive in a dark cell and break his black wax scroll. By low flame, Mira decodes the cipher: midnight rendezvous at Eldor's gate! The proof stuns me cold. One name stands under Kael's stamp — the traitorname who opened Ashveil's door to fiends. I read it once. Then again. My iron resolve cracks in horror: it is not Kael alone. The second seal is Mira's lost brother!",
        tr: "Casusu karanlık bir hücrede canlı yakalayıp siyah mumlu parşömenini açıyoruz. Kısık alevde Mira şifreyi çözüyor: Eldor kapısında gece yarısı buluşma! Kanıt beni buz kesiyor. Kael'in mührünün altında tek bir isim duruyor — Ashveil'in kapısını iblislere satan hainin adı. Bir kez okuyorum. Sonra bir kez daha. Demir kararlılığım dehşetle çatlıyor: sadece Kael değil. İkinci mühür Mira'nın kendi kayıp ağabeyine ait!",
        cliffhanger: "ŞİFRE ÇÖZÜLDÜ: Ashveil'i satan ikinci isim, Mira'nın kayıp ağabeyi çıktı!",
        questions: [
          { q: "Parşömendeki buluşma ne zaman?", options: ["Şafakta", "Gece yarısı Eldor kapısında", "Dün"], answer: 1 },
          { q: "İkinci mühür kime ait çıkıyor?", options: ["Toma'ya", "Mira'nın kayıp ağabeyine", "Demirciye"], answer: 1 }
        ]
      }
    })
  ];

  const roadmapTitles = [
    [6, "Ölü Vadi", "Sis, pusu ve kayıplar"],
    [7, "Lanetli Nabız", "İblis mührünün yayılması"],
    [8, "Kırık Sancak", "Eski asker ve anılar"],
    [9, "Hain Kokusu", "Şüphe ve sorgu"],
    [10, "Kızıl Kütüphane", "Yasak kayıtlar"],
    [11, "Eldor Harabeleri", "Yıkılmış başkent"],
    [12, "Tahtın Kanı", "Kraliyet sırrı"],
    [13, "Gece Pususu", "Çemberde sıkışma"],
    [14, "Zehir ve Yara", "İyileşme ve bedel"],
    [15, "Demir Kardeşliği", "Ağır ittifak"],
    [16, "Asılı Köprü", "Yükseklik ve kaçış"],
    [17, "İkinci Yarık", "Büyüyen kıyamet"],
    [18, "Mira'nın İntikamı", "Geçmişin gölgesi"],
    [19, "Kanlı Sınav", "Rütbe ve ölüm"],
    [20, "Ölüme Yemin", "Sadakat testi"],
    [21, "Siyah Çelik", "Yeni silah dövümü"],
    [22, "Harap Liman", "Deniz ve kaçakçılar"],
    [23, "Yanmış Gemi", "Suç kanıtı"],
    [24, "Kör Kule", "Gözetleme ve karanlık"],
    [25, "Kan Yağmuru", "Fırtına ve kuşatma"],
    [26, "İkinci Mühür", "Yasak geçit"],
    [27, "Vael'in Gölgesi", "Ölümden kıl payı"],
    [28, "İnfaz Emri", "Ağır karar"],
    [29, "Kael'in Yalanı", "İlk büyük çatlak"],
    [30, "A2 Finali: Demir Kırılır", "Kayıp ve kaçış"]
  ];

  const soonSets = roadmapTitles.map(([order, title, theme]) => ({
    id: `a2-s${String(order).padStart(2, "0")}`,
    levelId: "A2",
    status: "soon",
    order,
    title: `Set ${order}: ${title}`,
    theme
  }));

  window.LINGUA_A2 = {
    levelId: "A2",
    status: "ready",
    targetWords: 900,
    targetSets: 30,
    _helpers: { makePlayableSet },
    sets: [...playableSets, ...soonSets]
  };
})();
