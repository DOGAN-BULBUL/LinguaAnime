// LinguaAnime — A1 Part 2: Kül ve Demir (Sets 11–20, Words 301–600)
(function () {
  const { makeSet } = window.LINGUA_A1._helpers;

  const part2 = [
    // ===================== SET 11 (301–330): Yıkık Ev & Tuzak =====================
    makeSet({
      id: "a1-s11",
      order: 11,
      title: "Set 11: Kanlı Sığınak",
      theme: "Harabe ev, gizli oda ve ilk tuzak",
      words: [
        ["roof", "çatı", "The roof is broken.", "Çatı kırık."],
        ["window", "pencere", "Watch the dark window.", "Karanlık pencereyi izle."],
        ["chair", "sandalye", "A broken wood chair.", "Kırık ahşap sandalye."],
        ["bed", "yatak", "Blood on the bed.", "Yatakta kan var."],
        ["box", "kutu", "Open the iron box.", "Demir kutuyu aç."],
        ["bag", "çanta", "Check the dead bag.", "Ölünün çantasını kontrol et."],
        ["bottle", "şişe", "A broken glass bottle.", "Kırık cam şişe."],
        ["mirror", "ayna", "Look in the mirror.", "Aynaya bak."],
        ["clock", "saat (duvar)", "The clock is dead.", "Saat durmuş."],
        ["lamp", "lamba", "A low dim lamp.", "Kısık bir lamba."],
        ["candle", "mum", "One dying candle.", "Sönen bir mum."],
        ["stairs", "merdiven", "Blood on the stairs.", "Merdivenlerde kan."],
        ["wood", "ahşap / odun", "Wet black wood.", "Islak kara odun."],
        ["iron", "demir", "Cold heavy iron.", "Soğuk ağır demir."],
        ["glass", "cam", "Sharp broken glass.", "Keskin kırık cam."],
        ["rope", "ip", "Cut the dead rope.", "Ölüm ipini kes."],
        ["chest", "sandık", "A locked iron chest.", "Kilitli demir sandık."],
        ["dust", "toz", "Thick gray dust.", "Kalın gri toz."],
        ["empty", "boş", "The room is empty.", "Oda boş."],
        ["full", "dolu", "Full of cold ash.", "Soğuk kül dolu."],
        ["broken", "kırık", "A broken steel lock.", "Kırık çelik kilit."],
        ["clean", "temiz", "No clean place left.", "Temiz yer kalmadı."],
        ["dirty", "kirli", "Dirty wet floor.", "Kirli ıslak zemin."],
        ["inside", "içinde / içeri", "Something moves inside.", "İçeride bir şey kıpırdıyor."],
        ["outside", "dışarıda / dışarı", "Killers wait outside.", "Katiller dışarıda bekliyor."],
        ["above", "yukarıda", "Steps above us.", "Üzerimizde adımlar."],
        ["below", "aşağıda", "A dead man below.", "Aşağıda ölü bir adam."],
        ["hideout", "sığınak", "A grim hideout.", "Kasvetli bir sığınak."],
        ["search", "aramak", "Search the body.", "Cesedi ara."],
        ["bring", "getirmek", "Bring the iron key.", "Demir anahtarı getir."]
      ],
      sentences: [
        ["Blood is on the broken stairs.", "Kırık merdivenlerde kan var."],
        ["One cold candle is in the empty room.", "Sönen tek mum boş odayı gösteriyor."],
        ["Dark broken glass is below the window.", "Pencerenin altında keskin cam yatıyor."],
        ["Steps move above the broken roof.", "Kırık çatının üzerinde adımlar geziyor."],
        ["Search the locked iron chest.", "Kilitli demir sandığı ara."],
        ["Inside the box is a blood mirror.", "Kutunun içinde kanlı bir ayna var."],
        ["Killers wait outside in the rain.", "Katiller dışarıda yağmurda bekliyor."],
        ["Bring the rope and lock the door.", "İpi getir ve kapıyı kilitle."],
        ["The dead bag is empty and dirty.", "Ölünün çantası boş ve kirli."],
        ["This hideout is full of cold dust.", "Bu sığınak soğuk tozla dolu."]
      ],
      story: {
        title: "Bölüm 11: Kırık Aynanın Arkası",
        image: "assets/a1-s11.jpg",
        en: "We break into the empty hideout. Rain hits the broken roof. One old candle is on the floor. It gives low light to blood on the bed and dark broken glass on the floor. Toma searches below the stairs and finds a heavy iron chest. Locked! I break the lock with steel. Inside is no gold — only a dark mirror and a dead man's sign. I look in the mirror. I do not see my eyes! I see a black iron sign and Vael's pale dead eyes looking back! Above us, heavy steps stop cold.",
        tr: "Boş sığınağa zorla giriyoruz. Yağmur kırık çatıya vuruyor. Sönen tek mum yataktaki kanı ve yerdeki keskin camı gösteriyor. Toma merdivenlerin altını arayıp ağır bir demir sandık buluyor. Kilitli! Kilidi çelikle kırıyorum. İçinde altın yok — sadece karanlık bir ayna ve ölü bir adamın işareti var. Aynaya bakıyorum. Kendi gözlerimi görmüyorum! Siyah bir demir taç ve bana bakan Vael'in solgun ölü yüzünü görüyorum! Üzerimizde ağır adımlar soğukça duruyor.",
        cliffhanger: "Ayna Vael'in yüzünü gösteriyor — ve çatıda ağır adımlar tam üzerlerinde duruyor!",
        questions: [
          { q: "Demir sandığın içinde ne çıkıyor?", options: ["Altın sikkeler", "Karanlık bir ayna ve ölü bir adamın işareti", "Sıcak ekmek"], answer: 1 },
          { q: "Aynanın içinde kimin yüzü beliriyor?", options: ["Vael'in solgun yüzü", "Toma'nın yüzü", "Ren'in babası"], answer: 0 }
        ]
      }
    }),

    // ===================== SET 12 (331–360): Av ve Kan Kokusu =====================
    makeSet({
      id: "a1-s12",
      order: 12,
      title: "Set 12: Kan Kokusu",
      theme: "Takip, yaralanma ve gece baskını",
      words: [
        ["head", "baş / kafa", "Keep your head low.", "Başını alçak tut."],
        ["face", "yüz", "Pale dead face.", "Solgun ölü yüz."],
        ["hair", "saç", "Ash in her hair.", "Saçında kül var."],
        ["ear", "kulak", "My ears hear steel.", "Kulaklarım çelik duyuyor."],
        ["nose", "burun", "They smell our blood.", "Kanımızı kokluyorlar."],
        ["mouth", "ağız", "Blood on his mouth.", "Ağzında kan var."],
        ["neck", "boyun", "Cut at the neck!", "Boynundan kes!"],
        ["shoulder", "omuz", "A claw on my shoulder.", "Omzumda bir pençe."],
        ["arm", "kol", "Blood on my arm.", "Kolumda kan var."],
        ["leg", "bacak", "My leg is hurt.", "Bacağım yaralı."],
        ["foot", "ayak", "Watch your foot!", "Ayağına dikkat et!"],
        ["body", "vücut", "A cold dead body.", "Soğuk ölü vücut."],
        ["pain", "acı", "Hard sharp pain.", "Sert keskin acı."],
        ["smell", "koku / koklamak", "I smell smoke!", "Duman kokusu alıyorum!"],
        ["taste", "tat", "Iron taste of blood.", "Kanın demir tadı."],
        ["sound", "ses", "A low grim sound.", "Alçak kasvetli bir ses."],
        ["sense", "sezmek", "I sense a killer.", "Bir katil seziyorum."],
        ["watch", "izlemek", "Watch the shadows.", "Gölgeleri izle."],
        ["turnhead", "dönüp bakmak", "Do not turnhead!", "Dönüp bakma!"],
        ["whisper", "fısıldamak", "Whisper! Stay quiet.", "Fısılda! Sessiz kal."],
        ["shout", "bağırmak", "Do not shout!", "Bağırma!"],
        ["chase", "kovalamak", "Beasts chase us!", "Canavarlar bizi kovalıyor!"],
        ["escape", "kaçmak", "Escape or die!", "Kaç ya da öl!"],
        ["sharp", "keskin", "Sharp cold steel.", "Keskin soğuk çelik."],
        ["tight", "sıkı", "Hold tight!", "Sıkı tut!"],
        ["quick", "çabuk", "Be quick or dead!", "Çabuk ol yoksa ölürsün!"],
        ["nearer", "daha yakın", "The fiend is nearer.", "İblis daha yakın."],
        ["smoke", "duman", "Thick black smoke.", "Kalın siyah duman."],
        ["bleeding", "kanayan", "A bleeding shoulder.", "Kanayan bir omuz."],
        ["gasp", "nefes nefese kalmak", "He gasps for air.", "Nefes nefese kalıyor."]
      ],
      sentences: [
        ["Keep your head low. They smell blood.", "Başını alçak tut. Kan kokusu alıyorlar."],
        ["Iron taste is in my mouth.", "Ağzımı demir tadı dolduruyor."],
        ["My ears hear a sharp sound above.", "Kulaklarım yukarıda keskin bir ses duyuyor."],
        ["A claw cuts my bleeding shoulder.", "Bir pençe kanayan omzumu kesiyor."],
        ["Hard pain hits my hurt leg.", "Sert acı yaralı bacağıma vuruyor."],
        ["I smell black smoke in the dark.", "Karanlıkta siyah duman kokusu alıyorum."],
        ["Mira whispers: be quick, escape now!", "Mira fısıldıyor: çabuk ol, şimdi kaç!"],
        ["Three fiends chase us nearer and nearer.", "Üç iblis bizi giderek daha yakından kovalıyor."],
        ["Do not shout. Hold tight to steel.", "Bağırma. Çeliğe sıkı tutun."],
        ["I gasp for air in the smoke.", "Dumanın içinde nefes nefese kalıyorum."]
      ],
      story: {
        title: "Bölüm 12: Duman ve Pençe",
        image: "assets/a1-s12.jpg",
        en: "I smell black smoke. Quick! A sharp claw breaks through the roof! Pain cuts my shoulder. Blood is hot on my arm. Mira whispers, \"Do not shout! Escape now!\" We jump out the window into dark smoke. Three fiends chase our blood smell! My leg is hurt, and I gasp for air. A grim beast is nearer. I fall on my face — iron taste in my mouth. Then steel cuts the night! Blackwall's gate opens right before us!",
        tr: "Siyah duman kokusu alıyorum. Çabuk! Keskin bir pençe çatıdan içeri dalıyor! Acı omzumu kesiyor. Kan kolumda sıcak. Mira fısıldıyor: \"Bağırma! Şimdi kaç!\" Pencereden kara dumana atlıyoruz. Üç iblis kan kokumuzu kovalıyor! Bacağım yaralı ve nefes nefese kalıyorum. Kasvetli bir canavar daha da yaklaşıyor. Yüzüstü düşüyorum — ağzımda demir tadı. Sonra çelik geceyi yarıyor! Blackwall'ın kapısı tam önümüzde açılıyor!",
        cliffhanger: "Canavar Ren'e yetişmek üzereyken Blackwall'ın çelik kapısı geceyi yarıyor!",
        questions: [
          { q: "Çatıdan ne saldırıyor?", options: ["Keskin bir pençe", "Bir kuş", "Yağmur"], answer: 0 },
          { q: "Ren düşüp ağzında kan tadı aldığında ne oluyor?", options: ["Blackwall'ın kapısı açılıyor", "Güneş doğuyor", "Uyuyor"], answer: 0 }
        ]
      }
    }),

    // ===================== SET 13 (361–390): Siyah Duvar (Blackwall) =====================
    makeSet({
      id: "a1-s13",
      order: 13,
      title: "Set 13: Siyah Duvar",
      theme: "Askeri eğitim kalesi, kurallar ve Komutan Kael",
      words: [
        ["academy", "kale / eğitim birliği", "A grim academy.", "Kasvetli bir eğitim kalesi."],
        ["school", "eğitim yeri", "No soft school here.", "Burada yumuşak okul yok."],
        ["class", "sıra / eğitim", "First blade class.", "İlk kılıç eğitimi."],
        ["lesson", "ders", "One deadly lesson.", "Ölümcül bir ders."],
        ["teacher", "eğitmen", "A cold hard teacher.", "Soğuk sert eğitmen."],
        ["master", "komutan / usta", "Commander Kael rules.", "Komutan Kael yönetir."],
        ["book", "kitap / kayıt", "A blood-red book.", "Kan kırmızı bir kayıt kitabı."],
        ["page", "sayfa", "Dead names on a page.", "Bir sayfada ölü isimler."],
        ["word", "kelime / emir", "Obey every word.", "Her emre uy."],
        ["write", "yazmak", "Write your name.", "Adını yaz."],
        ["read", "okumak", "Read the death list.", "Ölüm listesini oku."],
        ["learn", "öğrenmek", "Learn to kill fast.", "Hızlı öldürmeyi öğren."],
        ["study", "incelemek", "Study their weakness.", "Zayıflıklarını incele."],
        ["teach", "öğretmek", "Pain teaches fast.", "Acı hızlı öğretir."],
        ["test", "sınav / eleme", "A deadly test.", "Ölümcül bir sınav."],
        ["answer", "cevap", "Steel is the answer.", "Çelik tek cevaptır."],
        ["question", "soru", "Ask no questions.", "Soru sorma."],
        ["desk", "masa", "Iron desk in dark.", "Karanlıkta demir masa."],
        ["pen", "kalem", "A black steel pen.", "Siyah çelik kalem."],
        ["paper", "kağıt / belge", "Old blood paper.", "Eski kanlı kağıt."],
        ["library", "arşiv", "The forbidden archive.", "Yasak arşiv."],
        ["hall", "salon", "Cold stone hall.", "Soğuk taş salon."],
        ["hallway", "koridor", "Long dark hallway.", "Uzun karanlık koridor."],
        ["bell", "çan / zil", "The raid bell rings.", "Baskın çanı çalıyor."],
        ["ring", "çalmak", "Hear it ring.", "Çalışını duy."],
        ["wise", "bilge / kurnaz", "A cold wise killer.", "Soğuk kurnaz bir katil."],
        ["magic", "büyü / lanet", "Dark forbidden magic.", "Karanlık yasak büyü."],
        ["spell", "tılsım / mühür", "A deadly blood spell.", "Ölümcül kan mührü."],
        ["rune", "rün / işaret", "A cursed red rune.", "Lanetli kırmızı rün."],
        ["secret", "sır", "Keep this dark secret.", "Bu karanlık sırrı sakla."]
      ],
      sentences: [
        ["Blackwall is a cold grim academy.", "Blackwall soğuk kasvetli bir eğitim kalesi."],
        ["Ask no questions. Follow every word.", "Soru sorma. Her emre uy."],
        ["Master Kael reads dead names on a page.", "Komutan Kael sayfadaki ölü isimleri okuyor."],
        ["Pain is the first lesson here.", "Burada ilk ders acıdır."],
        ["Study the red rune in the dark library.", "Yasak arşivde kırmızı rünü incele."],
        ["Write your name in the black book.", "Adını kara deftere yaz."],
        ["The iron bell rings for the deadly test.", "Ölümcül sınav için demir çan çalıyor."],
        ["Steel is the only answer tonight.", "Bu gece tek cevap çelik."],
        ["Dark magic burns in my arm.", "Yasak büyü kolumda yanıyor."],
        ["Keep this cursed secret from Kael.", "Bu lanetli sırrı Kael'den sakla."]
      ],
      story: {
        title: "Bölüm 13: Tek Gözlü Komutan",
        image: "assets/a1-s13.jpg",
        en: "Blackwall is cold iron and stone. Dead names are on every page of its blood book. Down a dark hallway stands a man with one cold eye. Master Kael. \"No small school here,\" he says. \"Learn to kill — or die on the wall.\" He looks at the cursed red rune on my arm. His face does not move. \"A dark spell. Keep it a secret.\" Then the iron bell rings loud. \"Tomorrow is your test. Half of you will not live.\"",
        tr: "Blackwall soğuk demir ve taştan ibaret. Kan defterinin her sayfası ölü isimlerle dolu. Karanlık bir koridorun sonunda tek gözlü, yara izli bir adam duruyor. Komutan Kael. \"Burada yumuşak okul yok,\" diyor. \"Öldürmeyi öğren — ya da duvarda öl.\" Kolumdaki lanetli kırmızı rüne bakıyor. Yüzü kıpırdamıyor. \"Yasak bir mühür. Bunu sır olarak sakla.\" Sonra demir çan yüksek sesle çalıyor. \"Yarın sınavınız var. Yarınız sağ çıkamayacak.\"",
        cliffhanger: "Komutan Kael mührü hemen tanıyor ve acımasız hükmü veriyor: yarınız ölecek!",
        questions: [
          { q: "Komutan Kael Ren'in kolundaki rün için ne diyor?", options: ["Sır olarak sakla", "Yıka geçer", "Herkese göster"], answer: 0 },
          { q: "Yarınki sınav hakkında ne uyarıyor?", options: ["Herkes kazanacak", "Yarınız sağ çıkamayacak", "Tatil olacak"], answer: 1 }
        ]
      }
    }),

    // ===================== SET 14 (391–420): Kanlı Eleme =====================
    makeSet({
      id: "a1-s14",
      order: 14,
      title: "Set 14: Yarısı Ölecek",
      theme: "Acımasız eğitim, düello ve lanetli güç",
      words: [
        ["work", "çalışmak", "Work until you bleed.", "Kanayana kadar çalış."],
        ["try", "denemek", "Try or die.", "Dene ya da öl."],
        ["use", "kullanmak", "Use the cursed hand.", "Lanetli eli kullan."],
        ["make", "yapmak", "Make no mistake.", "Hata yapma."],
        ["build", "kurmak", "Build an iron wall.", "Demir duvar kur."],
        ["guard", "muhafız / korumak", "Guard the north wall.", "Kuzey duvarını koru."],
        ["hunter", "avcı", "A cold fiend hunter.", "Soğuk iblis avcısı."],
        ["knight", "şövalye", "Dead knights fall.", "Ölü şövalyeler düşüyor."],
        ["doctor", "doktor", "No doctor helps now.", "Artık doktor kurtarmaz."],
        ["healer", "şifacı", "The healer is dead.", "Şifacı öldü."],
        ["leader", "lider", "A ruthless leader.", "Acımasız bir lider."],
        ["power", "güç", "Dark forbidden power.", "Karanlık yasak güç."],
        ["force", "kuvvet", "Pure cold force.", "Saf soğuk kuvvet."],
        ["begin", "başlamak", "Begin the test!", "Sınavı başlat!"],
        ["finish", "bitirmek", "Finish him now!", "Onu şimdi bitir!"],
        ["win", "kazanmak", "Win to live.", "Yaşamak için kazan."],
        ["lose", "kaybetmek", "Lose and you die.", "Kaybedersen ölürsün."],
        ["fail", "başarısız olmak", "Fail — no mercy.", "Başarısız ol — merhamet yok."],
        ["pass", "geçmek", "Pass in blood.", "Kanla geç."],
        ["show", "göstermek", "Show no fear.", "Korku gösterme."],
        ["lead", "öncülük etmek", "Lead the hunt.", "Ava öncülük et."],
        ["protect", "korumak", "Protect the wall.", "Duvarı koru."],
        ["fight", "savaşmak", "Fight until dead.", "Ölene kadar savaş."],
        ["train", "eğitmek", "Train in pain.", "Acı içinde eğit."],
        ["choose", "seçmek", "Choose steel or death.", "Çeliği ya da ölümü seç."],
        ["decide", "karar vermek", "Decide right now!", "Hemen karar ver!"],
        ["think", "düşünmek", "Think fast. Strike.", "Hızlı düşün. Vur."],
        ["believe", "inanmak", "I believe only steel.", "Sadece çeliğe inanırım."],
        ["focus", "odaklanmak", "Focus on his throat.", "Boğazına odaklan."],
        ["rise", "yükselmek", "Rise again!", "Tekrar yüksel!"]
      ],
      sentences: [
        ["Begin the test. Show no fear!", "Sınavı başlat. Korku gösterme!"],
        ["Win to live. Lose and you die.", "Yaşamak için kazan. Kaybedersen ölürsün."],
        ["The healer is dead on the stone.", "Şifacı taşın üzerinde ölü."],
        ["Choose your steel and decide fast.", "Çeliğini seç ve hızlı karar ver."],
        ["Focus on the dark hunter's neck.", "Karanlık avcının boynuna odaklan."],
        ["Use that dark power or fail!", "O yasak gücü kullan ya da yenil!"],
        ["Kael is a cold hard leader.", "Kael soğuk acımasız bir lider."],
        ["Knights fight to protect the gate.", "Şövalyeler kapıyı korumak için savaşıyor."],
        ["Leave no opening in the blood hall.", "Kan salonunda hata yapma."],
        ["Rise again and finish the beast!", "Tekrar kalk ve canavarı bitir!"]
      ],
      story: {
        title: "Bölüm 14: İlk İhanet Şüphesi",
        image: "assets/a1-s14.jpg",
        en: "The test begins! Kael forces us to fight a wild fiend in the dark hall. A young boy falls fast — dead. The healer cannot save him. \"Weak!\" Kael calls coldly. \"Next!\" My turn. My legs shake. The beast runs at me! I focus. No more fear! My red rune burns like dark fire! I use the cursed power — black fire breaks the beast's skull in one hit! The hall is silent. Kael looks coldly at my hand... and whispers: \"Kill him later. He knows too much.\"",
        tr: "Sınav başlıyor! Kael bizi karanlık salonda zincirli bir iblisle dövüştürüyor. Genç bir çocuk hemen düşüyor — ölü. Şifacı onu kurtaramıyor. \"Zayıf!\" diyor Kael soğukça. \"Sıradaki!\" Benim sıram. Bacaklarım titriyor. Canavar zinciri kırıp üzerime koşuyor! Odaklanıyorum. Artık korku yok! Kırmızı rünüm cehennem ateşi gibi yanıyor! Lanetli gücü kullanıyorum — kara ateş canavarın kafatasını tek darbede parçalıyor! Sessizlik. Kael elime soğukça bakıyor... ve fısıldıyor: \"Onu sonra öldürün. Çok fazla şey biliyor.\"",
        cliffhanger: "Ren sınavı geçiyor ama Kael gizlice infaz emrini veriyor!",
        questions: [
          { q: "Ren zincirli iblisi nasıl yeniyor?", options: ["Kaçarak", "Lanetli kara ateşle tek darbede", "Kapıyı kapatarak"], answer: 1 },
          { q: "Kael bölüm sonunda gizlice ne emrediyor?", options: ["Ren'e ödül verin", "Onu sonra öldürün", "Okulu kapatın"], answer: 1 }
        ]
      }
    }),

    // ===================== SET 15 (421–450): Yıkılan Krallık Gerçeği =====================
    makeSet({
      id: "a1-s15",
      order: 15,
      title: "Set 15: Yalanlar ve Taht",
      theme: "Eldor'un yıkılışı, ihanet tarihi ve Vael",
      words: [
        ["kingdom", "krallık", "Eldor is a dead kingdom.", "Eldor ölü bir krallık."],
        ["land", "toprak / diyar", "A cursed dead land.", "Lanetli ölü bir diyar."],
        ["castle", "kale", "A burned black castle.", "Yanmış kara kale."],
        ["throne", "taht", "Blood on the throne.", "Tahtta kan."],
        ["crown", "taç", "A broken iron crown.", "Kırık demir taç."],
        ["queen", "kraliçe", "The queen is dead.", "Kraliçe öldü."],
        ["prince", "prens", "The prince betrayed all.", "Prens herkese ihanet etti."],
        ["war", "savaş", "A brutal dark war.", "Acımasız karanlık savaş."],
        ["peace", "barış", "Peace is a lie.", "Barış bir yalan."],
        ["history", "tarih", "Bloody history.", "Kanlı tarih."],
        ["story", "hikaye", "A grim dark story.", "Kasvetli karanlık hikaye."],
        ["truth", "gerçek", "The truth hurts.", "Gerçek acıtır."],
        ["lie", "yalan", "Kael tells a lie.", "Kael yalan söylüyor."],
        ["letter", "mektup", "A blood-sealed letter.", "Kan mühürlü mektup."],
        ["message", "mesaj", "A grim message.", "Kasvetli bir mesaj."],
        ["news", "haber", "Death news from north.", "Kuzeyden ölüm haberi."],
        ["tell", "anlatmak", "Tell the truth!", "Gerçeği söyle!"],
        ["explain", "açıklamak", "Explain the curse.", "Laneti açıkla."],
        ["remember", "hatırlamak", "Remember the dead.", "Ölüleri hatırla."],
        ["forget", "unutmak", "Never forget blood.", "Kanı asla unutma."],
        ["understand", "anlamak", "I understand now.", "Şimdi anlıyorum."],
        ["hearof", "duymak", "I hearof Vael.", "Vael'i duydum."],
        ["send", "göndermek", "Send no weak men.", "Zayıf adam gönderme."],
        ["receive", "almak", "Receive the bad news.", "Kötü haberi al."],
        ["fallen", "yıkılmış", "A fallen kingdom.", "Yıkılmış krallık."],
        ["ancient", "kadim", "An ancient curse.", "Kadim bir lanet."],
        ["royal", "kraliyet", "Royal blood burns.", "Kraliyet kanı yanıyor."],
        ["betray", "ihanet etmek", "He will betray us.", "Bize ihanet edecek."],
        ["future", "gelecek", "No bright future.", "Parlak gelecek yok."],
        ["past", "geçmiş", "Blood in the past.", "Geçmişte kan."]
      ],
      sentences: [
        ["Eldor is a fallen kingdom of ash.", "Eldor külden ibaret yıkılmış bir krallık."],
        ["Peace is a lie in this dark war.", "Bu karanlık savaşta barış bir yalandır."],
        ["The prince did betray the royal throne.", "Prens kraliyet tahtına ihanet etti."],
        ["Kael tells a lie about the ancient curse.", "Kael kadim lanet hakkında yalan söylüyor."],
        ["We receive a blood letter from the north.", "Kuzeyden kanlı bir mektup alıyoruz."],
        ["Remember the dead. Never forget the truth.", "Ölüleri hatırla. Gerçeği asla unutma."],
        ["Tell me the history of Vael's crown!", "Bana Vael'in tacının tarihini anlat!"],
        ["I understand the grim past now.", "Kasvetli geçmişi şimdi anlıyorum."],
        ["No royal blood saves a broken castle.", "Hiçbir kraliyet kanı yıkık kaleyi kurtarmaz."],
        ["Bad news: the end comes before dawn.", "Kötü haber: ölüm şafaktan önce geliyor."]
      ],
      story: {
        title: "Bölüm 15: Kırık Tacın Sırrı",
        image: "assets/a1-s15.jpg",
        en: "Mira pulls me into the dark library. \"Kael lied to us!\" She shows me a blood letter. \"Five years back, the royal prince did betray Eldor. He opened the dark gate for power. The king and queen fell dead on the throne! That prince is Vael!\" I feel cold fear. I understand the grim truth now! Then a fast guard comes with bad news: \"Vael's force is at the north wall!\" Kael does not run. He smiles coldly — as if he waited for this war!",
        tr: "Mira beni yasak arşive çekiyor. \"Kael bize yalan söyledi!\" Kan mühürlü bir mektup gösteriyor. \"Beş yıl önce kraliyet prensi Eldor'a ihanet etti. Güç için karanlık kapıyı açtı. Kral ve kraliçe tahtta ölü düştü! O prens Vael!\" Soğuk bir korku hissediyorum. Kasvetli gerçeği şimdi anlıyorum! Sonra hızlı bir muhafız kötü haberle geliyor: \"Vael'in ordusu kuzey duvarında!\" Kael kaçmıyor. Soğukça gülümsüyor — sanki bu savaşı bekliyormuş gibi!",
        cliffhanger: "Vael eski insan prensi çıktı — ve Kael bu saldırıya soğukça gülümsüyor!",
        questions: [
          { q: "Vael beş yıl önce kimdi?", options: ["Eldor'un ihanet eden prensi", "Bir köy çiftçisi", "Bir şifacı"], answer: 0 },
          { q: "Saldırı haberi gelince Kael ne yapıyor?", options: ["Ağlıyor", "Soğukça gülümsüyor", "Kaçıyor"], answer: 1 }
        ]
      }
    }),

    // ===================== SET 16 (451–480): Çelik ve Kan =====================
    makeSet({
      id: "a1-s16",
      order: 16,
      title: "Set 16: Çelik Çek",
      theme: "Silahlar, alev, zincir ve hazırlık",
      words: [
        ["sword", "kılıç", "Draw your sword!", "Kılıcını çek!"],
        ["shield", "kalkan", "Raise the iron shield!", "Demir kalkanı kaldır!"],
        ["staff", "asa", "A dark black staff.", "Karanlık siyah asa."],
        ["bow", "yay", "Pull the war bow.", "Savaş yayını ger."],
        ["arrow", "ok", "Black arrows fall.", "Siyah oklar yağıyor."],
        ["torch", "meşale", "Fire on the torch.", "Meşalede ateş."],
        ["flame", "alev", "Red flame burns.", "Kırmızı alev yanıyor."],
        ["spark", "kıvılcım", "Sparks hit steel.", "Kıvılcımlar çeliğe çarpıyor."],
        ["ember", "köz", "Dying red embers.", "Sönen kırmızı közler."],
        ["crystal", "kristal", "A black blood crystal.", "Siyah kan kristali."],
        ["potion", "iksir", "A bitter dark potion.", "Acı karanlık iksir."],
        ["ringtool", "mühür yüzüğü", "A royal ringtool.", "Kraliyet mühür yüzüğü."],
        ["blade", "namlu / bıçak", "Blood on the blade.", "Namluda kan."],
        ["hammer", "çekiç", "A heavy iron hammer.", "Ağır demir çekiç."],
        ["chain", "zincir", "Break the chain!", "Zinciri kır!"],
        ["wheel", "tekerlek", "The gate wheel turns.", "Kapı çarkı dönüyor."],
        ["compass", "pusula", "A dead blood compass.", "Ölü kan pusulası."],
        ["lightup", "aydınlatmak", "Fire will lightup night.", "Ateş geceyi aydınlatır."],
        ["lift", "kaldırmak", "Lift the heavy blade.", "Ağır kılıcı kaldır."],
        ["carry", "taşımak", "Carry the dead.", "Ölüleri taşı."],
        ["throw", "fırlatmak", "Throw the spear!", "Mızrağı fırlat!"],
        ["aim", "nişan almak", "Aim at its eye!", "Gözüne nişan al!"],
        ["hit", "vurmak", "Hit hard and fast!", "Sert ve hızlı vur!"],
        ["block", "bloklamak", "Block the black blade!", "Siyah kılıcı blokla!"],
        ["cut", "kesmek", "Cut the iron chain!", "Demir zinciri kes!"],
        ["fix", "onarmak", "Fix the shield.", "Kalkanı onar."],
        ["craft", "dövmek / yapmak", "Craft dark steel.", "Karanlık çelik döv."],
        ["golden", "altın", "No golden crown.", "Altın taç yok."],
        ["magictool", "tılsım", "A cursed magictool.", "Lanetli tılsım."],
        ["readying", "hazırlanan", "Men are readying.", "Adamlar hazırlanıyor."]
      ],
      sentences: [
        ["Men are readying black swords and shields.", "Adamlar siyah kılıç ve kalkanlarını hazırlıyor."],
        ["Black arrows fall from the dark sky.", "Karanlık gökyüzünden siyah oklar yağıyor."],
        ["Block the blade before it hits!", "Çarpmadan önce kılıcı blokla!"],
        ["I lift a heavy blade with cursed sparks.", "Lanetli kıvılcımlı ağır bir kılıç kaldırıyorum."],
        ["Throw the spear and aim at its head!", "Mızrağı fırlat ve başına nişan al!"],
        ["Red flames lightup the dark wall.", "Kırmızı alevler kanlı duvarı aydınlatıyor."],
        ["Cut the heavy chain locking the gate.", "Kapıyı kilitleyen ağır zinciri kes."],
        ["Toma carries a hurt man down.", "Toma ölmek üzere olan bir adamı aşağı taşıyor."],
        ["Red blood drops over my steel blade.", "Çelik namlumdan kan damlıyor."],
        ["The iron wheel breaks — no escape!", "Demir çark kırılıyor — kaçış yok!"]
      ],
      story: {
        title: "Bölüm 16: Kara Oklar",
        image: "assets/a1-s16.jpg",
        en: "Black arrows fall like rain! Sparks glow as men block blades on the wall. I lift a heavy iron sword; Mira takes two short blades. Toma lifts his old shield. \"Aim at their eyes!\" he calls. Red flame lights up the night sky. Men are readying for the end. Then a heavy hammer hits the gate chain! It breaks! The iron wheel turns fast — and the great north gate breaks open!",
        tr: "Siyah oklar yağmur gibi yağıyor! Adamlar duvarda kılıçları bloklarken kıvılcımlar uçuşuyor. Ağır demir kılıcımı kaldırıyorum; Mira iki kısa bıçağını çekiyor. Toma çatlak kalkanını yükseltiyor. \"Gözlerine nişan alın!\" diye bağırıyor. Kırmızı alev gece gökyüzünü aydınlatıyor. Adamlar ölüme hazırlanıyor. Sonra ağır bir çekiç kapı zincirine vuruyor! Zincir kırılıyor! Demir çark çılgınca dönüyor — ve büyük kuzey kapısı gürültüyle açılıyor!",
        cliffhanger: "Büyük kuzey kapısı kırıldı — iblis ordusu doğrudan avluya dalıyor!",
        questions: [
          { q: "Kapıyı ne kırıyor?", options: ["Bir ağaç", "Ağır bir çekiç", "Yağmur"], answer: 1 },
          { q: "Toma savaşta ne kaldırıyor?", options: ["Çatlak demir kalkanını", "Bir kitap", "Bir mum"], answer: 0 }
        ]
      }
    }),

    // ===================== SET 17 (481–510): Zırh ve Kuşatma =====================
    makeSet({
      id: "a1-s17",
      order: 17,
      title: "Set 17: Siyah Zırh",
      theme: "Zırh, gece baskını ve maskeli suikastçı",
      words: [
        ["cloak", "pelerin", "A blood-red cloak.", "Kan kırmızı pelerin."],
        ["coat", "ceket", "My torn black coat.", "Yırtık siyah ceketim."],
        ["armor", "zırh", "Heavy black armor.", "Ağır siyah zırh."],
        ["helmet", "miğfer", "A cracked iron helmet.", "Çatlak demir miğfer."],
        ["boot", "çizme", "Heavy mud boots.", "Ağır çamurlu çizmeler."],
        ["glove", "eldiven", "Hide the red scar.", "Kırmızı yarayı gizle."],
        ["hat", "şapka", "No hat in war.", "Savaşta şapka olmaz."],
        ["mask", "maske", "A cracked white mask.", "Çatlak beyaz maske."],
        ["belt", "kemer", "Tie the sword belt.", "Kılıç kemerini bağla."],
        ["hood", "kapüşon", "Pull up your hood.", "Kapüşonunu çek."],
        ["scarf", "atkı", "A red blood scarf.", "Kırmızı kan atkısı."],
        ["robe", "cübbe", "A black cult robe.", "Siyah tarikat cübbesi."],
        ["pocket", "cep", "In my torn pocket.", "Yırtık cebimde."],
        ["wear", "giymek", "Wear black armor.", "Siyah zırh giy."],
        ["dressup", "kuşanmak", "Dressup for war.", "Savaş için kuşan."],
        ["tie", "bağlamak", "Tie your boots tight.", "Çizmelerini sıkı bağla."],
        ["cover", "örtmek", "Cover the dead face.", "Ölü yüzü ört."],
        ["plain", "sade", "Plain dead iron.", "Sade ölü demir."],
        ["fine", "ince", "A fine steel edge.", "İnce çelik keskinlik."],
        ["wide", "geniş", "A wide blood hall.", "Geniş kan salonu."],
        ["narrow", "dar", "A narrow dark tunnel.", "Dar karanlık tünel."],
        ["thick", "kalın", "Thick black smoke.", "Kalın siyah duman."],
        ["thin", "ince", "Thin cold mist.", "İnce soğuk sis."],
        ["darkness", "karanlık", "Lost in darkness.", "Karanlıkta kayıp."],
        ["disguise", "kılık", "A killer's disguise.", "Katilin kılığı."],
        ["hidden", "gizli", "A hidden knife.", "Gizli bir bıçak."],
        ["invisible", "görünmez", "Silent and invisible.", "Sessiz ve görünmez."],
        ["quietly", "sessizce", "Move quietly now.", "Şimdi sessizce hareket et."],
        ["slowly", "yavaşça", "Bleed slowly.", "Yavaşça kana."],
        ["smooth", "pürüzsüz", "Smooth cold steel.", "Pürüzsüz soğuk çelik."]
      ],
      sentences: [
        ["I wear heavy armor over my old coat.", "Yırtık ceketimin üzerine ağır zırh giyiyorum."],
        ["Mira pulls her red scarf tight.", "Mira kırmızı atkısını sıkı çekiyor."],
        ["A cracked white mask hides the killer's face.", "Çatlak beyaz maske katilin yüzünü gizliyor."],
        ["Cover the dead man's pale face.", "Ölü adamın solgun yüzünü ört."],
        ["Move quietly in the narrow darkness.", "Dar karanlıkta sessizce hareket et."],
        ["A hidden blade cuts through thick smoke.", "Gizli bir bıçak kalın dumanı yarıyor."],
        ["Tie your belt and boots for war.", "Savaş için kemerini ve çizmelerini bağla."],
        ["A black robe stands invisible in mist.", "Siyah cübbe siste görünmez duruyor."],
        ["Slowly I pull the smooth iron blade.", "Yavaşça pürüzsüz demir kılıcı çekiyorum."],
        ["No disguise saves a bad man.", "Hiçbir kılık bir haini kurtarmaz."]
      ],
      story: {
        title: "Bölüm 17: İçerideki Katil",
        image: "assets/a1-s17.jpg",
        en: "Thick smoke is in the wide hall. I wear a black glove over my red rune. Mira hides her face in her red scarf. We move quietly down a narrow dark hallway under the wall. Fast, a man in a cracked white mask hits from darkness! A hidden blade cuts my coat! I block his steel. He falls back — his mask cracks open. I stop cold. It is Master Kael's guard! He dies slowly... and whispers: \"Kael opened the north gate.\"",
        tr: "Kalın duman geniş salonu dolduruyor. Kırmızı rünümün üzerine siyah eldiven takıyorum. Mira yüzünü kırmızı atkısına gizliyor. Duvarın altındaki dar karanlık geçitte sessizce ilerliyoruz. Aniden çatlak beyaz maskeli bir adam karanlıktan saldırıyor! Gizli bir bıçak ceketimi kesiyor! Çeliğini blokluyorum. Geri düşüyor — maskesi kırılıp açılıyor. Donup kalıyorum. Bu Komutan Kael'in muhafızı! Yavaşça ölüyor... ve fısıldıyor: \"Kuzey kapısını Kael açtı.\"",
        cliffhanger: "Ölen suikastçı son nefesinde korkunç gerçeği fısıldıyor: kuzey kapısını Kael açtı!",
        questions: [
          { q: "Suikastçı maskesi kırılınca kim çıkıyor?", options: ["Toma", "Kael'in muhafızı", "Vael"], answer: 1 },
          { q: "Ölmeden önce ne fısıldıyor?", options: ["Kuzey kapısını Kael açtı", "Kaçın", "Yemek burada"], answer: 0 }
        ]
      }
    }),

    // ===================== SET 18 (511–540): Düşen Hatlar =====================
    makeSet({
      id: "a1-s18",
      order: 18,
      title: "Set 18: Çöküş",
      theme: "Geri çekilme, kuşatma ve son geçit",
      words: [
        ["journey", "yolculuk", "A grim journey.", "Kasvetli bir yolculuk."],
        ["travel", "ilerlemek / gitmek", "Travel through blood.", "Kan içinden ilerle."],
        ["camp", "kamp", "The camp burns.", "Kamp yanıyor."],
        ["tent", "çadır", "Dead in the tent.", "Çadırda ölüler."],
        ["wagon", "araba", "A burned wagon.", "Yanmış erzak arabası."],
        ["wheelpath", "tekerlek izi", "Blood on wheelpath.", "Tekerlek izinde kan."],
        ["mountain", "dağ", "Black cold mountains.", "Siyah soğuk dağlar."],
        ["valley", "vadi", "A dead ash valley.", "Ölü kül vadisi."],
        ["cave", "mağara", "A dark blood cave.", "Karanlık kan mağarası."],
        ["tunnel", "tünel", "Run the narrow tunnel!", "Dar tünelden koş!"],
        ["cliff", "uçurum", "Fall off the cliff!", "Uçurumdan düş!"],
        ["border", "sınır", "The north border falls.", "Kuzey sınırı düşüyor."],
        ["stepout", "dışarı çıkmak", "Stepout into smoke.", "Dumana dışarı çık."],
        ["reach", "ulaşmak", "Reach the tunnel!", "Tünele ulaş!"],
        ["arrive", "varmak", "Fiends arrive fast.", "İblisler hızlı varıyor."],
        ["return", "dönmek", "Never return here.", "Buraya asla dönme."],
        ["hurry", "acele etmek", "Hurry or die!", "Acele et ya da öl!"],
        ["ahead", "ileride", "Death waits ahead.", "Ölüm ileride bekliyor."],
        ["behind", "arkada", "Blood behind us.", "Arkamızda kan."],
        ["around", "etrafında", "Fiends all around!", "Her tarafımız iblis!"],
        ["toward", "doğru", "Run toward the cliff!", "Uçuruma doğru koş!"],
        ["across", "karşıya", "Cross the ash valley!", "Kül vadisinden geç!"],
        ["beyond", "ötesinde", "Beyond the dead wall.", "Ölü duvarın ötesinde."],
        ["distance", "mesafe", "Short distance left.", "Kısa mesafe kaldı."],
        ["speed", "hız", "Run with speed!", "Hızla koş!"],
        ["direction", "yön", "No clear direction.", "Net bir yön yok."],
        ["guide", "yol göstermek", "Toma guides us.", "Toma yol gösteriyor."],
        ["pack", "toplamak", "Pack steel only.", "Sadece çelik topla."],
        ["rest", "dinlenmek", "No rest tonight.", "Bu gece dinlenmek yok."],
        ["continue", "devam etmek", "Continue or die.", "Devam et ya da öl."]
      ],
      sentences: [
        ["The camp burns and tents are dead ash.", "Kamp yanıyor, çadırlar ölü kül."],
        ["Hurry! Fiends arrive all around us!", "Acele et! İblisler her tarafımızda!"],
        ["We run across the dark ash valley.", "Karanlık kül vadisinden karşıya koşuyoruz."],
        ["Reach the narrow tunnel before dawn!", "Şafaktan önce dar tünele ulaş!"],
        ["Blood lies behind and death waits ahead.", "Arkamızda kan, önümüzde ölüm bekliyor."],
        ["Do not fall from the high black cliff.", "Yüksek kara uçurumdan düşme."],
        ["No rest tonight. Continue toward Vaelguard!", "Bu gece dinlenme yok. Vaelguard'a doğru devam et!"],
        ["Only a short distance to the cave.", "Mağaraya sadece kısa bir mesafe var."],
        ["Toma guides us in the thick smoke.", "Toma kalın dumanda bize yol gösteriyor."],
        ["Never return to the fallen border.", "Düşen sınıra asla dönme."]
      ],
      story: {
        title: "Bölüm 18: Çember",
        image: "assets/a1-s18.jpg",
        en: "The camp burns! Dead men lie near broken wagons. \"Kael betrayed us!\" I call to Toma. His face turns grim. \"Hurry! Run the tunnel!\" Fiends are all around us. We run at full speed across the ash valley toward a dark cave at the cliff. Behind us, Blackwall burns red under the black mountain sky. A short distance left! Then a big shadow falls ahead — blocking the tunnel mouth!",
        tr: "Kamp yanıyor! Kırık arabaların yanında ölü adamlar yatıyor. \"Kael bize ihanet etti!\" diye bağırıyorum Toma'ya. Yüzü kararıyor. \"Acele edin! Tünelden koşun!\" İblisler her tarafımızda. Kara uçurumdaki karanlık mağaraya doğru tüm hızımızla kül vadisini geçiyoruz. Arkamızda Blackwall kara dağ gökyüzüne karşı kırmızı yanıyor. Kısa bir mesafe kaldı! Sonra dev bir gölge tam önümüze iniyor — tünel ağzını kapatıyor!",
        cliffhanger: "Tünele ulaşmaya birkaç adım kala dev bir iblis komutanı yolu kesiyor!",
        questions: [
          { q: "Ren Toma'ya kimin ihanet ettiğini söylüyor?", options: ["Mira", "Kael", "Babası"], answer: 1 },
          { q: "Tünel ağzını ne kapatıyor?", options: ["Dev bir gölge", "Kırık bir araba", "Yağmur"], answer: 0 }
        ]
      }
    }),

    // ===================== SET 19 (541–570): Toma'nın Ölümü =====================
    makeSet({
      id: "a1-s19",
      order: 19,
      title: "Set 19: Son Kalkan",
      theme: "Ölümüne dövüş ve ilk büyük yoldaş kaybı",
      words: [
        ["battle", "çarpışma / savaş", "The battle breaks.", "Çarpışma kopuyor."],
        ["danger", "tehlike", "Deadly danger ahead.", "İleride ölümcül tehlike."],
        ["warrior", "savaşçı", "A giant dark warrior.", "Dev karanlık savaşçı."],
        ["strike", "saldırmak / vurmak", "Strike hard now!", "Şimdi sert vur!"],
        ["attack", "saldırı", "Block the attack!", "Saldırıyı blokla!"],
        ["defend", "savunmak", "Defend the tunnel!", "Tüneli savun!"],
        ["dodge", "kaçınmak", "Dodge left fast!", "Hızlı sola kaçın!"],
        ["crash", "çarpmak", "Iron crashes hard.", "Demir sert çarpıyor."],
        ["falldown", "yere düşmek", "Toma falls down.", "Toma yere düşüyor."],
        ["roar", "kükremek", "The beast roars.", "Canavar kükrüyor."],
        ["scream", "çığlık atmak", "Mira screams out.", "Mira çığlık atıyor."],
        ["bleed", "kanamak", "He bleeds fast.", "Hızla kanıyor."],
        ["weakly", "zayıfça", "He speaks weakly.", "Zayıfça konuşuyor."],
        ["stronger", "daha güçlü", "Rage grows stronger.", "Öfke daha güçlü büyüyor."],
        ["courage", "cesaret", "Hold steel courage.", "Çelik cesaretini tut."],
        ["choice", "seçim", "A cruel choice.", "Acımasız bir seçim."],
        ["risk", "risk", "Risk your life.", "Hayatını riske at."],
        ["chance", "şans", "One last chance.", "Son bir şans."],
        ["moment", "an", "One deadly moment.", "Ölümcül bir an."],
        ["sudden", "ani", "A sudden red blade!", "Ani bir kırmızı kılıç!"],
        ["darklord", "karanlık kral", "Vael the darklord.", "Karanlık kral Vael."],
        ["servant", "hizmetkar", "A servant of Vael.", "Vael'in hizmetkarı."],
        ["defeat", "yenmek / yenilgi", "Defeat or die.", "Yen ya da öl."],
        ["victory", "zafer", "No sweet victory.", "Tatlı zafer yok."],
        ["wound", "yara", "A deep red wound.", "Derin kırmızı yara."],
        ["standup", "ayağa kalkmak", "Standup and kill!", "Ayağa kalk ve öldür!"],
        ["neverstop", "asla durma", "Neverstop moving!", "Hareket etmeyi asla bırakma!"],
        ["togethernow", "şimdi birlikte", "Strike togethernow!", "Şimdi birlikte vur!"],
        ["glowing", "parlayan", "My glowing red arm.", "Parlayan kırmızı kolum."],
        ["awake", "uyanmış", "The curse is awake!", "Lanet uyandı!"]
      ],
      sentences: [
        ["The battle breaks at the dark tunnel.", "Çarpışma karanlık tünelde kopuyor."],
        ["A servant of darklord Vael roars.", "Karanlık kral Vael'in hizmetkarı kükrüyor."],
        ["Dodge the sudden black blade!", "Ani siyah kılıçtan kaçın!"],
        ["Toma lifts his shield to defend us.", "Toma bizi savunmak için kalkanını kaldırıyor."],
        ["Steel crashes hard. A deep wound bleeds.", "Çelik sert çarpıyor. Derin yara kanıyor."],
        ["Toma falls down and speaks weakly.", "Toma yere düşüp zayıfça konuşuyor."],
        ["Mira screams: neverstop! Run!", "Mira çığlık atıyor: asla durma! Koş!"],
        ["My glowing curse grows stronger now.", "Parlayan lanetim şimdi daha güçlü büyüyor."],
        ["Standup! No sweet victory tonight.", "Ayağa kalk! Bu gece tatlı zafer yok."],
        ["The dark power is awake!", "Karanlık güç uyandı!"]
      ],
      story: {
        title: "Bölüm 19: Toma'nın Son Duruşu",
        image: "assets/a1-s19.jpg",
        en: "A big dark warrior — servant of the darklord Vael — roars! His black blade crashes down. Toma steps in front and lifts his shield to defend us. Iron breaks! A deep deadly wound cuts Toma's chest. He bleeds fast and falls down! I scream. \"Run, Ren! Go!\" Toma gasps weakly. \"Do not look back!\" Dark red rage burns inside me! My glowing curse grows stronger than ever! I standup and strike through the warrior's skull! The beast dies — no victory. Toma is gone. Dead in the ash.",
        tr: "Dev bir savaşçı — karanlık kral Vael'in hizmetkarı — kükrüyor! Siyah kılıcı aşağı iniyor. Toma önümüze geçip bizi savunmak için kalkanını kaldırıyor. Demir kırılıyor! Derin, ölümcül bir yara Toma'nın göğsünü yarıyor. Hızla kanayıp yere düşüyor! Çığlık atıyorum. \"Koş Ren! Git!\" Toma zayıfça nefes alıyor. \"Geriye bakma!\" İçimde saf kara bir öfke patlıyor! Parlayan lanetim her zamankinden güçlü büyüyor! Ayağa kalkıp savaşçının kafatasını yarıyorum! Canavar ölüyor — ama ortada zafer yok. Toma gitti. Küllerin içinde öldü.",
        cliffhanger: "Ren düşmanı parçaladı — ama sadık yoldaşı Toma küllerin içinde hayatını kaybetti!",
        questions: [
          { q: "Ren ve Mira'yı kurtarmak için kendini feda eden kimdir?", options: ["Kael", "Toma", "Vael"], answer: 1 },
          { q: "Toma'nın son sözleri nedir?", options: ["Koş Ren! Geriye bakma!", "Savaşı bırak", "Geri dön"], answer: 0 }
        ]
      }
    }),

    // ===================== SET 20 (571–600): A1 Finali — Kül Kralı =====================
    makeSet({
      id: "a1-s20",
      order: 20,
      title: "Set 20: Kül Kralı (A1 Finali)",
      theme: "İlk büyük yüzleşme, korkunç gerçek ve A2'ye geçiş",
      words: [
        ["seal", "mühür", "The blood seal cracks!", "Kan mührü çatlıyor!"],
        ["altar", "sunak", "A dark blood altar.", "Karanlık kan sunağı."],
        ["ashking", "kül kralı", "The ashking stands.", "Kül kralı duruyor."],
        ["rift", "yarık", "The red rift opens.", "Kızıl yarık açılıyor."],
        ["portal", "geçit", "A black portal burns.", "Kara geçit yanıyor."],
        ["realm", "diyar", "A bleeding realm.", "Kanayan bir diyar."],
        ["legend", "efsane", "No dead legend.", "Ölü efsane yok."],
        ["destiny", "kader", "A cruel destiny.", "Acımasız bir kader."],
        ["oath", "yemin", "A grim blood oath.", "Kasvetli kan yemini."],
        ["bond", "bağ", "A dark cursed bond.", "Karanlık lanetli bağ."],
        ["memory", "anı", "A dead brother's memory.", "Ölü bir dostun anısı."],
        ["revenge", "intikam", "Live for revenge.", "İntikam için yaşa."],
        ["echo", "yankı", "A cold echo calls.", "Soğuk bir yankı çağırıyor."],
        ["thunderbolt", "yıldırım", "Red thunderbolt hits.", "Kırmızı yıldırım çarpıyor."],
        ["horizon", "ufuk", "Ash on the horizon.", "Ufukta kül."],
        ["dawnlight", "şafak ışığı", "Pale red dawnlight.", "Solgun kırmızı şafak ışığı."],
        ["soar", "yükselmek", "Smoke soars high.", "Duman yükseğe yükseliyor."],
        ["unlock", "açmak", "Unlock the curse.", "Laneti aç."],
        ["awaken", "uyandırmak", "Awaken the fiend.", "İblisi uyandır."],
        ["claim", "talep etmek", "Vael claims the wall.", "Vael duvarı ele geçiriyor."],
        ["beginnew", "yeniden başlamak", "A dark war beginnew.", "Karanlık savaş yeniden başlar."],
        ["forever", "sonsuza dek", "Dead forever.", "Sonsuza dek ölü."],
        ["fearless", "korkusuz", "Cold and fearless.", "Soğuk ve korkusuz."],
        ["shining", "parlayan", "Shining red cracks.", "Parlayan kırmızı çatlaklar."],
        ["brokenworld", "kırık dünya", "A grim brokenworld.", "Kasvetli kırık dünya."],
        ["ironoath", "demir yemin", "Keep the ironoath.", "Demir yemini tut."],
        ["lastword", "son söz", "One cold lastword.", "Tek soğuk son söz."],
        ["nextroad", "sonraki yol", "A bloody nextroad.", "Kanlı sonraki yol."],
        ["rising", "yükselen", "A rising red storm.", "Yükselen kırmızı fırtına."],
        ["alive", "hayatta", "Still alive. Barely.", "Hala hayatta. Zar zor."]
      ],
      sentences: [
        ["The red rift opens above the fallen wall.", "Kızıl yarık yıkık duvarın üzerinde açılıyor."],
        ["The ashking stands before the blood altar.", "Kül kralı kan sunağının önünde duruyor."],
        ["Toma is dead forever. Revenge burns.", "Toma sonsuza dek öldü. İntikam yanıyor."],
        ["I take an ironoath on the cold stone.", "Soğuk taşta demir bir yemin ediyorum."],
        ["Our cursed bond wakes in red thunderbolt.", "Lanetli bağımız kırmızı yıldırımda uyanıyor."],
        ["Ash covers the pale dawnlight horizon.", "Kül solgun şafak ufkunu kaplıyor."],
        ["I am still alive — fearless and cold.", "Hala hayattayım — korkusuz ve soğuk."],
        ["Vael leaves one cold echo and lastword.", "Vael tek soğuk yankı ve son söz bırakıyor."],
        ["A dark nextroad waits in this brokenworld.", "Bu kırık dünyada kanlı bir sonraki yol bekliyor."]
      ],
      story: {
        title: "Bölüm 20: A1 Finali — Kül Kralı",
        image: "assets/a1-s20.jpg",
        en: "Toma's shield lies broken in the ash. I stand with blood on my face — still alive. Pale red dawnlight cuts the sky. Suddenly, a red rift opens above the cliff! A tall shadow in black armor steps out. Cracked mask. Cold dead eyes. The ashking — Vael! My cursed seal burns in pain. Vael looks down at my arm. \"You still carry my blood, little brother?\" My breath freezes! Brother?! I fall back in fear. Behind him, a portal closes. One cold echo hits the horizon: \"Find me in Eldor — before Kael kills you first!\"",
        tr: "Toma'nın kalkanı küllerin içinde kırık yatıyor. Yüzümde kanla ayaktayım — hala hayatta. Solgun kırmızı şafak ışığı gökyüzünü yarıyor. Aniden uçurumun üzerinde kızıl bir yarık açılıyor! Siyah zırhlı uzun bir siluet dışarı çıkıyor. Çatlak maske. Boş ölü gözler. Kül kralı — Vael! Lanetli mührüm acı içinde yanıyor. Vael koluma bakıyor. \"Hala benim kanımı mı taşıyorsun, küçük kardeş?\" Nefesim donuyor! Kardeş mi?! Şok içinde geri düşüyorum. Arkasında portal kapanıyor. Tek soğuk bir yankı ufka çarpıyor: \"Beni Eldor'da bul — Kael seni benden önce öldürmeden!\"",
        cliffhanger: "BÜYÜK TWIST: Kül Kralı Vael, Ren'in öldüğünü sandığı ağabeyi çıktı — ve Kael'in infaz emri peşlerinde! (Devamı A2'de...)",
        questions: [
          { q: "Vael bölüm sonunda Ren'e ne diye sesleniyor?", options: ["Küçük kardeş", "Öğrenci", "Asker"], answer: 0 },
          { q: "Vael Ren'i kime karşı uyarıyor?", options: ["Toma", "Kael", "Mira"], answer: 1 }
        ]
      }
    })
  ];

  window.LINGUA_A1.sets.push(...part2);
})();
