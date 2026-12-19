// LinguaAnime — A2 Part 5: Sets 21–25 (Words 1,201–1,350)
(function () {
  const { makePlayableSet } = window.LINGUA_A2._helpers;

  const part5 = [
    // ===================== A2 SET 21 (1201–1230): Siyah Çelik =====================
    makePlayableSet({
      id: "a2-s21",
      order: 21,
      title: "Set 21: Siyah Çelik",
      theme: "Yeni silah dövümü, rün kazıma ve hazırlık",
      words: [
        ["alloy", "alaşım", "A rare dark alloy.", "Nadir karanlık alaşım."],
        ["obsidian", "obsidyen", "Sharp black obsidian.", "Keskin siyah obsidyen."],
        ["ingot", "külçe", "One cold iron ingot.", "Soğuk demir külçe."],
        ["etch", "kazımak / işlemek", "Etch the crimson rune.", "Kızıl rünü kazı."],
        ["engrave", "oymak", "Engrave dead names.", "Ölü isimleri oy."],
        ["molten", "erimiş", "Molten red iron glows.", "Erimiş kızıl demir parlıyor."],
        ["quench", "su vermek (çelik)", "Quench blade in ash.", "Kılıca külde su ver."],
        ["tongs", "maşa", "Grip the hot tongs.", "Sıcak maşayı kavra."],
        ["bellows", "körük", "Pump the forge bellows.", "Ocak körüğünü pompala."],
        ["sparkshower", "kıvılcım yağmuru", "Bright sparkshower flies.", "Parlak kıvılcım yağmuru."],
        ["jagged", "tırtıklı / keskin", "A jagged black edge.", "Tırtıklı kara ağız."],
        ["weightless", "hafif", "Deadly and weightless.", "Ölümcül ve hafif."],
        ["razor", "jilet", "Razor sharp steel.", "Jilet gibi keskin çelik."],
        ["cleave", "yarmak", "Cleave stone in two.", "Taşı ikiye yar."],
        ["shave", "tıraş etmek / sıyırmak", "Shave dark armor.", "Kara zırhı sıyır."],
        ["brandnew", "yepyeni", "A brandnew war blade.", "Yepyeni savaş kılıcı."],
        ["weaponry", "cephanelik", "Search the weaponry.", "Cephaneliği ara."],
        ["arsenal", "silah deposu", "Open the hidden arsenal.", "Gizli depoyu aç."],
        ["gauntlet", "zırhlı eldiven", "Iron war gauntlet.", "Demir savaş eldiveni."],
        ["greaves", "diz zırhı", "Strap heavy greaves.", "Ağır diz zırhını bağla."],
        ["pauldron", "omuz zırhı", "Scratched steel pauldron.", "Çizik çelik omuz zırhı."],
        ["buckle", "toka", "Lock every belt buckle.", "Her kemer tokasını kilitle."],
        ["strap", "kayış", "Pull the leather strap.", "Deri kayışı çek."],
        ["whetstone", "bileme taşı", "Rub the cold whetstone.", "Soğuk bileme taşını sür."],
        ["polish", "parlatmak", "No time to polish.", "Parlatmaya zaman yok."],
        ["imbue", "işlemek / aşılamak", "Imbue with blood fire.", "Kan ateşiyle işle."],
        ["curseblade", "lanetli kılıç", "Raise the curseblade!", "Lanetli kılıcı kaldır!"],
        ["runeforge", "rün ocağı", "Light the runeforge.", "Rün ocağını yak."],
        ["tempered", "su verilmiş", "Tempered black metal.", "Su verilmiş kara metal."],
        ["readywar", "savaşa hazır", "Stand readywar now.", "Şimdi savaşa hazır dur."]
      ],
      sentences: [
        ["The runeforge burns molten dark alloy.", "Rün ocağı erimiş karanlık alaşım yakıyor."],
        ["Move the bellows and grip hot tongs.", "Körüğü pompala ve sıcak maşayı kavra."],
        ["Etch the crimson rune into obsidian.", "Obsidyene kızıl rünü kazı."],
        ["Quench the tempered jagged razor blade.", "Su verilmiş tırtıklı keskin kılıcı soğut."],
        ["Open the hidden arsenal and weaponry.", "Gizli silah deposunu ve cephaneliği aç."],
        ["Strap the gauntlet, greaves, and pauldron.", "Zırhlı eldiven, diz zırhı ve omuzluğu bağla."],
        ["Imbue the curseblade with dark blood.", "Lanetli kılıca karanlık kan işle."],
        ["One swing can cleave hard iron armor.", "Tek savuruş katı demir zırhı yarabilir."],
        ["Engrave Toma's name on the cold steel.", "Soğuk çeliğe Toma'nın adını oy."],
        ["Lock every buckle and stand readywar.", "Her tokayı kilitle ve savaşa hazır dur."]
      ],
      story: {
        title: "A2 Bölüm 21: Lanetli Dövüm",
        image: "assets/a2-s21.jpg",
        en: "Inside Blackwall's hidden arsenal burns the ancient runeforge. Using dark obsidian alloy and molten steel, we forge a brandnew curseblade! I engrave Toma's name near the hilt, then etch my blood rune down the jagged edge. Sparks shower as the blade quenches in cold ash! It feels weightless and deadly — ready to cleave Vael's dark armor! Tonight, we march readywar toward the water.",
        tr: "Blackwall'ın gizli silah deposunda kadim rün ocağı yanıyor. Karanlık obsidyen alaşım ve erimiş çelikle yepyeni bir lanetli kılıç dövüyoruz! Kabzanın yanına Toma'nın adını oyuyor, tırtıklı ağza kendi kan rünümü kazıyorum. Kılıç soğuk külde su alırken kıvılcımlar saçılıyor! Hafif ama ölümcül hissettiriyor — Vael'in kara zırhını yarmaya hazır! Bu gece savaşa hazır halde limana yürüyoruz.",
        cliffhanger: "Yeni lanetli kılıç dövüldü — ama sıradaki durak olan Harap Liman'da kara bir gemi demirlemiş!",
        questions: [
          { q: "Ren yeni kılıcın kabzasına kimin adını oyuyor?", options: ["Kael'in", "Toma'nın", "Vael'in"], answer: 1 },
          { q: "Kılıca hangi malzemeyle su veriliyor?", options: ["Soğuk külde", "Sıcak suda", "Altında"], answer: 0 }
        ]
      }
    }),

    // ===================== A2 SET 22 (1231–1260): Harap Liman =====================
    makePlayableSet({
      id: "a2-s22",
      order: 22,
      title: "Set 22: Harap Liman",
      theme: "Deniz, sisli iskele, kaçakçılar ve kara gemi",
      words: [
        ["harbor", "liman", "A dead fog harbor.", "Ölü sisli liman."],
        ["dock", "iskele", "Rotten dark docks.", "Çürük karanlık iskeleler."],
        ["pier", "rıhtım", "Walk the cold pier.", "Soğuk rıhtımda yürü."],
        ["ship", "gemi", "A black ghost ship.", "Siyah hayalet gemi."],
        ["hull", "gövde (gemi)", "Burned wooden hull.", "Yanmış ahşap gövde."],
        ["mast", "direk (gemi)", "A snapped black mast.", "Kırık siyah direk."],
        ["sail", "yelken", "Torn crimson sails.", "Yırtık kızıl yelkenler."],
        ["anchoriron", "gemi çapası", "Drop the anchoriron.", "Gemi çapasını bırak."],
        ["tide", "gelgit", "A rising black tide.", "Yükselen kara gelgit."],
        ["sea", "deniz", "Cold endless sea.", "Soğuk sonsuz deniz."],
        ["salt", "tuz", "Bitter sea salt air.", "Acı deniz tuzu havası."],
        ["smuggler", "kaçakçı", "A ruthless smuggler.", "Acımasız kaçakçı."],
        ["cargo", "yük / kargo", "Hidden bloody cargo.", "Gizli kanlı yük."],
        ["crate", "kasa / sandık", "Break the iron crate.", "Demir kasayı kır."],
        ["barrel", "fıçı", "Black oil barrels.", "Siyah yağ fıçıları."],
        ["lanternred", "kırmızı fener", "A dim lanternred.", "Kısık kırmızı fener."],
        ["plankwalk", "iskele tahtası", "Creaking plankwalk.", "Gıcırdayan tahta."],
        ["moor", "demirlemek", "Moor in dark fog.", "Karanlık siste demirle."],
        ["drift", "sürüklenmek", "Dead boats drift by.", "Ölü tekneler sürüklenir."],
        ["splashwave", "dalga çarpışı", "Heavy splashwave.", "Ağır dalga çarpışı."],
        ["crew", "mürettebat", "Silent dead crew.", "Sessiz ölü mürettebat."],
        ["captain", "kaptan", "A scarred ship captain.", "Yara izli gemi kaptanı."],
        ["helm", "dümen", "Blood on the helm.", "Dümende kan."],
        ["chainrail", "zincir korkuluk", "Cold wet chainrail.", "Soğuk ıslak zincir."],
        ["seagull", "martı", "No seagull calls.", "Hiç martı sesi yok."],
        ["brine", "tuzlu su", "Cold stinging brine.", "Soğuk yakan tuzlu su."],
        ["misty", "sisli", "A misty red pier.", "Sisli kırmızı rıhtım."],
        ["blackship", "kara gemi", "Board the blackship!", "Kara gemiye bin!"],
        ["board", "gemiye binmek", "Board silently now.", "Sessizce gemiye bin."],
        ["manifest", "yük listesi", "Steal the manifest.", "Yük listesini çal."]
      ],
      sentences: [
        ["At the dead harbor breaks a wooden dock.", "Ölü limanda ahşap bir iskele çürüyor."],
        ["Bitter sea salt stings in the misty tide.", "Acı deniz tuzu sisli gelgitte yakıyor."],
        ["A blackship moors quietly past the pier.", "Kara bir gemi rıhtımı geçip sessizce demirliyor."],
        ["Smugglers hide dark cargo in iron crates.", "Kaçakçılar kanlı yükü demir kasalarda gizliyor."],
        ["Black barrels stand on the wet hull.", "Siyah yağ fıçıları ıslak gövdeye dizili."],
        ["A silent crew stands near the torn sail.", "Sessiz bir mürettebat yırtık yelkenin yanında duruyor."],
        ["Blood falls over the captain's cold helm.", "Kan kaptanın soğuk dümeninden damlıyor."],
        ["No seagull cries over the deep sea.", "Sonsuz denizde martı sesi yok."],
        ["Board fast and steal the secret manifest.", "Hızlı bin ve gizli yük listesini çal."],
        ["Broken boats drift by the lanternred.", "Kırık tekneler kırmızı fenerin yanından sürükleniyor."]
      ],
      story: {
        title: "A2 Bölüm 22: Hayalet Kargo",
        image: "assets/a2-s22.jpg",
        en: "Thick brine fog hides the broken harbor dock. Under a dark lanternred floats a big blackship with torn crimson sails. No seagull calls. We board silently over the chainrail! The crew is gone — only blood on the helm and a dead captain! Mira breaks open an iron crate holding royal cargo. Not gold. Not steel. It holds ten closed bottles of living red Rift blood — heading to Blackwall!",
        tr: "Yoğun tuz sisi çürük liman iskelesini örtüyor. Kısık kırmızı bir fenerin altında yırtık kızıl yelkenli dev bir kara gemi süzülüyor. Hiç martı sesi yok. Zincir korkuluktan sessizce gemiye biniyoruz! Mürettebat yok — sadece dümende kan ve ölü bir kaptan! Mira kraliyet kargosu işaretli demir kasayı kırıyor. Altın değil. Çelik değil. İçinde yaşayan kırmızı Yarık kanıyla dolu yirmi mühürlü şişe var — doğrudan Blackwall'a gidiyor!",
        cliffhanger: "Kara gemideki kargo altın değil — Blackwall'a giden 20 şişe canlı Yarık kanı!",
        questions: [
          { q: "Gemideki mürettebatın durumu nedir?", options: ["Yemek yiyorlar", "Yok olmuşlar, kaptan ölü", "Uyuyorlar"], answer: 1 },
          { q: "Demir kasadan ne çıkıyor?", options: ["20 şişe canlı kırmızı Yarık kanı", "Eski kılıçlar", "Altın sikke"], answer: 0 }
        ]
      }
    }),

    // ===================== A2 SET 23 (1261–1290): Yanmış Gemi =====================
    makePlayableSet({
      id: "a2-s23",
      order: 23,
      title: "Set 23: Yanmış Gemi",
      theme: "Sabotaj, yangın, su altı patlaması ve kaçış",
      words: [
        ["ignite", "ateşlemek", "Ignite the black oil!", "Kara yağı ateşle!"],
        ["blaze", "alev almak", "The hull starts to blaze.", "Gövde alev alıyor."],
        ["inferno", "cehennem ateşi", "A roaring red inferno.", "Kükreyen kızıl alev denizi."],
        ["crackle", "çıtırdamak", "Dry masts crackle loud.", "Kuru direkler çıtırdıyor."],
        ["explode", "patlamak", "Oil barrels explode!", "Yağ fıçıları patlıyor!"],
        ["blast", "patlama / şok dalgası", "A sudden hot blast.", "Ani sıcak şok dalgası."],
        ["scorchmark", "yanık izi", "A wide dark scorchmark.", "Geniş koyu yanık izi."],
        ["charcoal", "odun kömürü", "Reduced to charcoal.", "Kömüre dönmüş."],
        ["billow", "kabarmak (duman)", "Thick black smoke billows.", "Kara duman kabarıyor."],
        ["embers", "közler", "Floating red embers.", "Uçuşan kırmızı közler."],
        ["collapsebeam", "kiriş çökmesi", "Avoid the collapsebeam.", "Kiriş çökmesinden kaçın."],
        ["scorching", "kavurucu", "Scorching red air.", "Kavurucu kızıl hava."],
        ["drown", "boğulmak", "Do not drown below.", "Aşağıda boğulma."],
        ["submerge", "suya dalmak", "Submerge to escape.", "Kaçmak için suya dal."],
        ["plunge", "dalmak / atlamak", "Plunge into the sea!", "Denize atla!"],
        ["gasping", "nefes nefese", "Gasping through brine.", "Tuzlu suda nefes nefese."],
        ["wreckage", "enkaz", "Floating burned wreckage.", "Yüzen yanık enkaz."],
        ["sinking", "batan", "Leap off the sinking hull.", "Batan gövdeden atla."],
        ["flareup", "parlama", "A sudden fire flareup.", "Ani ateş parlaması."],
        ["arson", "kundaklama", "Bold midnight arson.", "Cesur gece yarısı kundak."],
        ["destroy", "yok etmek", "Destroy all blood cargo.", "Tüm kan kargosunu yok et."],
        ["sabotage", "sabotaj", "Silent deadly sabotage.", "Sessiz ölümcül sabotaj."],
        ["ashcloud", "kül bulutu", "An ashcloud blinds guards.", "Kül bulutu muhafızları kör eder."],
        ["radiate", "yaymak (ısı)", "Red flames radiate heat.", "Kırmızı alevler ısı yayıyor."],
        ["cautionall", "tam dikkat", "Move in cautionall.", "Tam dikkatle ilerle."],
        ["survivorSwim", "yüzerek kurtulma", "Swim clear of blast.", "Patlamadan yüzerek kaç."],
        ["roaringfire", "kükreyen ateş", "A wall of roaringfire.", "Kükreyen ateş duvarı."],
        ["engulf", "yutmak", "Flames engulf the mast.", "Alevler direği yutuyor."],
        ["vanishsea", "denize karışmak", "Vanishsea into mist.", "Siste denize karış."],
        ["witnessburn", "yanışa tanık", "Witnessburn from pier.", "İskeleden yanışa tanık."]
      ],
      sentences: [
        ["We sabotage the cargo and ignite barrels.", "Kargoyu sabote edip kara yağı ateşliyoruz."],
        ["Barrels explode in a scorching hot blast!", "Fıçılar kavurucu sıcak bir patlamada patlıyor!"],
        ["A roaringfire inferno engulfs the mast.", "Kükreyen bir cehennem ateşi direği yutuyor."],
        ["Destroy every bottle before flames crackle.", "Alevler çıtırdamadan her şişeyi yok et."],
        ["Thick black smoke billows into ashcloud.", "Kalın siyah duman kül bulutuna kabarıyor."],
        ["Plunge off the sinking hull into the sea!", "Batan gövdeden denize atla!"],
        ["Submerge low to escape the hot blast.", "Sıcak patlamadan kaçmak için derine dal."],
        ["Do not drown near the burned wreckage.", "Yanık enkazın yanında boğulma."],
        ["Gasping, we reach the pier from brine.", "Nefes nefese tuzlu sudan iskeleye çıkıyoruz."],
        ["We witnessburn the ship to dark charcoal.", "Geminin kara kömüre dönüşünü izliyoruz."]
      ],
      story: {
        title: "A2 Bölüm 23: Alevler İçinde Liman",
        image: "assets/a2-s23.jpg",
        en: "No mercy for Vael's cargo. I throw cursed fire at the black barrels! Sabotage done! The ship explodes in a roaringfire inferno! Flames engulf the mast as a scorching blast throws us off the hull. We plunge deep into cold brine so we do not drown! Gasping, we pull up to the pier and watch the burned wreckage sink into dark ashcloud. Ten bottles of Rift blood — destroyed! But the dock bells ring: a horde comes to the pier!",
        tr: "Vael'in kargosuna merhamet yok. Kara yağ fıçılarına lanetli ateşimi fırlatıyorum! Sabotaj tamam! Gemi kükreyen bir cehennem ateşinde patlıyor! Kavurucu şok dalgası bizi gövdeden atarken alevler direği yutuyor. Boğulmamak için buz gibi tuzlu suya derine dalıyoruz! Nefes nefese iskeleye çıkıp yanık enkazın kara kül bulutuna batışını izliyoruz. Yirmi şişe Yarık kanı — yok edildi! Ama liman çanları çalıyor: bir ordu iskeleye yaklaşıyor!",
        cliffhanger: "Kan kargosu yok edildi — ama liman çanları çalıyor ve bir ordu iskeleye iniyor!",
        questions: [
          { q: "Ren gemiyi nasıl yok ediyor?", options: ["Yağ fıçılarını lanetli ateşle patlatarak", "Balyozla kırarak", "İpi keserek"], answer: 0 },
          { q: "Patlamadan sonra nereye atlıyorlar?", options: ["Buzlu denize", "Kuleye", "Mağaraya"], answer: 0 }
        ]
      }
    }),

    // ===================== A2 SET 24 (1291–1320): Kör Kule =====================
    makePlayableSet({
      id: "a2-s24",
      order: 24,
      title: "Set 24: Kör Kule",
      theme: "Gözetleme, karanlık merdivenler ve gölge nöbetçi",
      words: [
        ["lighthouse", "deniz feneri", "A dead dark lighthouse.", "Ölü karanlık deniz feneri."],
        ["beaconlight", "fener ışığı", "No beaconlight shines.", "Hiç fener ışığı yanmıyor."],
        ["spiral", "sarmal merdiven", "Climb the tight spiral.", "Dar sarmal merdiveni çık."],
        ["summit", "zirve / tepe", "Reach the stone summit.", "Taş zirveye ulaş."],
        ["railing", "korkuluk", "Cold wet iron railing.", "Soğuk ıslak demir korkuluk."],
        ["blindspot", "kör nokta", "Hide in the blindspot.", "Kör noktaya saklan."],
        ["watchman", "bekçi / nöbetçi", "A silent cold watchman.", "Sessiz soğuk nöbetçi."],
        ["sentry", "nöbetçi asker", "Take out the sentry.", "Nöbetçi askeri etkisiz bırak."],
        ["lookoutpost", "gözetleme noktası", "Clear the lookoutpost.", "Gözetleme noktasını temizle."],
        ["stealth", "gizlilik", "Move in silent stealth.", "Sessiz gizlilikle ilerle."],
        ["creepup", "sessiz yaklaşmak", "Creepup from behind.", "Arkadan sessizce yaklaş."],
        ["chokehold", "boğma kilidi", "Quick silent chokehold.", "Hızlı sessiz kilit."],
        ["disable", "etkisiz bırakmak", "Disable the alarm bell.", "Alarm çanını sustur."],
        ["muffle", "sesi boğmak", "Muffle the iron echo.", "Demir yankıyı boğ."],
        ["overlook", "tepeden bakmak", "Overlook the whole sea.", "Tüm denize tepeden bak."],
        ["spyglass", "dürbün", "Look through spyglass.", "Dürbünle bak."],
        ["distant", "uzak", "Distant black banners.", "Uzak kara sancaklar."],
        ["cluster", "küme / grup", "A cluster of torches.", "Meşale kümesi."],
        ["approaching", "yaklaşan", "Approaching dark lines.", "Yaklaşan karanlık hatlar."],
        ["imminent", "eli kulağında", "An imminent brutal raid.", "Eli kulağında acımasız baskın."],
        ["tensionhigh", "yüksek gerilim", "Tensionhigh tonight.", "Bu gece gerilim yüksek."],
        ["pitchblack", "zifiri karanlık", "Pitchblack stone hall.", "Zifiri karanlık taş salon."],
        ["flicker", "titremek (ışık)", "One low flame flickers.", "Tek kısık alev titriyor."],
        ["silhouette", "siluet", "A towering silhouette.", "Dev bir siluet."],
        ["looming", "yaklaşıp yükselen", "Looming dark doom.", "Yükselen karanlık kıyamet."],
        ["vantage", "avantajlı nokta", "Hold the high vantage.", "Yüksek avantaj noktasını tut."],
        ["detect", "tespit etmek", "Detect the dark army.", "Kara orduyu tespit et."],
        ["countdownrun", "hızlı sayım", "Countdownrun starts.", "Hızlı sayım başlıyor."],
        ["warnall", "herkesi uyarmak", "Warnall before dawn!", "Şafaktan önce herkesi uyar!"],
        ["blindnight", "kör gece", "In this grim blindnight.", "Bu kasvetli kör gecede."]
      ],
      sentences: [
        ["We climb the tight spiral of the lighthouse.", "Deniz fenerinin dar sarmal merdivenini çıkıyoruz."],
        ["In pitchblack stealth we pass the blindspot.", "Zifiri karanlık gizlilikle kör noktadan geçiyoruz."],
        ["Creepup behind the silent tower sentry.", "Sessiz kule nöbetçisine arkadan yaklaş."],
        ["Disable the bell and muffle the echo.", "Çanı sustur ve yankıyı boğ."],
        ["From the summit vantage we overlook the sea.", "Zirve noktasından tüm denize tepeden bakıyoruz."],
        ["Look through the spyglass at distant torches.", "Dürbünle uzaktaki meşalelere bak."],
        ["A dark cluster of approaching banners rises.", "Yaklaşan kara sancak kümesi yükseliyor."],
        ["We detect an imminent midnight onslaught.", "Eli kulağında bir gece yarısı saldırısı tespit ediyoruz."],
        ["A towering silhouette stands on the railing.", "Dev bir siluet korkuluğun üzerinde duruyor."],
        ["Warnall! The onslaught starts in blindnight!", "Herkesi uyar! Baskın kör gecede başlıyor!"]
      ],
      story: {
        title: "A2 Bölüm 24: Uzaktaki Meşaleler",
        image: "assets/a2-s24.jpg",
        en: "To see the horde coming, we climb the pitchblack spiral of the dead lighthouse in stealth. I disable the sentry in the blindspot and muffle his bell. At the cold summit vantage, Mira lifts a silver spyglass over the railing. Her face turns white! Through the blindnight moves a dark cluster of distant torches — a horde of fiends and obsidian shields marching for Blackwall's gate! Imminent war. Before I can warnall, a towering silhouette rises behind the flickering lamp!",
        tr: "Gelen orduyu görmek için ölü deniz fenerinin zifiri karanlık sarmal merdivenini gizlilikle çıkıyoruz. Kör noktadaki nöbetçiyi etkisiz bırakıp çanını susturuyorum. Soğuk zirve noktasında Mira korkuluk üzerinden pirinç dürbünü kaldırıyor. Yüzü bembeyaz oluyor! Kör gecenin içinde sonsuz bir uzak meşale kümesi uzanıyor — Blackwall kapısına yürüyen binlerce iblis ve obsidyen kalkan! Eli kulağında savaş. Herkesi uyaramadan titreyen lambanın arkasında dev bir siluet beliriyor!",
        cliffhanger: "Uzakta binlerce iblisten oluşan dev ordu görünüyor — ve fenerin içinde dev bir siluet arkalarında beliriyor!",
        questions: [
          { q: "Mira dürbünle deniz fenerinden ne görüyor?", options: ["Binlerce iblisten oluşan ordu ve meşaleler", "Bir balıkçı teknesi", "Güneş"], answer: 0 },
          { q: "Herkesi uyaramadan arkalarında ne beliriyor?", options: ["Dev bir siluet", "Bir at", "Kırık masa"], answer: 0 }
        ]
      }
    }),

    // ===================== A2 SET 25 (1321–1350): Kan Yağmuru =====================
    makePlayableSet({
      id: "a2-s25",
      order: 25,
      title: "Set 25: Kan Yağmuru",
      theme: "Kuşatma gecesi, fırtına ve surların sarsılışı",
      words: [
        ["barrage", "yoğun saldırı", "A brutal fire barrage.", "Acımasız ateş saldırısı."],
        ["catapult", "mancınık", "Black iron catapults.", "Kara demir mancınıklar."],
        ["boulder", "dev kaya", "A flaming boulder hits.", "Alevli kaya çarpıyor."],
        ["fortress", "kale / hisar", "The shaking fortress.", "Sarsılan kale."],
        ["rampart", "sur yolu", "Hold the bloody rampart.", "Kanlı sur yolunu tut."],
        ["crumble", "çökmek / yıkılmak", "Towers begin to crumble.", "Kuleler çökmeye başlıyor."],
        ["bloodrain", "kan yağmuru", "Under a grim bloodrain.", "Kasvetli kan yağmurunda."],
        ["deafening", "sağır edici", "Deafening iron roars.", "Sağır edici demir kükreyişi."],
        ["tremblewall", "titreyen sur", "The tremblewall cracks.", "Titreyen sur çatlıyor."],
        ["casualties", "kayıplar", "Heavy cold casualties.", "Ağır soğuk kayıplar."],
        ["overwhelm", "ezmek / bastırmak", "Swarms overwhelm us.", "Sürüler bizi eziyor."],
        ["holdline", "hattı tutmak", "Holdline to the end!", "Sona kadar hattı tut!"],
        ["desperation", "çaresizlik", "Eyes of desperation.", "Çaresizlik gözleri."],
        ["laststand", "son direniş", "Our final laststand.", "Son direnişimiz."],
        ["battered", "hırpalanmış", "Battered iron shields.", "Hırpalanmış demir kalkanlar."],
        ["relent", "gevşemek / durmak", "The storm does not relent.", "Fırtına durmuyor."],
        ["stormwall", "fırtına duvarı", "A black stormwall hits.", "Kara fırtına duvarı vuruyor."],
        ["screaming", "çığlık çığlığa", "Screaming dark air.", "Çığlık çığlığa karanlık hava."],
        ["collapsing", "yıkılan", "Collapsing stone gate.", "Yıkılan taş kapı."],
        ["scorchedearth", "yanık toprak", "Leave scorchedearth.", "Yanık toprak bırak."],
        ["defensivewall", "savunma hattı", "The defensivewall fails.", "Savunma hattı düşüyor."],
        ["surgeforward", "ileri atılmak", "Beasts surgeforward.", "Canavarlar ileri atılıyor."],
        ["grimacepain", "acıyla buruşma", "Grimacepain in smoke.", "Dumanda acıyla buruşma."],
        ["standground", "yerinden ayrılmama", "Standground in fire!", "Ateşte yerinden ayrılma!"],
        ["ashfalling", "düşen kül", "Thick ashfalling dark.", "Kalın düşen kül."],
        ["brace", "dayanmak / hazırlanmak", "Brace for impact!", "Çarpışmaya hazırlan!"],
        ["impact", "çarpışma / darbe", "Heavy stone impact.", "Ağır taş darbesi."],
        ["brokenline", "kırılan hat", "Seal the brokenline.", "Kırılan hattı kapat."],
        ["bleedingout", "kan kaybı", "Soldiers bleedingout.", "Askerler kan kaybediyor."],
        ["warzone", "savaş bölgesi", "A hellish warzone.", "Cehennem gibi savaş bölgesi."]
      ],
      sentences: [
        ["Black catapults fire a flaming boulder barrage.", "Kara mancınıklar alevli kaya yağmuru atıyor."],
        ["Heavy impact makes the fortress rampart crumble.", "Ağır darbe kale sur yolunu çökertiyor."],
        ["Deafening roars echo in the bloodrain warzone.", "Sağır edici kükreyişler kan yağmuru bölgesinde yankılanıyor."],
        ["Brace for impact and holdline together!", "Çarpışmaya hazırlan ve hattı birlikte tut!"],
        ["Swarms overwhelm the battered defensivewall.", "Sürüler hırpalanmış savunma hattını eziyor."],
        ["Standground even as casualties rise fast.", "Kayıplar hızla artarken bile yerinden ayrılma."],
        ["Collapsing gates open the grim laststand.", "Yıkılan kapılar kasvetli son direnişi açıyor."],
        ["The stormwall does not relent tonight.", "Fırtına duvarı bu gece durmuyor."],
        ["Seal the brokenline in thick ashfalling.", "Kalın düşen külde kırılan hattı kapat."],
        ["Eyes of desperation turn into iron rage.", "Çaresizlik gözleri demir öfkeye dönüşüyor."]
      ],
      story: {
        title: "A2 Bölüm 25: Kuşatma Gecesi",
        image: "assets/a2-s25.jpg",
        en: "We fight past the silhouette and reach Blackwall minutes before the siege! Deafening catapults throw flaming boulders under a grim bloodrain! Ramparts crumble! Battered shields shake as swarms surgeforward to overwhelm our defensivewall. \"Brace for impact!\" I roar! Kael screams orders across the warzone as casualties rise. Our brokenline cracks — and then Vael's dark banner rises right through the collapsing gate!",
        tr: "Siluetle çarpışıp kuşatmadan dakikalar önce Blackwall'a ulaşıyoruz! Sağır edici mancınıklar kasvetli kan yağmurunda alevli kayalar savuruyor! Sur yolları çöküyor! Sürüler savunma hattımızı ezmek için ileri atılırken hırpalanmış kalkanlar titriyor. \"Çarpışmaya hazırlanın!\" diye kükrüyorum! Kayıplar yığılırken Kael savaş bölgesinde emirler yağdırıyor. Kırılan hattımız çatlıyor — ve Vael'in kara sancağı yıkılan kapıdan dosdoğru içeri yükseliyor!",
        cliffhanger: "Kuşatma duvarı çöktü — Vael'in kara sancağı artık doğrudan Blackwall'ın avlusunda!",
        questions: [
          { q: "Kalenin surlarına ne fırlatılıyor?", options: ["Alevli kayalar", "Su", "Altın sikke"], answer: 0 },
          { q: "Yıkılan kapıdan içeri ne yükseliyor?", options: ["Güneş", "Vael'in kara sancağı", "Yağmur"], answer: 1 }
        ]
      }
    })
  ];

  const rest = window.LINGUA_A2.sets.filter((s) => s.order <= 20 || s.order > 25);
  window.LINGUA_A2.sets = [...rest.slice(0, 20), ...part5, ...rest.slice(20)];
})();
