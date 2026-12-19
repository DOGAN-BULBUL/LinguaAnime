// LinguaAnime — A1 Part 2 (Sets 11–20, Words 301–600)
(function () {
  const { makeSet } = window.LINGUA_A1._helpers;

  const part2 = [
    // ===================== SET 11 (301–330): Ev & Eşyalar =====================
    makeSet({
      id: "a1-s11",
      order: 11,
      title: "Set 11: Eski Köprü Evi",
      theme: "Ev, odalar ve gizemli eşyalar",
      words: [
        ["roof", "çatı", "Rain hits the roof.", "Yağmur çatıya vuruyor."],
        ["window", "pencere", "Look out the window.", "Pencereden dışarı bak."],
        ["chair", "sandalye", "A broken wood chair.", "Kırık ahşap sandalye."],
        ["bed", "yatak", "An old dusty bed.", "Eski tozlu bir yatak."],
        ["box", "kutu", "Open the iron box.", "Demir kutuyu aç."],
        ["bag", "çanta", "Check my small bag.", "Küçük çantamı kontrol et."],
        ["bottle", "şişe", "A glass water bottle.", "Cam bir su şişesi."],
        ["mirror", "ayna", "Look in the mirror.", "Aynaya bak."],
        ["clock", "saat (duvar)", "The clock stops.", "Saat duruyor."],
        ["lamp", "lamba", "Light the old lamp.", "Eski lambayı yak."],
        ["candle", "mum", "One small candle.", "Bir küçük mum."],
        ["stairs", "merdiven", "Climb the dark stairs.", "Karanlık merdivenleri çık."],
        ["wood", "ahşap / odun", "Old dry wood.", "Eski kuru odun."],
        ["iron", "demir", "A heavy iron lock.", "Ağır bir demir kilit."],
        ["glass", "cam", "A broken glass window.", "Kırık cam pencere."],
        ["rope", "ip", "Pull the long rope.", "Uzun ipi çek."],
        ["chest", "sandık", "A hidden gold chest.", "Gizli altın sandık."],
        ["dust", "toz", "Thick gray dust.", "Kalın gri toz."],
        ["empty", "boş", "The room is empty.", "Oda boş."],
        ["full", "dolu", "The chest is full.", "Sandık dolu."],
        ["broken", "kırık", "A broken stone door.", "Kırık taş kapı."],
        ["clean", "temiz", "Clean the mirror.", "Aynayı temizle."],
        ["dirty", "kirli", "My coat is dirty.", "Ceketim kirli."],
        ["inside", "içinde / içeri", "Look inside the box.", "Kutunun içine bak."],
        ["outside", "dışarıda / dışarı", "Stay outside now.", "Şimdi dışarıda kal."],
        ["above", "yukarıda", "A star above us.", "Üzerimizde bir yıldız."],
        ["below", "aşağıda", "Dark stairs below.", "Aşağıda karanlık merdiven."],
        ["hideout", "sığınak", "A quiet hideout.", "Sessiz bir sığınak."],
        ["search", "aramak", "Search this room.", "Bu odayı ara."],
        ["bring", "getirmek", "Bring the lamp here.", "Lambayı buraya getir."]
      ],
      sentences: [
        ["The old hideout has a broken roof.", "Eski sığınağın kırık bir çatısı var."],
        ["Cold wind blows through the glass window.", "Soğuk rüzgar cam pencereden esiyor."],
        ["We bring a candle and a small lamp.", "Bir mum ve küçük bir lamba getiriyoruz."],
        ["Heavy dust is on the chair and the bed.", "Kalın toz sandalyeyi ve yatağı kaplıyor."],
        ["Search inside the heavy iron box.", "Ağır demir kutunun içini ara."],
        ["The mirror on the wall is dirty.", "Duvardaki ayna kirli."],
        ["I climb the dark wood stairs.", "Karanlık ahşap merdivenleri çıkıyorum."],
        ["Below the floor is a quiet chest.", "Zeminin altında gizli bir sandık var."],
        ["The bottle in my bag is empty.", "Çantamdaki şişe boş."],
        ["Stay outside — the clock is red!", "Dışarıda kal — saat kırmızı!"]
      ],
      story: {
        title: "Bölüm 11: Kırık Aynadaki Sır",
        image: "assets/a1-s11.jpg",
        en: "We enter the empty hideout to stay dry. Broken glass windows shake in the wind, and dust is on a chair, a bed, and a clock. Lyra lights a small candle and a lamp. \"Search inside,\" she says. I look below the wood stairs and find a heavy iron chest! It is full of old maps and a long rope. On the wall, I clean a dirty mirror. Wait — inside the mirror, I do not see my eyes! I see a red light and Malrik's dark eyes looking back at me!",
        tr: "Kuru kalmak için boş sığınağa giriyoruz. Kırık cam pencereler rüzgarda titriyor ve toz bir sandalyeyi, yatağı ve saati kaplıyor. Lyra küçük bir mum ve lamba yakıyor. \"İçeriyi ara,\" diyor. Ahşap merdivenlerin altına bakıp ağır bir demir sandık buluyorum! İçi eski haritalar ve uzun bir iple dolu. Duvardaki kirli aynayı temizliyorum. Dur — aynanın içinde kendi yüzümü görmüyorum! Kırmızı bir taç ve bana bakan Malrik'in karanlık gözlerini görüyorum!",
        cliffhanger: "Ayna Kaito'yu değil, kırmızı taçlı Malrik'in gözlerini gösteriyor!",
        questions: [
          { q: "Kaito merdivenlerin altında ne buluyor?", options: ["Kırık bir sandalye", "Ağır bir demir sandık", "Bir su şişesi"], answer: 1 },
          { q: "Aynayı temizleyince içinde ne görüyor?", options: ["Kendi yüzünü", "Malrik'in karanlık gözlerini", "Solmere köyünü"], answer: 1 }
        ]
      }
    }),

    // ===================== SET 12 (331–360): Vücut & Algı =====================
    makeSet({
      id: "a1-s12",
      order: 12,
      title: "Set 12: Gölge İzleri",
      theme: "Vücut bölümleri, duyular ve takip",
      words: [
        ["head", "baş / kafa", "Keep your head low.", "Başını alçak tut."],
        ["face", "yüz", "I see his face.", "Yüzünü görüyorum."],
        ["hair", "saç", "Silver white hair.", "Gümüş beyaz saç."],
        ["ear", "kulak", "My ears hear steps.", "Kulaklarım adım duyuyor."],
        ["nose", "burun", "Wolves use their nose.", "Kurtlar burunlarını kullanır."],
        ["mouth", "ağız", "Close your mouth.", "Ağzını kapat."],
        ["neck", "boyun", "A mark on my neck.", "Boynumda bir iz."],
        ["shoulder", "omuz", "Ignis sits on my shoulder.", "Ignis omzumda oturuyor."],
        ["arm", "kol", "Hold my arm tight.", "Kolumu sıkı tut."],
        ["leg", "bacak", "My legs are tired.", "Bacaklarım yorgun."],
        ["foot", "ayak", "Watch your foot!", "Ayağına dikkat et!"],
        ["blood", "kan", "A drop of blood.", "Bir damla kan."],
        ["skin", "deri / ten", "Warm glowing skin.", "Sıcak parlayan ten."],
        ["body", "vücut", "My body shakes.", "Vücudum titriyor."],
        ["pain", "acı / ağrı", "I feel no pain.", "Acı hissetmiyorum."],
        ["smell", "koku / koklamak", "I smell smoke!", "Duman kokusu alıyorum!"],
        ["taste", "tat / tatmak", "Sweet warm taste.", "Tatlı sıcak tat."],
        ["sound", "ses", "A low shadow sound.", "Alçak bir gölge sesi."],
        ["sense", "hissetmek / duyu", "I sense danger.", "Tehlike seziyorum."],
        ["watch", "izlemek / dikkat etmek", "Watch the dark door.", "Karanlık kapıyı izle."],
        ["turnhead", "dönüp bakmak", "Do not turnhead!", "Arkana dönüp bakma!"],
        ["whisper", "fısıldamak", "Whisper to me.", "Bana fısılda."],
        ["shout", "bağırmak", "Do not shout now!", "Şimdi bağırma!"],
        ["chase", "kovalamak", "Wolves chase us!", "Kurtlar bizi kovalıyor!"],
        ["escape", "kaçmak / kurtulmak", "We must escape now.", "Şimdi kaçmalıyız."],
        ["sharp", "keskin", "Sharp black claws.", "Keskin siyah pençeler."],
        ["tight", "sıkı", "Hold the rope tight.", "İpi sıkı tut."],
        ["quick", "çabuk / hızlı", "Be quick, Kaito!", "Çabuk ol, Kaito!"],
        ["nearer", "daha yakın", "The wolf is nearer.", "Kurt daha yakın."],
        ["smoke", "duman", "Black smoke rises.", "Siyah duman yükseliyor."]
      ],
      sentences: [
        ["Keep your head low and your mouth silent.", "Başını alçak, ağzını sessiz tut."],
        ["My ears hear a sharp sound outside.", "Kulaklarım dışarıda keskin bir ses duyuyor."],
        ["I smell black smoke in the night air.", "Gece havasında siyah duman kokusu alıyorum."],
        ["Ignis jumps to my left shoulder.", "Ignis sol omzuma zıplıyor."],
        ["Lyra whispers, hold my arm tight.", "Lyra fısıldıyor, kolumu sıkı tut."],
        ["My legs feel heavy pain after running.", "Bacaklarım koşmaktan ağır acı hissediyor."],
        ["I sense a shadow wolf nearer to us.", "Bize daha yakın bir gölge kurdu seziyorum."],
        ["Be quick — we must escape now!", "Çabuk ol — şimdi kaçmalıyız!"],
        ["Do not shout when they chase us.", "Bizi kovalarken bağırma."],
        ["Silver hair shines under the moon.", "Gümüş saç ayın altında parlıyor."]
      ],
      story: {
        title: "Bölüm 12: Av Başlıyor",
        image: "assets/a1-s12.jpg",
        en: "I break the mirror with a sharp stone. \"Quick!\" Lyra whispers. My ears hear loud steps outside. I smell black smoke! Three shadow wolves chase our smell down the road. We escape through the back window. My legs feel pain, and my body shakes. Ignis holds tight to my shoulder. \"Do not shout!\" I say. Then I sense something nearer! A sharp bite is on my arm. A small drop of blood falls on my skin — and fast, the ground below our feet turns to gold light!",
        tr: "Aynayı keskin bir taşla kırıyorum. \"Çabuk!\" diye fısıldıyor Lyra. Kulaklarım dışarıda yüksek adımlar duyuyor. Siyah duman kokusu alıyorum! Üç gölge kurt kokumuzu yoldan aşağı kovalıyor. Arka pencereden kaçıyoruz. Bacaklarım acıyor ve vücudum titriyor. Ignis omzuma sıkı tutunuyor. \"Bağırma!\" diyorum. Sonra daha yakın bir şey seziyorum! Keskin bir pençe koluma çarpıyor. Tenime küçük bir damla kan düşüyor — ve aniden ayaklarımızın altındaki toprak altın ışığa dönüşüyor!",
        cliffhanger: "Kaito'nun kanı toprağa değdiği an kadim bir altın ışık uyanıyor!",
        questions: [
          { q: "Onları kovalayanlar kimlerdir?", options: ["Üç gölge kurt", "Köylüler", "Kuşlar"], answer: 0 },
          { q: "Kaito'nun kanı yere düşünce ne oluyor?", options: ["Yağmur duruyor", "Toprak altın ışığa dönüşüyor", "Ayna düzeliyor"], answer: 1 }
        ]
      }
    }),

    // ===================== SET 13 (361–390): Okul & Öğrenme =====================
    makeSet({
      id: "a1-s13",
      order: 13,
      title: "Set 13: Yıldız Akademisi",
      theme: "Okul, kitaplar ve büyü eğitimi",
      words: [
        ["academy", "akademi", "Starfall is a great academy.", "Starfall harika bir akademi."],
        ["school", "okul", "A magic school.", "Bir büyü okulu."],
        ["class", "sınıf / ders", "My first class starts.", "İlk dersim başlıyor."],
        ["lesson", "ders", "Learn this lesson.", "Bu dersi öğren."],
        ["teacher", "öğretmen", "Our wise teacher.", "Bilge öğretmenimiz."],
        ["master", "usta", "Master Orin waits.", "Usta Orin bekliyor."],
        ["book", "kitap", "Open the red book.", "Kırmızı kitabı aç."],
        ["page", "sayfa", "Read page seven.", "Yedinci sayfayı oku."],
        ["word", "kelime", "Say the magic word.", "Büyülü kelimeyi söyle."],
        ["write", "yazmak", "Write your name.", "Adını yaz."],
        ["read", "okumak", "Read the old map.", "Eski haritayı oku."],
        ["learn", "öğrenmek", "Learn fast, Kaito.", "Hızlı öğren, Kaito."],
        ["study", "çalışmak", "Study every night.", "Her gece çalış."],
        ["teach", "öğretmek", "Teach me magic.", "Bana büyü öğret."],
        ["test", "sınav / test", "Pass the first test.", "İlk testi geç."],
        ["answer", "cevap / cevaplamak", "Find the true answer.", "Doğru cevabı bul."],
        ["question", "soru", "One hard question.", "Bir zor soru."],
        ["desk", "sıra / masa", "Books on the desk.", "Sıranın üzerinde kitaplar."],
        ["pen", "kalem", "A gold pen.", "Altın bir kalem."],
        ["paper", "kağıt", "Old white paper.", "Eski beyaz kağıt."],
        ["library", "kütüphane", "The grand library.", "Büyük kütüphane."],
        ["hall", "salon / koridor", "The bright star hall.", "Parlak yıldız salonu."],
        ["hallway", "koridor", "Run down the hallway.", "Koridordan aşağı koş."],
        ["bell", "zil", "The academy bell rings.", "Akademi zili çalıyor."],
        ["ring", "çalmak (zil)", "Hear the bell ring.", "Zilin çalışını duy."],
        ["wise", "bilge", "A wise old master.", "Bilge yaşlı bir usta."],
        ["magic", "büyü / sihir", "Real magic is here.", "Gerçek büyü burada."],
        ["spell", "büyü / tılsım", "A simple fire spell.", "Basit bir ateş büyüsü."],
        ["rune", "rün / işaret", "A glowing rune.", "Parlayan bir rün."],
        ["secret", "sır", "Keep this secret.", "Bu sırrı sakla."]
      ],
      sentences: [
        ["The gold light saves us near the academy.", "Altın ışık bizi akademi yakınında kurtarıyor."],
        ["Starfall is a magic school in the north.", "Starfall kuzeyde bir büyü okulu."],
        ["We walk into a big library and star hall.", "Büyük kütüphaneye ve yıldız salonuna yürüyoruz."],
        ["The wise teacher waits in class.", "Bilge öğretmen sınıfta bekliyor."],
        ["Read page ten of the old book.", "Eski kitabın onuncu sayfasını oku."],
        ["Write the magic word on white paper.", "Büyülü kelimeyi beyaz kağıda yaz."],
        ["Master Orin teaches a good fire spell.", "Usta Orin basit bir ateş büyüsü öğretiyor."],
        ["I study the glowing rune on my desk.", "Sıramdaki parlayan rünü çalışıyorum."],
        ["The bell rings before our first test.", "İlk testimizden önce zil çalıyor."],
        ["Keep this question and answer a secret.", "Bu soru ve cevabı sır olarak sakla."]
      ],
      story: {
        title: "Bölüm 13: Starfall Kapıları",
        image: "assets/a1-s13.jpg",
        en: "The gold light saves us from the wolves! Near us, the big gate of Starfall stands tall under the morning stars. Inside this magic academy, students walk down bright hallways to class. A loud bell rings. We enter the quiet library. Old books glow with magic runes! \"Welcome, young student,\" a wise voice says. An old teacher in blue stands near a desk. \"I am Master Orin. I must see your hand. Today you will learn a secret spell — and take your first test!\"",
        tr: "Altın ışık bizi kurtlardan kurtarıyor! İleride Starfall'ın görkemli kapısı sabah yıldızlarının altında dimdik duruyor. Bu büyü akademisinin içinde öğrenciler aydınlık koridorlardan sınıflara yürüyor. Yüksek bir zil çalıyor. Sessiz kütüphaneye giriyoruz. Kitap rafları büyülü rünlerle ışıldıyor! \"Hoş geldin genç öğrenci,\" diyor bilge bir ses. Mavi cübbeli yaşlı bir öğretmen bir sıranın yanında duruyor. \"Ben Usta Orin. Bana elini göster. Bugün gizli bir büyü öğrenecek — ve ilk sınavına gireceksin!\"",
        cliffhanger: "Usta Orin, Kaito'nun elindeki rünü görmek ve onu hemen sınamak istiyor!",
        questions: [
          { q: "Starfall'da onları karşılayan bilge öğretmen kimdir?", options: ["Malrik", "Usta Orin", "Lyra'nın babası"], answer: 1 },
          { q: "Kütüphanedeki raflarda ne ışıldıyor?", options: ["Mumlar", "Büyülü rünler", "Elmalar"], answer: 1 }
        ]
      }
    }),

    // ===================== SET 14 (391–420): İşler & Eylemler =====================
    makeSet({
      id: "a1-s14",
      order: 14,
      title: "Set 14: Usta Orin'in Sınavı",
      theme: "Eylemler, roller ve güç testi",
      words: [
        ["work", "çalışmak / iş", "Work hard today.", "Bugün çok çalış."],
        ["try", "denemek", "Try with all your heart.", "Tüm kalbinle dene."],
        ["use", "kullanmak", "Use your fire power.", "Ateş gücünü kullan."],
        ["make", "yapmak / oluşturmak", "Make a small light.", "Küçük bir ışık yap."],
        ["build", "inşa etmek", "Build a strong wall.", "Güçlü bir duvar kur."],
        ["guard", "muhafız / korumak", "Guard the academy gate.", "Akademi kapısını koru."],
        ["hunter", "avcı", "A dark shadow hunter.", "Karanlık bir gölge avcısı."],
        ["knight", "şövalye", "A brave knight stands.", "Cesur bir şövalye duruyor."],
        ["doctor", "doktor / şifacı", "Call the doctor now.", "Şimdi doktoru çağır."],
        ["healer", "şifacı", "The healer saves him.", "Şifacı onu kurtarıyor."],
        ["leader", "lider", "Be a good leader.", "İyi bir lider ol."],
        ["power", "güç", "Feel the magic power.", "Büyü gücünü hisset."],
        ["force", "kuvvet", "A dark cold force.", "Karanlık soğuk bir kuvvet."],
        ["begin", "başlamak", "Begin the test now.", "Şimdi testi başlat."],
        ["finish", "bitirmek", "Finish your lesson.", "Dersini bitir."],
        ["win", "kazanmak", "We will win this!", "Bunu kazanacağız!"],
        ["lose", "kaybetmek", "Do not lose hope.", "Umudunu kaybetme."],
        ["fail", "başarısız olmak", "We cannot fail.", "Başarısız olamayız."],
        ["pass", "geçmek", "Pass the fire test.", "Ateş testini geç."],
        ["show", "göstermek", "Show your true power.", "Gerçek gücünü göster."],
        ["lead", "öncülük etmek", "Lead us to safety.", "Bizi güvenliğe götür."],
        ["protect", "korumak", "Protect your friends.", "Arkadaşlarını koru."],
        ["fight", "savaşmak / dövüşmek", "Fight the dark force.", "Karanlık kuvvetle savaş."],
        ["train", "eğitim almak", "Train every morning.", "Her sabah çalış."],
        ["choose", "seçmek", "Choose your path.", "Yolunu seç."],
        ["decide", "karar vermek", "Decide right now.", "Hemen şimdi karar ver."],
        ["think", "düşünmek", "Think before you move.", "Hareket etmeden önce düşün."],
        ["believe", "inanmak", "I believe in you.", "Sana inanıyorum."],
        ["focus", "odaklanmak", "Focus on the rune.", "Rüne odaklan."],
        ["rise", "yükselmek", "Rise, young hero!", "Yüksel, genç kahraman!"]
      ],
      sentences: [
        ["The healer helps the hurt arm quickly.", "Şifacı yaralı kola çabuk yardım ediyor."],
        ["Knights and guards protect the star gate.", "Şövalyeler ve muhafızlar yıldız kapısını koruyor."],
        ["Master Orin says: focus and believe.", "Usta Orin der: odaklan ve inan."],
        ["Try to use your power to make light.", "Işık yapmak için gücünü kullanmayı dene."],
        ["We train every morning to win.", "Kazanmak için her sabah eğitim alıyoruz."],
        ["Do not lose hope if you fail once.", "Bir kez başarısız olursan umudunu kaybetme."],
        ["A good leader thinks before a fight.", "İyi bir lider savaştan önce düşünür."],
        ["Choose your path and pass this test.", "Yolunu seç ve bu testi geç."],
        ["Dark hunters work for Malrik.", "Karanlık avcılar Malrik için çalışıyor."],
        ["Rise now and show your strong heart!", "Şimdi yüksel ve cesaretini göster!"]
      ],
      story: {
        title: "Bölüm 14: Seçilen El",
        image: "assets/a1-s14.jpg",
        en: "A kind healer cleans my hurt arm. Then Master Orin calls us to the training hall. Knights and guards watch silently. \"Begin!\" Orin says. \"Show me the power of your hand!\" I try to focus, but my first spell fails. No fire comes. I feel sad — will I lose? Lyra calls out, \"I believe in you, Kaito!\" I think of Ignis and our long road. I choose to protect my friends. A bright gold fire rises from my hand and shakes the hall! Orin steps back in fear: \"He is the real key master!\"",
        tr: "İyi kalpli bir şifacı yaralı kolumu temizliyor. Sonra Usta Orin bizi eğitim salonuna çağırıyor. Şövalyeler ve muhafızlar sessizce izliyor. \"Başla!\" diyor Orin. \"Bana elinin gücünü göster!\" Odaklanmaya çalışıyorum ama ilk büyüm başarısız oluyor. Hiç alev çıkmıyor. Üzülüyorum — kaybedecek miyim? Lyra sesleniyor: \"Sana inanıyorum Kaito!\" Ignis'i ve uzun yolumuzu düşünüyorum. Arkadaşlarımı korumayı seçiyorum. Elimden parlak altın bir alev yükselip salonu sarsıyor! Orin şok içinde geri adım atıyor: \"Gerçek anahtar taşıyıcısı o!\"",
        cliffhanger: "Usta Orin, Kaito'nun kayıp 'Anahtar Taşıyıcısı' olduğunu açıklıyor!",
        questions: [
          { q: "Kaito ilk denemesinde ne oluyor?", options: ["Duvarı yıkıyor", "İlk büyüsü başarısız oluyor", "Uyuyor"], answer: 1 },
          { q: "Usta Orin sonunda ne ilan ediyor?", options: ["Kaito'nun gerçek anahtar taşıyıcısı olduğunu", "Okulun kapandığını", "Ignis'in gitmesi gerektiğini"], answer: 0 }
        ]
      }
    }),

    // ===================== SET 15 (421–450): Dünya & İletişim =====================
    makeSet({
      id: "a1-s15",
      order: 15,
      title: "Set 15: Kayıp Krallık",
      theme: "Krallık tarihi, hikaye ve iletişim",
      words: [
        ["kingdom", "krallık", "Aurelia was a gold kingdom.", "Aurelia altın bir krallıktı."],
        ["land", "toprak / diyar", "Save our land.", "Diyarımızı kurtar."],
        ["castle", "kale / saray", "The old stone castle.", "Eski taş kale."],
        ["throne", "taht", "A broken gold throne.", "Kırık bir altın taht."],
        ["crown", "taç", "The dark ash crown.", "Karanlık kül tacı."],
        ["queen", "kraliçe", "A kind young queen.", "İyi kalpli genç kraliçe."],
        ["prince", "prens", "The lost prince.", "Kayıp prens."],
        ["war", "savaş", "Stop the dark war.", "Karanlık savaşı durdur."],
        ["peace", "barış", "Bring peace back.", "Barışı geri getir."],
        ["history", "tarih", "Read our history.", "Tarihimizi oku."],
        ["story", "hikaye", "Tell me the story.", "Bana hikayeyi anlat."],
        ["truth", "gerçek", "Know the truth.", "Gerçeği bil."],
        ["lie", "yalan", "Never tell a lie.", "Asla yalan söyleme."],
        ["letter", "mektup", "A secret letter.", "Gizli bir mektup."],
        ["message", "mesaj", "Send a clear message.", "Net bir mesaj gönder."],
        ["news", "haber", "Bad news from south.", "Güneyden kötü haber."],
        ["tell", "anlatmak / söylemek", "Tell us all now.", "Şimdi bize her şeyi anlat."],
        ["explain", "açıklamak", "Orin explains the gate.", "Orin kapıyı açıklıyor."],
        ["remember", "hatırlamak", "Remember this rule.", "Bu kuralı hatırla."],
        ["forget", "unutmak", "Do not forget me.", "Beni unutma."],
        ["understand", "anlamak", "I understand now.", "Şimdi anlıyorum."],
        ["hearof", "duymuş olmak", "I hearof him.", "Onu duydum."],
        ["send", "göndermek", "Send a fast bird.", "Hızlı bir kuş gönder."],
        ["receive", "almak (mesaj)", "Receive the letter.", "Mektubu al."],
        ["fallen", "yıkılmış / düşmüş", "A fallen kingdom.", "Yıkılmış bir krallık."],
        ["ancient", "kadim / çok eski", "An ancient secret.", "Kadim bir sır."],
        ["royal", "kraliyet", "A royal seal.", "Bir kraliyet mührü."],
        ["hopeof", "umudu", "Hopeof our land.", "Diyarımızın umudu."],
        ["future", "gelecek", "Save our future.", "Geleceğimizi kurtar."],
        ["past", "geçmiş", "Learn from the past.", "Geçmişten öğren."]
      ],
      sentences: [
        ["Aurelia was a royal kingdom in the past.", "Aurelia geçmişte bir kraliyet krallığıydı."],
        ["A dark war broke the castle and throne.", "Karanlık bir savaş kaleyi ve tahtı yıktı."],
        ["Malrik has a black crown of shadow.", "Malrik gölgeden kara bir taç giyiyor."],
        ["Orin explains the ancient history of Eldoria.", "Orin Eldoria'nın kadim tarihini açıklıyor."],
        ["I understand the truth about the fallen land.", "Yıkılmış diyar hakkındaki gerçeği anlıyorum."],
        ["We receive a secret letter with bad news.", "Kötü haberli gizli bir mektup alıyoruz."],
        ["Send a fast message to the king and queen.", "Kral ve kraliçeye hızlı bir mesaj gönder."],
        ["Remember this story and never forget peace.", "Bu hikayeyi hatırla ve barışı asla unutma."],
        ["We must fight to save our future.", "Geleceğimizi kurtarmak için savaşmalıyız."],
        ["That lie cannot hide the truth.", "O yalan gerçeği gizleyemez."]
      ],
      story: {
        title: "Bölüm 15: Yedi Kapı Anahtarı",
        image: "assets/a1-s15.jpg",
        en: "In the library, Master Orin tells us the ancient history of Eldoria. \"In the past, seven keys kept peace between worlds. Then Malrik started a bad war. He broke the royal castle and throne of Aurelia. The king and queen fell, and their fallen kingdom sleeps in cold dust.\" Lyra listens in quiet fear — I understand her pain now. \"Then a fast bird comes with a secret letter!\" Orin opens the message and turns white. \"Bad news! Malrik's dark force is at the north gate tonight!\"",
        tr: "Kütüphanede Usta Orin bize Eldoria'nın kadim tarihini anlatıyor. \"Geçmişte yedi anahtar dünyalar arasında barışı korurdu. Sonra Malrik korkunç bir savaş başlattı. Aurelia'nın kraliyet kalesini ve tahtını yıktı. Kral ve kraliçe düştü ve yıkılmış krallıkları küller içinde uyuyor.\" Lyra sessizce dinliyor — acısını şimdi anlıyorum. Tam o sırada hızlı bir kuş gizli bir mektupla geliyor! Orin mesajı açıyor ve yüzü bembeyaz oluyor. \"Kötü haber! Malrik'in ordusu bu gece kuzey kapısında!\"",
        cliffhanger: "Gelen acil mektup: Malrik'in ordusu bu gece kuzey kapısına dayanıyor!",
        questions: [
          { q: "Geçmişte dünyalar arasında barışı ne korurdu?", options: ["Yedi anahtar", "Büyük bir nehir", "Bir ejderha"], answer: 0 },
          { q: "Gelen gizli mektupta ne yazıyor?", options: ["Barış ilan edildiği", "Malrik'in ordusunun kuzey kapısında olduğu", "Okulun tatil olduğu"], answer: 1 }
        ]
      }
    }),

    // ===================== SET 16 (451–480): Aletler & Işık Büyüsü =====================
    makeSet({
      id: "a1-s16",
      order: 16,
      title: "Set 16: İlk Büyü Dersi",
      theme: "Aletler, silahlar, ışık ve büyü",
      words: [
        ["sword", "kılıç", "A silver sword shines.", "Gümüş bir kılıç parlıyor."],
        ["shield", "kalkan", "Raise your shield!", "Kalkanını kaldır!"],
        ["staff", "asa", "A wooden mage staff.", "Ahşap büyücü asası."],
        ["bow", "yay", "An iron hunting bow.", "Demir av yayı."],
        ["arrow", "ok", "A bright light arrow.", "Parlak bir ışık oku."],
        ["torch", "meşale", "Carry a warm torch.", "Sıcak bir meşale taşı."],
        ["flame", "alev", "A blue magic flame.", "Mavi bir büyü alevi."],
        ["spark", "kıvılcım", "One tiny spark.", "Minicik bir kıvılcım."],
        ["ash", "kül", "Gray cold ash.", "Gri soğuk kül."],
        ["crystal", "kristal", "A glowing crystal.", "Parlayan bir kristal."],
        ["potion", "iksir", "Drink this red potion.", "Bu kırmızı iksiri iç."],
        ["ringtool", "yüzük", "A gold ringtool.", "Altın bir yüzük."],
        ["blade", "bıçak / namlu", "A sharp iron blade.", "Keskin demir namlu."],
        ["hammer", "çekiç", "A heavy war hammer.", "Ağır savaş çekici."],
        ["chain", "zincir", "Break the iron chain.", "Demir zinciri kır."],
        ["wheel", "tekerlek", "Turn the stone wheel.", "Taş tekerleği çevir."],
        ["compass", "pusula", "Follow the gold compass.", "Altın pusulayı takip et."],
        ["lightup", "aydınlatmak", "Lightup the dark cave.", "Karanlık mağarayı aydınlat."],
        ["lift", "kaldırmak", "Lift the heavy shield.", "Ağır kalkanı kaldır."],
        ["carry", "taşımak", "Carry the torch.", "Meşaleyi taşı."],
        ["throw", "fırlatmak", "Throw the spark now!", "Kıvılcımı şimdi fırlat!"],
        ["aim", "nişan almak", "Aim at the lock.", "Kilide nişan al."],
        ["hit", "vurmak / çarpmak", "Hit the stone wall.", "Taş duvara vur."],
        ["block", "engellemek / bloklamak", "Block the dark arrow!", "Karanlık oku blokla!"],
        ["cut", "kesmek", "Cut the old rope.", "Eski ipi kes."],
        ["fix", "tamir etmek", "Fix the broken bow.", "Kırık yayı tamir et."],
        ["craft", "üretmek / yapmak", "Craft a magic key.", "Büyülü bir anahtar yap."],
        ["golden", "altın rengi", "Golden sparks fly.", "Altın kıvılcımlar uçuyor."],
        ["magictool", "tılsım", "A rare magictool.", "Nadir bir tılsım."],
        ["readying", "hazırlanan", "Knights are readying.", "Şövalyeler hazırlanıyor."]
      ],
      sentences: [
        ["I carry a warm torch to lightup the hall.", "Salonu aydınlatmak için sıcak bir meşale taşıyorum."],
        ["Lyra lifts her wooden mage staff.", "Lyra ahşap büyücü asasını kaldırıyor."],
        ["A golden spark turns into a fierce flame!", "Altın bir kıvılcım güçlü bir aleve dönüşüyor!"],
        ["The knight lifts a silver sword and shield.", "Şövalye gümüş kılıç ve kalkan kaldırıyor."],
        ["Block the dark arrow before it hits!", "Çarpmadan önce karanlık oku blokla!"],
        ["Cut the old chain with a sharp blade.", "Eski zinciri keskin bir bıçakla kes."],
        ["We follow the glowing crystal compass.", "Parlayan kristal pusulayı takip ediyoruz."],
        ["Drink this red potion if you feel weak.", "Zayıf hissedersen bu kırmızı iksiri iç."],
        ["A cold ash is on the broken stone.", "Soğuk bir kül kırık taşı kaplıyor."],
        ["Knights are readying at the north gate.", "Şövalyeler kuzey kapısında hazırlanıyor."]
      ],
      story: {
        title: "Bölüm 16: Altın Kıvılcım",
        image: "assets/a1-s16.jpg",
        en: "No time to wait! Master Orin gives me a glowing crystal compass and a red potion. Lyra takes her mage staff, and a guard hands me a light silver blade and shield. \"You cannot stop a war with a spark alone,\" Orin says. \"Aim your heart!\" I lift the blade, and golden flames lightup the dark hall! Ignis throws a hot spark that turns cold ash to bright fire. The academy knights are readying for the fight. Then the iron chain on the north gate breaks with a thunder sound!",
        tr: "Beklemeye zaman yok! Usta Orin bana parlayan bir kristal pusula ve kırmızı bir iksir veriyor. Lyra büyücü asasını alıyor ve bir muhafız bana hafif gümüş bir kılıç ve kalkan uzatıyor. \"Bir savaşı tek başına bir kıvılcımla durduramazsın,\" diyor Orin. \"Kalbine nişan al!\" Kılıcı kaldırıyorum ve altın alevler karanlık salonu aydınlatıyor! Ignis soğuk külü parlak ateşe çeviren sıcak bir kıvılcım fırlatıyor. Akademi şövalyeleri savaşa hazırlanıyor. Sonra kuzey kapısındaki demir zincir gök gürültüsü gibi bir sesle kırılıyor!",
        cliffhanger: "Kuzey kapısındaki demir zincir parçalanıyor — saldırı başlıyor!",
        questions: [
          { q: "Usta Orin Kaito'ya ne veriyor?", options: ["Bir at ve harita", "Kristal pusula ve kırmızı iksir", "Sadece bir mum"], answer: 1 },
          { q: "Bölüm sonunda ne kırılıyor?", options: ["Kaito'nun kılıcı", "Kuzey kapısındaki demir zincir", "Masa"], answer: 1 }
        ]
      }
    }),

    // ===================== SET 17 (481–510): Kıyafet & Görünüş =====================
    makeSet({
      id: "a1-s17",
      order: 17,
      title: "Set 17: Gece Pelerinleri",
      theme: "Kıyafetler, zırh ve gizli geçiş",
      words: [
        ["cloak", "pelerin", "Wear a dark cloak.", "Karanlık bir pelerin giy."],
        ["coat", "ceket / palto", "My navy coat is warm.", "Lacivert ceketim sıcak."],
        ["armor", "zırh", "Heavy black armor.", "Ağır siyah zırh."],
        ["helmet", "miğfer", "Put on your helmet.", "Miğferini tak."],
        ["boot", "çizme / bot", "Clean leather boots.", "Temiz deri çizmeler."],
        ["glove", "eldiven", "Warm black gloves.", "Sıcak siyah eldivenler."],
        ["hat", "şapka", "A tall mage hat.", "Uzun büyücü şapkası."],
        ["mask", "maske", "A silver night mask.", "Gümüş gece maskesi."],
        ["belt", "kemer", "Tie the leather belt.", "Deri kemeri bağla."],
        ["hood", "kapüşon", "Pull up your hood.", "Kapüşonunu çek."],
        ["scarf", "atkı", "A red wool scarf.", "Kırmızı yün atkı."],
        ["robe", "cübbe", "A deep blue robe.", "Koyu mavi cübbe."],
        ["pocket", "cep", "In my coat pocket.", "Ceketimin cebinde."],
        ["wear", "giymek", "Wear this light armor.", "Bu hafif zırhı giy."],
        ["dressup", "hazırlanmak / giyinmek", "Dressup for the road.", "Yol için giyin."],
        ["tie", "bağlamak", "Tie your boots tight.", "Çizmelerini sıkı bağla."],
        ["cover", "örtmek / kapatmak", "Cover the glowing rune.", "Parlayan rünü ört."],
        ["plain", "sade", "Plain dark clothes.", "Sade koyu kıyafetler."],
        ["fine", "ince / kaliteli", "A fine gold trim.", "İnce altın şerit."],
        ["wide", "geniş", "A wide stone street.", "Geniş taş sokak."],
        ["narrow", "dar", "A narrow secret path.", "Dar gizli bir patika."],
        ["thick", "kalın", "A thick wool cloak.", "Kalın yün pelerin."],
        ["thin", "ince", "A thin silver mist.", "İnce gümüş sis."],
        ["darkness", "karanlık", "Move in darkness.", "Karanlıkta hareket et."],
        ["disguise", "kılık değiştirme", "A clever disguise.", "Akıllıca bir kılık."],
        ["hidden", "gizli", "A hidden door below.", "Aşağıda gizli bir kapı."],
        ["invisible", "görünmez", "Like invisible air.", "Görünmez hava gibi."],
        ["quietly", "sessizce", "Walk quietly now.", "Şimdi sessizce yürü."],
        ["slowly", "yavaşça", "Open it slowly.", "Yavaşça aç."],
        ["smooth", "pürüzsüz", "Smooth cold stone.", "Pürüzsüz soğuk taş."]
      ],
      sentences: [
        ["We wear thick dark cloaks in the night.", "Geceleri kalın koyu pelerinler giyiyoruz."],
        ["Pull up your hood to cover your face.", "Yüzünü örtmek için kapüşonunu çek."],
        ["I put a black glove over my glowing hand.", "Parlayan elimin üzerine siyah eldiven takıyorum."],
        ["Lyra ties her belt and boots tight.", "Lyra kemerini ve çizmelerini sıkı bağlıyor."],
        ["The crystal compass stays in my pocket.", "Kristal pusula cebimde duruyor."],
        ["Our disguise works in the deep darkness.", "Kılık değiştirmemiz derin karanlıkta işe yarıyor."],
        ["We walk quietly through a narrow hidden path.", "Dar gizli bir patikadan sessizce yürüyoruz."],
        ["A knight in heavy armor wears a black helmet.", "Ağır zırhlı bir şövalye siyah miğfer takıyor."],
        ["Master Orin's blue robe shines with fine gold.", "Usta Orin'in mavi cübbesi ince altınla parlıyor."],
        ["Slowly open the smooth stone door.", "Pürüzsüz taş kapıyı yavaşça aç."]
      ],
      story: {
        title: "Bölüm 17: Görünmez Adımlar",
        image: "assets/a1-s17.jpg",
        en: "We must leave the library in disguise. Lyra gives me a thick dark cloak, dark boots, and a black glove to cover my glowing rune hand. I tie my belt and pull up my hood. Orin also puts a plain coat over his royal robe! We walk quietly into a narrow hidden path under the castle. Darkness holds us in invisible mist. My compass shakes inside my coat pocket. Near us, a man in a silver mask blocks the path — and whispers one word: \"Kaito!\"",
        tr: "Kütüphaneden kılık değiştirerek ayrılmalıyız. Lyra bana kalın koyu bir pelerin, deri çizmeler ve parlayan rünlü elimi örtmek için siyah bir eldiven veriyor. Kemerimi bağlayıp kapüşonumu çekiyorum. Orin bile kraliyet cübbesinin üzerine sade bir ceket giyiyor! Kalenin altındaki dar gizli patikaya sessizce giriyoruz. Karanlık bizi görünmez bir sis gibi sarıyor. Pusulam ceket cebimin içinde titriyor. İleride gümüş maskeli bir adam patikayı kesiyor — ve tek bir kelime fısıldıyor: \"Kaito!\"",
        cliffhanger: "Gizli geçitte gümüş maskeli bir yabancı Kaito'nun yolunu kesiyor!",
        questions: [
          { q: "Kaito parlayan elini neyle örtüyor?", options: ["Bir atkıyla", "Siyah bir eldivenle", "Bir haritayla"], answer: 1 },
          { q: "Gizli patikada yollarını kim kesiyor?", options: ["Gümüş maskeli bir adam", "Solmere köylüleri", "Bir kurt"], answer: 0 }
        ]
      }
    }),

    // ===================== SET 18 (511–540): Seyahat & Yolculuk =====================
    makeSet({
      id: "a1-s18",
      order: 18,
      title: "Set 18: Kuzey Geçidi",
      theme: "Seyahat, yön, mesafe ve hız",
      words: [
        ["journey", "yolculuk", "Our journey begins now.", "Yolculuğumuz şimdi başlıyor."],
        ["travel", "seyahat etmek", "Travel under the stars.", "Yıldızların altında seyahat et."],
        ["camp", "kamp", "Make a quiet camp.", "Sessiz bir kamp kur."],
        ["tent", "çadır", "Sleep inside the tent.", "Çadırın içinde uyu."],
        ["wagon", "araba / vagon", "A wooden supply wagon.", "Ahşap erzak arabası."],
        ["wheelpath", "patika izi", "Follow the wheelpath.", "Tekerlek izini takip et."],
        ["mountain", "dağ", "A tall silver mountain.", "Yüksek gümüş dağ."],
        ["valley", "vadi", "A quiet green valley.", "Sessiz yeşil vadi."],
        ["cave", "mağara", "A dark stone cave.", "Karanlık taş mağara."],
        ["tunnel", "tünel", "A long secret tunnel.", "Uzun gizli tünel."],
        ["cliff", "uçurum", "Stay away from the cliff.", "Uçurumdan uzak dur."],
        ["border", "sınır", "Cross the north border.", "Kuzey sınırını geç."],
        ["stepout", "dışarı çıkmak", "Stepout into the light.", "Işığa doğru dışarı çık."],
        ["reach", "ulaşmak", "Reach the gate before dawn.", "Şafaktan önce kapıya ulaş."],
        ["arrive", "varmak", "We arrive at night.", "Gece varıyoruz."],
        ["return", "dönmek", "Return safe home.", "Güvenle eve dön."],
        ["hurry", "acele etmek", "Hurry! No time!", "Acele et! Zaman yok!"],
        ["ahead", "ileride", "A fire burns ahead.", "İleride bir ateş yanıyor."],
        ["behind", "arkada", "Enemies run behind.", "Düşmanlar arkada koşuyor."],
        ["around", "etrafında", "Look around fast.", "Hızlıca etrafına bak."],
        ["toward", "doğru", "Run toward the gate.", "Kapıya doğru koş."],
        ["across", "karşıdan karşıya", "Run across the bridge.", "Köprüden karşıya koş."],
        ["beyond", "ötesinde", "Beyond the silver mountain.", "Gümüş dağın ötesinde."],
        ["distance", "mesafe", "A short distance left.", "Kısa bir mesafe kaldı."],
        ["speed", "hız", "Move with great speed.", "Büyük hızla hareket et."],
        ["direction", "yön", "Check the direction.", "Yönü kontrol et."],
        ["guide", "rehber / yol göstermek", "The compass guides us.", "Pusula bize yol gösteriyor."],
        ["pack", "paketlemek / toplamak", "Pack the bag now.", "Çantayı şimdi topla."],
        ["rest", "dinlenmek", "Rest for one hour.", "Bir saat dinlen."],
        ["continue", "devam etmek", "Continue the journey.", "Yolculuğa devam et."]
      ],
      sentences: [
        ["The masked man guides us into a secret tunnel.", "Maskeli adam bize gizli tünele yol gösteriyor."],
        ["Hurry — enemies run behind us!", "Acele et — düşmanlar arkamızda koşuyor!"],
        ["We travel across the quiet valley at night.", "Geceleyin sessiz vadiden karşıya geçiyoruz."],
        ["Beyond the mountain stands the north border.", "Dağın ötesinde kuzey sınırı duruyor."],
        ["Do not stop near the high cliff.", "Yüksek uçurumun yanında durma."],
        ["Only a short distance is left to the cave.", "Mağaraya sadece kısa bir mesafe kaldı."],
        ["We pack our bag and continue fast.", "Çantamızı toplayıp hızlı devam ediyoruz."],
        ["The compass shows direction toward the gate.", "Pusula kapıya doğru yönü gösteriyor."],
        ["No time to make a camp or rest.", "Kamp kurmaya veya dinlenmeye zaman yok."],
        ["We arrive at the ancient cave ahead.", "İlerideki kadim mağaraya varıyoruz."]
      ],
      story: {
        title: "Bölüm 18: Maskeli Dost",
        image: "assets/a1-s18.jpg",
        en: "The masked man is no enemy — he is a royal guard of Aurelia! \"Hurry!\" he says. \"Follow this long secret tunnel!\" We pack our bag and run with great speed. Behind us, shadow horses shake the ground. We stepout into a quiet valley below a tall mountain. Beyond the valley lies the north border. The compass guides our direction toward a dark cave at the cliff. No time to camp or rest! We arrive at the cave mouth — and a big black shadow rises up above us!",
        tr: "Maskeli adam düşman değil — Aurelia'nın bir kraliyet muhafızı! \"Acele edin!\" diyor. \"Bu uzun gizli tüneli takip edin!\" Çantamızı toplayıp büyük hızla koşuyoruz. Arkamızda gölge atları yeri sarsıyor. Yüksek bir dağın altındaki sessiz vadiye çıkıyoruz. Vadinin ötesinde kuzey sınırı uzanıyor. Pusula yönümüzü uçurumdaki karanlık mağaraya gösteriyor. Kamp kurmaya veya dinlenmeye zaman yok! Mağara ağzına varıyoruz — ve dev siyah bir gölge tam üzerimizde yükseliyor!",
        cliffhanger: "Mağaraya ulaştıkları an dev siyah bir gölge üzerlerinde yükseliyor!",
        questions: [
          { q: "Gümüş maskeli adam aslında kimdir?", options: ["Malrik", "Aurelia kraliyet muhafızı", "Bir gölge avcısı"], answer: 1 },
          { q: "Mağara ağzına vardıklarında ne oluyor?", options: ["Güneş doğuyor", "Dev siyah bir gölge üzerlerinde yükseliyor", "Uyumaya başlıyorlar"], answer: 1 }
        ]
      }
    }),

    // ===================== SET 19 (541–570): Çatışma & Karar =====================
    makeSet({
      id: "a1-s19",
      order: 19,
      title: "Set 19: Gölge Savaşçısı",
      theme: "Mücadele, tehlike ve cesur karar",
      words: [
        ["battle", "savaş / çarpışma", "The first battle starts.", "İlk çarpışma başlıyor."],
        ["danger", "tehlike", "Great danger is near.", "Büyük tehlike yakında."],
        ["warrior", "savaşçı", "A dark shadow warrior.", "Karanlık bir gölge savaşçısı."],
        ["strike", "saldırmak / vurmak", "Strike with your blade!", "Kılıcınla vur!"],
        ["attack", "saldırı / saldırmak", "Stop the dark attack!", "Karanlık saldırıyı durdur!"],
        ["defend", "savunmak", "Defend your friends!", "Arkadaşlarını savun!"],
        ["dodge", "kaçınmak / eğilmek", "Dodge to the left!", "Sola kaçın!"],
        ["crash", "çarpmak", "Iron crashes hard.", "Demir sertçe çarpıyor."],
        ["falldown", "yere düşmek", "I falldown on stone.", "Taşa düşüyorum."],
        ["roar", "kükremek", "The shadow roars loud.", "Gölge yüksek sesle kükrüyor."],
        ["scream", "çığlık atmak", "Do not scream.", "Çığlık atma."],
        ["bleed", "kanamak", "My arm starts to bleed.", "Kolum kanamaya başlıyor."],
        ["weakly", "zayıfça", "He speaks weakly.", "Zayıfça konuşuyor."],
        ["stronger", "daha güçlü", "Ignis grows stronger!", "Ignis daha güçlü oluyor!"],
        ["courage", "cesaret", "Hold onto courage.", "Cesaretine tutun."],
        ["choice", "seçim", "One hard choice.", "Bir zor seçim."],
        ["risk", "risk", "Take the big risk.", "Büyük riski al."],
        ["chance", "şans / fırsat", "Our last chance!", "Son şansımız!"],
        ["moment", "an", "This moment counts.", "Bu an önemli."],
        ["sudden", "ani", "A sudden gold flash!", "Ani bir altın ışık!"],
        ["darklord", "karanlık lord", "A servant of darklord.", "Karanlık lordun hizmetkarı."],
        ["servant", "hizmetkar", "Malrik's dark servant.", "Malrik'in karanlık hizmetkarı."],
        ["defeat", "yenmek / yenilgi", "Defeat the scout.", "İzciyi yen."],
        ["victory", "zafer", "Our first victory.", "İlk zaferimiz."],
        ["wound", "yara", "A deep cold wound.", "Derin soğuk bir yara."],
        ["standup", "ayağa kalkmak", "Standup and fight!", "Ayağa kalk ve savaş!"],
        ["neverstop", "asla durma", "Neverstop fighting!", "Savaşmayı asla bırakma!"],
        ["togethernow", "şimdi birlikte", "Fight togethernow!", "Şimdi birlikte savaş!"],
        ["glowing", "parlayan", "My glowing hand burns.", "Parlayan elim yanıyor."],
        ["awake", "uyanık / uyanmış", "The power is awake!", "Güç uyandı!"]
      ],
      sentences: [
        ["A shadow warrior blocks the dark cave.", "Bir gölge savaşçısı karanlık mağarayı kapatıyor."],
        ["It is a servant of the darklord Malrik.", "O karanlık lord Malrik'in bir hizmetkarı."],
        ["Dodge the sudden attack to the left!", "Ani saldırıdan sola kaçın!"],
        ["Our blades crash with a loud roar.", "Kılıçlarımız yüksek bir kükremeyle çarpışıyor."],
        ["Defend Lyra and neverstop fighting!", "Lyra'yı savun ve savaşmayı asla bırakma!"],
        ["I falldown but standup with courage.", "Yere düşüyorum ama cesaretle ayağa kalkıyorum."],
        ["Take the risk — this is our last chance!", "Riski al — bu bizim son şansımız!"],
        ["My glowing flame grows stronger in this moment.", "Parlayan alevim bu anda daha güçlü oluyor."],
        ["We strike together and win our first victory!", "Birlikte vuruyor ve ilk zaferimizi kazanıyoruz!"]
      ],
      story: {
        title: "Bölüm 19: İlk Çarpışma",
        image: "assets/a1-s19.jpg",
        en: "A big shadow warrior — a servant of the darklord Malrik — strikes with a black blade! Great danger is here. I dodge left and defend Lyra. Our blades crash with a loud roar! He hits my shield hard, and I falldown on the cold stone. My arm begins to bleed weakly. \"Run, Kaito!\" Lyra screams. I look at this hard choice. No! I standup with fierce courage! \"This is our last chance!\" My glowing hand grows stronger than ever. Ignis flies high and fires a sudden golden flame! The dark warrior breaks into cold ash — our first victory! Then the full cave floor starts to glow!",
        tr: "Dev bir gölge savaşçısı — karanlık lord Malrik'in bir hizmetkarı — siyah bir kılıçla saldırıyor! Büyük tehlike burada. Sola kaçınıp Lyra'yı savunuyorum. Kılıçlarımız yüksek bir kükremeyle çarpışıyor! Kalkanıma sertçe vuruyor ve soğuk taşa düşüyorum. Kolum zayıfça kanamaya başlıyor. \"Kaç Kaito!\" diye çığlık atıyor Lyra. Bu zor seçime bakıyorum. Hayır! Büyük bir cesaretle ayağa kalkıyorum! \"Bu bizim son şansımız!\" Parlayan elim her zamankinden güçlü büyüyor. Ignis yükseğe uçup ani bir altın alev savuruyor! Karanlık savaşçı soğuk küle dağılıyor — ilk zaferimiz! Sonra tüm mağara zemini parlamaya başlıyor!",
        cliffhanger: "Gölge savaşçısı yenildi, ama tüm mağara zemini aniden parlamaya başlıyor!",
        questions: [
          { q: "Mağaradaki düşman kimin hizmetkarı?", options: ["Usta Orin", "Karanlık lord Malrik", "Solmere köylüleri"], answer: 1 },
          { q: "Gölge savaşçısı yenilince ne oluyor?", options: ["Kayıp kapı kapanıyor", "Tüm mağara zemini parlamaya başlıyor", "Yağmur yağıyor"], answer: 1 }
        ]
      }
    }),

    // ===================== SET 20 (571–600): A1 Finali — İlk Anahtar =====================
    makeSet({
      id: "a1-s20",
      order: 20,
      title: "Set 20: Közlerin Sırrı (A1 Finali)",
      theme: "İlk anahtarın uyanışı ve büyük dönüm noktası",
      words: [
        ["seal", "mühür", "The ancient seal breaks!", "Kadim mühür kırılıyor!"],
        ["altar", "sunak", "A stone altar shines.", "Taş bir sunak parlıyor."],
        ["ember", "köz", "A floating red ember.", "Süzülen kırmızı bir köz."],
        ["flamekey", "alev anahtarı", "The first flamekey rises.", "İlk alev anahtarı yükseliyor."],
        ["portal", "geçit / portal", "A bright portal opens.", "Parlak bir portal açılıyor."],
        ["realm", "diyar / alem", "The realm of Eldoria.", "Eldoria diyarı."],
        ["legend", "efsane", "The legend is real.", "Efsane gerçek."],
        ["destiny", "kader", "Face your destiny.", "Kaderinle yüzleş."],
        ["oath", "yemin", "Keep our brave oath.", "Cesur yeminimizi tut."],
        ["bond", "bağ", "Our strong dragon bond.", "Güçlü ejderha bağımız."],
        ["memory", "anı", "A warm bright memory.", "Sıcak parlak bir anı."],
        ["miracle", "mucize", "It is a true miracle.", "Bu gerçek bir mucize."],
        ["echo", "yankı", "A dark echo calls.", "Karanlık bir yankı çağırıyor."],
        ["thunderbolt", "yıldırım", "A bright thunderbolt hits.", "Parlak bir yıldırım çarpıyor."],
        ["horizon", "ufuk", "Fire on the horizon.", "Ufukta ateş."],
        ["dawnlight", "şafak ışığı", "Warm gold dawnlight.", "Sıcak altın şafak ışığı."],
        ["soar", "süzülerek uçmak", "Ignis soars high!", "Ignis yükseğe süzülüyor!"],
        ["unlock", "kilidi açmak", "Unlock the first key.", "İlk anahtarın kilidini aç."],
        ["awaken", "uyandırmak", "Awaken the ancient gate.", "Kadim kapıyı uyandır."],
        ["claim", "sahip çıkmak / almak", "Claim your power.", "Gücüne sahip çık."],
        ["beginnew", "yeniden başlamak", "A new war will beginnew.", "Yeni bir savaş başlayacak."],
        ["forever", "sonsuza dek", "Friends forever.", "Sonsuza dek arkadaş."],
        ["fearless", "korkusuz", "Stand fearless today.", "Bugün korkusuz dur."],
        ["shining", "parlayan", "A shining red moon.", "Parlayan kırmızı ay."],
        ["brokenworld", "kırık dünya", "Save the brokenworld.", "Kırık dünyayı kurtar."],
        ["goldenkey", "altın anahtar", "Hold the goldenkey.", "Altın anahtarı tut."],
        ["lastword", "son söz", "Hear one lastword.", "Son bir söz duy."],
        ["nextroad", "sonraki yol", "Take the nextroad.", "Sonraki yolu tut."],
        ["rising", "yükselen", "A rising bright star.", "Yükselen parlak bir yıldız."],
        ["alive", "hayatta", "We are still alive!", "Hala hayattayız!"]
      ],
      sentences: [
        ["Inside the cave shines an ancient stone altar.", "Mağaranın içinde kadim bir taş sunak parlıyor."],
        ["A red ember floats above the broken seal.", "Kırık mührün üzerinde kırmızı bir köz süzülüyor."],
        ["I unlock the first goldenkey and flamekey!", "İlk altın alev anahtarının kilidini açıyorum!"],
        ["Ignis soars high in the warm dawnlight.", "Ignis sıcak şafak ışığında yükseğe süzülüyor."],
        ["The legend and miracle are true!", "Efsane ve mucize gerçek!"],
        ["Our bond and brave oath stay forever.", "Bağımız ve cesur yeminimiz sonsuza dek kalır."],
        ["I stand fearless and face my destiny.", "Korkusuzca duruyor ve kaderimle yüzleşiyorum."],
        ["A dark echo calls from the red horizon.", "Karanlık bir yankı kırmızı ufuktan çağırıyor."],
        ["We are alive and ready for the nextroad!", "Hayattayız ve sonraki yola hazırız!"]
      ],
      story: {
        title: "Bölüm 20: A1 Finali — İlk Anahtar",
        image: "assets/a1-s20.jpg",
        en: "Deep in the cave stands a shining stone altar. On top, a red ember turns above a broken seal. I put my warm hand on the altar. A bright thunderbolt lights the full realm! The ancient legend awakens: the first flamekey — a true goldenkey — floats into my hand! Ignis roars happily and soars high into the sky, stronger and bigger than before! Warm dawnlight is on the horizon. Lyra smiles with hope. \"We are alive! It is a miracle!\" We take a brave oath forever to save this brokenworld. But from a sudden dark portal in the red sky, an echo calls my name: \"Good work, Kaito... Six keys are left. Come to Aurelia — if you are brave!\"",
        tr: "Mağaranın derinliğinde parlayan bir taş sunak duruyor. Üzerinde, kırık bir mührün üstünde kırmızı bir köz dönüyor. Sıcak elimi sunağa koyuyorum. Parlak bir yıldırım tüm diyarı aydınlatıyor! Kadim efsane uyanıyor: ilk alev anahtarı — gerçek bir altın anahtar — elime süzülüyor! Ignis sevinçle kükreyip gökyüzüne her zamankinden güçlü ve büyük süzülüyor! Sıcak şafak ışığı ufku dolduruyor. Lyra gözleri dolarak gülümsüyor. \"Hayattayız! Bu bir mucize!\" Bu kırık dünyayı kurtarmak için sonsuza dek cesur bir yemin ediyoruz. Ama kırmızı gökyüzünde aniden açılan karanlık bir portaldan bir yankı adımı çağırıyor: \"Aferin Kaito... Altı anahtar kaldı. Aurelia'ya gel — cesaretin varsa!\"",
        cliffhanger: "İlk anahtar uyandı! Malrik'in sesi kırmızı gökyüzünden Kaito'yu Aurelia'ya çağırıyor! (Devamı A2'de...)",
        questions: [
          { q: "Mağaradaki sunakta Kaito neye ulaşıyor?", options: ["İlk alev anahtarına (altın anahtar)", "Kırık bir kılıca", "Siyah bir taç"], answer: 0 },
          { q: "Bölüm sonunda karanlık portaldan gelen ses ne diyor?", options: ["Altı anahtar kaldı, Aurelia'ya gel", "Okula geri dön", "Uyu"], answer: 0 }
        ]
      }
    })
  ];

  window.LINGUA_A1.sets.push(...part2);
})();
