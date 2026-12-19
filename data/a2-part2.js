// LinguaAnime — A2 Part 2: Sets 6–15 (Words 751–1,050)
// Replaces roadmap entries 6–15 inside window.LINGUA_A2.sets

(function () {
  const { makePlayableSet } = window.LINGUA_A2._helpers;

  const part2 = [
    // ===================== A2 SET 6 (751–780): Ölü Vadi =====================
    makePlayableSet({
      id: "a2-s06",
      order: 6,
      title: "Set 6: Ölü Vadi",
      theme: "Sis, pusu, korku ve Mira'nın kırılması",
      words: [
        ["choke", "boğulmak", "Smoke makes me choke.", "Duman beni boğuyor."],
        ["stumble", "sendelemek", "I stumble on bones.", "Kemiklerde sendeliyorum."],
        ["crouch", "çömelmek", "Crouch in the fog.", "Siste çömel."],
        ["creep", "sinsice ilerlemek", "Shadows creep close.", "Gölgeler sinsice yaklaşıyor."],
        ["howl", "ulumak", "Beasts howl in mist.", "Canavarlar siste uluyor."],
        ["dusk", "alacakaranlık", "Move at cold dusk.", "Soğuk alacakaranlıkta ilerle."],
        ["gravel", "çakıl", "Steps on wet gravel.", "Islak çakılda adımlar."],
        ["mud", "çamur", "Blood in black mud.", "Siyah çamurda kan."],
        ["thorn", "diken", "Sharp black thorns.", "Keskin siyah dikenler."],
        ["branch", "dal", "Dead tree branch.", "Ölü ağaç dalı."],
        ["hollow", "oyuk / boş", "A hollow stone tree.", "Oyuk taş ağaç."],
        ["gloom", "kasvet", "Cold endless gloom.", "Soğuk sonsuz kasvet."],
        ["numb", "uyuşmuş", "My hands are numb.", "Ellerim uyuşmuş."],
        ["tremble", "titremek", "Do not tremble now.", "Şimdi titreme."],
        ["shiver", "ürpermek", "Cold makes me shiver.", "Soğuk beni ürpertiyor."],
        ["grasp", "sıkıca kavramak", "Grasp your cold sword.", "Soğuk kılıcını kavra."],
        ["hesitate", "tereddüt etmek", "Never hesitate now.", "Şimdi asla tereddüt etme."],
        ["reckless", "dikkatsiz / gözü kara", "A reckless move kills.", "Gözü kara hamle öldürür."],
        ["narrowpass", "dar geçit", "Hold the narrowpass.", "Dar geçidi tut."],
        ["ledge", "kaya çıkıntısı", "Slip off the ledge.", "Çıkıntıdan kay."],
        ["descend", "inmek", "Descend into gloom.", "Kasvete doğru in."],
        ["emerge", "ortaya çıkmak", "Fiends emerge fast.", "İblisler hızla çıkıyor."],
        ["vanish", "kaybolmak", "Vanish into cold fog.", "Soğuk siste kaybol."],
        ["trackback", "geri iz sürmek", "Trackback to the gate.", "Kapıya geri iz sür."],
        ["splinter", "kıymık / parça", "Broken wood splinter.", "Kırık ahşap parçası."],
        ["snare", "tuzak / kapan", "A hidden wire snare.", "Gizli tel kapanı."],
        ["alertness", "teyakkuz", "Stay in alertness.", "Teyakkuzda kal."],
        ["endure", "dayanmak", "Endure the cold pain.", "Soğuk acıya dayan."],
        ["bitter", "acı / sert", "A bitter night wind.", "Sert gece rüzgarı."],
        ["bleak", "kasvetli / ıssız", "A bleak dead valley.", "Issız ölü vadi."]
      ],
      sentences: [
        ["At cold dusk we descend into the bleak valley.", "Soğuk alacakaranlıkta ıssız vadiye iniyoruz."],
        ["My hands are numb in the bitter wind.", "Sert rüzgarda ellerim uyuşmuş."],
        ["I crouch on wet gravel and mud.", "Islak çakıl ve çamurun üzerine çömeliyorum."],
        ["Beasts howl as shadows creep close.", "Gölgeler sinsice yaklaşırken canavarlar uluyor."],
        ["Never hesitate in the narrowpass.", "Dar geçitte asla tereddüt etme."],
        ["A reckless step hits the hidden snare.", "Gözü kara bir adım gizli kapana basıyor."],
        ["I stumble on black thorns and tremble.", "Siyah dikenlerde sendeleyip titriyorum."],
        ["Grasp your steel and endure the gloom.", "Çeliğini kavra ve kasvete dayan."],
        ["Two fiends emerge and vanish in fog.", "İki iblis belirip siste kayboluyor."],
        ["Smoke makes us choke in the hollow.", "Duman oyukta bizi boğuyor."]
      ],
      story: {
        title: "A2 Bölüm 6: Sisli Pusu",
        image: "assets/a2-s06.jpg",
        en: "Mira does not speak after the scroll. Her hands tremble on her two blades as we descend into the bleak valley at dusk. Cold mud holds our boots. In thick gloom, shadows creep close and beasts howl. \"Do not hesitate!\" I say as I crouch on gravel. Too late — Mira steps reckless into a dark snare! Sharp thorns cut her leg. Two fiends emerge from a hollow tree! I grasp my blade and endure the bitter cold. We kill one. The next vanishes — and leaves a black ring on the mud!",
        tr: "Mira parşömenden sonra hiç konuşmuyor. Alacakaranlıkta ıssız vadiye inerken elleri ikiz kılıçlarında titriyor. Soğuk çamur çizmelerimizi yakalıyor. Yoğun kasvette gölgeler sinsice yaklaşıyor ve canavarlar uluyor. Çakılda çömelirken \"Tereddüt etme!\" diye uyarıyorum. Çok geç — Mira gözü kara bir şekilde tel kapana basıyor! Keskin dikenler bacağını kesiyor. İki iblis oyuk bir ağaçtan fırlıyor! Kılıcımı kavrayıp sert soğuğa dayanıyorum. Birini öldürüyoruz. Diğeri kayboluyor — ve çamurda siyah bir yüzük bırakıyor!",
        cliffhanger: "Kaçan iblis çamurda kime ait olduğunu Mira'nın tanıdığı siyah bir yüzük bırakıyor!",
        questions: [
          { q: "Mira dikkatsizce neye basıyor?", options: ["Tel kapana", "Taş köprüye", "Ateşe"], answer: 0 },
          { q: "Kaçan iblis çamurda ne bırakıyor?", options: ["Bir harita", "Siyah bir yüzük", "Bir kalkan"], answer: 1 }
        ]
      }
    }),

    // ===================== A2 SET 7 (781–810): Lanetli Nabız =====================
    makePlayableSet({
      id: "a2-s07",
      order: 7,
      title: "Set 7: Lanetli Nabız",
      theme: "Mührün yayılması, ateş ve kontrol kaybı",
      words: [
        ["pulse", "nabız", "A fast dark pulse.", "Hızlı karanlık nabız."],
        ["vein", "damar", "Black veins glow red.", "Siyah damarlar kırmızı parlıyor."],
        ["fever", "ateş (hastalık)", "Hot burning fever.", "Yakıcı ateş."],
        ["spread", "yayılmak", "The curse spreads fast.", "Lanet hızla yayılıyor."],
        ["consume", "tüketmek / yutmak", "Rage consumes my soul.", "Öfke ruhumu tüketiyor."],
        ["corrupt", "yozlaştırmak", "Dark blood corrupts all.", "Karanlık kan her şeyi bozar."],
        ["suppress", "bastırmak", "Suppress the black fire.", "Kara ateşi bastır."],
        ["control", "kontrol", "I lose control!", "Kontrolü kaybediyorum!"],
        ["instinct", "içgüdü", "A wild killer instinct.", "Vahşi katil içgüdüsü."],
        ["beastwithin", "içteki canavar", "Fight the beastwithin.", "İçindeki canavarla savaş."],
        ["shudder", "ürpermek / titremek", "My bones shudder.", "Kemiklerim titriyor."],
        ["throbbing", "zonklayan", "A throbbing red seal.", "Zonklayan kırmızı mühür."],
        ["surge", "dalgalanma / patlama", "A sudden power surge.", "Ani güç patlaması."],
        ["scorch", "kavurmak", "Black flames scorch stone.", "Kara alevler taşı kavuruyor."],
        ["char", "kömürleştirmek", "Char the dead ground.", "Ölü toprağı kömürleştir."],
        ["strain", "zorlamak", "Strain against chains.", "Zincirlere karşı zorlan."],
        ["restraint", "kısıtlama / irade", "Break all restraint.", "Tüm iradeyi kır."],
        ["resist", "direnmek", "Resist the dark voice!", "Karanlık sese diren!"],
        ["yield", "teslim olmak", "Never yield to Vael.", "Asla Vael'e teslim olma."],
        ["overcome", "üstesinden gelmek", "Overcome the fever.", "Ateşi yen."],
        ["collapse", "yığılmak", "I collapse in mud.", "Çamura yığılıyorum."],
        ["dizzy", "başı dönen", "Dizzy from lost blood.", "Kan kaybından başı dönüyor."],
        ["blur", "bulanıklaşmak", "Eyes blur in smoke.", "Gözler dumanda bulanıklaşıyor."],
        ["pulsebeat", "nabız atışı", "Heavy pulsebeat hits.", "Ağır nabız atışı vuruyor."],
        ["blackout", "bilinç kaybı", "Near a cold blackout.", "Soğuk bilinç kaybına yakın."],
        ["awakenbad", "karanlık uyanış", "An awakenbad starts.", "Karanlık uyanış başlıyor."],
        ["humanity", "insanlık", "Keep your humanity!", "İnsanlığını koru!"],
        ["monster", "canavar", "Am I a monster?", "Ben bir canavar mıyım?"],
        ["dreaded", "korkulan", "The dreaded red mark.", "Korkulan kırmızı iz."],
        ["warning", "uyarı", "One grim warning.", "Tek kasvetli uyarı."]
      ],
      sentences: [
        ["The throbbing seal spreads black veins.", "Zonklayan mühür siyah damarlar yayıyor."],
        ["Hot fever makes my eyes blur and dizzy.", "Yakıcı ateş gözlerimi bulanıklaştırıp başımı döndürüyor."],
        ["Suppress the surge before you lose control!", "Kontrolü kaybetmeden önce patlamayı bastır!"],
        ["Resist the beastwithin and never yield.", "İçindeki canavara diren ve asla teslim olma."],
        ["Black fire starts to scorch the cold mud.", "Kara ateş soğuk çamuru kavurmaya başlıyor."],
        ["I collapse near a cold blackout.", "Soğuk bilinç kaybına yakın yığılıyorum."],
        ["Keep your humanity — never be a monster.", "İnsanlığını koru — canavara dönüşme."],
        ["My bones shudder with every pulsebeat.", "Kemiklerim her nabız atışında titriyor."],
        ["Dark blood corrupts weak restraint.", "Karanlık kan zayıf iradeyi bozar."],
        ["Heed this dreaded warning.", "Bu korkulan uyarıya kulak ver."]
      ],
      story: {
        title: "A2 Bölüm 7: İçimdeki Canavar",
        image: "assets/a2-s07.jpg",
        en: "The ring freezes Mira's blood. Before I speak, a throbbing pulse burns my arm! Black veins spread past my shoulder. Hot fever hits me — eyes blur, dizzy, ready to collapse! A wild instinct screams: kill! Black flames surge and scorch the stone! \"Ren! Resist!\" Mira shouts, holding my hand. \"Keep your humanity! Do not yield!\" I shudder and suppress the fire before a cold blackout takes me. When I wake, my blade is red-hot — and Mira's hand is burned!",
        tr: "Yüzük Mira'nın kanını donduruyor. Ben konuşamadan zonklayan bir nabız kolumu yakıyor! Siyah damarlar omzumu aşıp yayılıyor. Yakıcı ateş vuruyor — gözlerim bulanıyor, başım dönüyor, yığılmak üzereyim! Vahşi bir içgüdü haykırıyor: öldür! Kara alevler patlayıp taşı kavuruyor! \"Ren! Diren!\" diye bağırıyor Mira elimi tutarak. \"İnsanlığını koru! Teslim olma!\" Soğuk bir bilinç kaybı beni almadan önce titreyerek ateşi bastırıyorum. Uyandığımda kılıcım kor gibi kızıl — ve Mira'nın eli yanmış!",
        cliffhanger: "Lanetli mühür Ren'in omzuna yayıldı ve kontrolünü kaybedip Mira'nın elini yaktı!",
        questions: [
          { q: "Ren'in omzuna ne yayılıyor?", options: ["Soğuk su", "Siyah damarlar / lanetli mühür", "Altın ışık"], answer: 1 },
          { q: "Ren uyandığında kimin eli yanmış?", options: ["Mira'nın eli", "Kael'in eli", "Demircinin eli"], answer: 0 }
        ]
      }
    }),

    // ===================== A2 SET 8 (811–840): Kırık Sancak =====================
    makePlayableSet({
      id: "a2-s08",
      order: 8,
      title: "Set 8: Kırık Sancak",
      theme: "Eski asker, geçmişin tanığı ve acı hatıralar",
      words: [
        ["veteran", "gazi / eski asker", "An old scarred veteran.", "Yaşlı yara izli gazi."],
        ["flag", "bayrak", "A burned red flag.", "Yanmış kırmızı bayrak."],
        ["unit", "birlik", "My old iron unit.", "Eski demir birliğim."],
        ["comrade", "silah arkadaşı", "Every comrade fell.", "Her silah arkadaşı düştü."],
        ["regret", "pişmanlık", "Heavy cold regret.", "Ağır soğuk pişmanlık."],
        ["haunt", "peşini bırakmamak", "Dead eyes haunt me.", "Ölü gözler peşimi bırakmıyor."],
        ["nightmare", "kabus", "Every sleep is nightmare.", "Her uyku kabus."],
        ["recall", "hatırlamak", "Recall the dark night.", "Karanlık geceyi hatırla."],
        ["flashback", "geçmişe dönüş", "A grim cold flashback.", "Kasvetli geçmişe dönüş."],
        ["witnessed", "tanıklık etti", "He witnessed the fall.", "Çöküşe tanıklık etti."],
        ["slain", "katledilmiş", "Men slain in mud.", "Çamurda katledilen adamlar."],
        ["retreat", "geri çekilme", "No time to retreat.", "Geri çekilmeye zaman yok."],
        ["surrender", "teslim olmak", "Never surrender alive.", "Asla sağ teslim olma."],
        ["abandon", "terk etmek", "Do not abandon friends.", "Arkadaşlarını terk etme."],
        ["outnumbered", "sayıca az", "We are outnumbered.", "Sayıca azız."],
        ["siege", "kuşatma", "A brutal winter siege.", "Acımasız kış kuşatması."],
        ["despair", "umutsuzluk", "Cold eyes of despair.", "Umutsuzluğun soğuk gözleri."],
        ["brokenman", "yıkılmış adam", "A silent brokenman.", "Sessiz yıkılmış adam."],
        ["remnant", "kalıntı", "The last war remnant.", "Son savaş kalıntısı."],
        ["ashwind", "kül rüzgarı", "Cold ashwind blows.", "Soğuk kül rüzgarı eser."],
        ["dogtag", "asker künyesi", "Hold the bloody dogtag.", "Kanlı künyeyi tut."],
        ["memorial", "anıt", "No stone memorial.", "Taş anıt yok."],
        ["salute", "selam", "One grim last salute.", "Son kasvetli selam."],
        ["burial", "cenaze / gömme", "A cold ash burial.", "Soğuk kül cenazesi."],
        ["silenceall", "tam sessizlik", "Silenceall falls.", "Tam sessizlik çöker."],
        ["echoing", "yankılanan", "Echoing cries of war.", "Yankılanan savaş çığlıkları."],
        ["bitterend", "acı son", "Fight to the bitterend.", "Acı sona kadar savaş."],
        ["survived", "sağ çıktı", "Only one survived.", "Sadece biri sağ çıktı."],
        ["lonely", "yalnız", "A lonely dead tower.", "Yalnız ölü kule."],
        ["burden", "yük", "Carry the heavy burden.", "Ağır yükü taşı."]
      ],
      sentences: [
        ["The old veteran is the last war remnant.", "Yaşlı gazi son savaş kalıntısı."],
        ["Every comrade in his unit was slain.", "Birliğindeki her silah arkadaşı katledildi."],
        ["Cold nightmare and regret haunt his rest.", "Soğuk kabus ve pişmanlık uykusunu bırakmıyor."],
        ["Outnumbered in the siege, they did not surrender.", "Kuşatmada sayıca az olsalar da teslim olmadılar."],
        ["He carries the heavy burden and a dogtag.", "Ağır yükü ve bir asker künyesini taşıyor."],
        ["Do not abandon a hurt friend to despair.", "Yaralı bir arkadaşı umutsuzluğa terk etme."],
        ["One grim salute before no stone memorial.", "Taşsız anıt önünde son kasvetli selam."],
        ["In ashwind, only one brokenman survived.", "Kül rüzgarında sadece bir yıkılmış adam sağ çıktı."],
        ["Recall the night we witnessed the fall.", "Çöküşe tanık olduğumuz geceyi hatırla."],
        ["We stand to the bitterend.", "Acı sona kadar ayaktayız."]
      ],
      story: {
        title: "A2 Bölüm 8: Hayalet Birlik",
        image: "assets/a2-s08.jpg",
        en: "In a lonely ruined camp, a brokenman veteran sits by a burned flag. Every comrade in his unit was slain five years back. He witnessed Eldor's fall — a bitter siege with no retreat. \"We were outnumbered,\" he says in despair. \"My heavy burden is regret.\" He hands me a cold dogtag from the ashwind. \"One boy survived that night — Kael abandoned him!\" I read the name on the steel tag: my father!",
        tr: "Yalnız yıkık bir kampta yıkılmış bir gazi yanmış bayrağın yanında oturuyor. Birliğindeki her silah arkadaşı beş yıl önce katledildi. Eldor'un düşüşüne tanıklık etti — geri çekilmeyen acımasız bir kuşatma. \"Sayıca azdık,\" diyor umutsuzlukla. \"Ağır yüküm pişmanlık.\" Kül rüzgarından soğuk bir künye uzatıyor. \"O gece tek bir çocuk sağ çıktı — Kael onu terk etti!\" Çelik künyedeki adı okuyorum: babam!",
        cliffhanger: "Gazi, beş yıl önceki kuşatmada Kael'in terk ettiği kişinin künyesini veriyor: Ren'in babası!",
        questions: [
          { q: "Gazi kimden bahsediyor?", options: ["Eldor kuşatmasından ve Kael'in terk ettiği adamdan", "Pazar yerinden", "Demirciden"], answer: 0 },
          { q: "Çelik künyede kimin adı yazıyor?", options: ["Toma'nın", "Ren'in babasının", "Vael'in"], answer: 1 }
        ]
      }
    }),

    // ===================== A2 SET 9 (841–870): Hain Kokusu =====================
    makePlayableSet({
      id: "a2-s09",
      order: 9,
      title: "Set 9: Hain Kokusu",
      theme: "Şüphe, yüzleşme ve takım içinde çatlak",
      words: [
        ["tension", "gerilim", "Cold tension grows.", "Soğuk gerilim büyüyor."],
        ["accuse", "suçlamak", "Do not accuse me!", "Beni suçlama!"],
        ["distrust", "güvensizlik", "Deep cold distrust.", "Derin soğuk güvensizlik."],
        ["hesitation", "tereddüt", "One moment hesitation.", "Bir anlık tereddüt."],
        ["confront", "yüzleşmek", "Confront the truth.", "Gerçekle yüzleş."],
        ["glimpse", "anlık bakış", "A glimpse of red steel.", "Kırmızı çeliğe anlık bakış."],
        ["hostile", "düşmanca", "Hostile eyes watch.", "Düşmanca gözler izliyor."],
        ["cornered", "köşeye sıkışmış", "Like a cornered beast.", "Köşeye sıkışmış canavar gibi."],
        ["grudge", "kin", "Hold a deep grudge.", "Derin bir kin tut."],
        ["envy", "kıskançlık", "No room for envy.", "Kıskançlığa yer yok."],
        ["defensive", "savunmada", "Her voice turns defensive.", "Sesi savunmaya geçiyor."],
        ["stare", "dik dik bakmak", "Stare into cold eyes.", "Soğuk gözlere dik bak."],
        ["snarl", "hırlamak", "A beast begins to snarl.", "Canavar hırlamaya başlıyor."],
        ["threat", "tehdit", "A silent steel threat.", "Sessiz çelik tehdit."],
        ["intimidate", "gözdağı vermek", "Try to intimidate us.", "Bize gözdağı vermeye çalış."],
        ["unsteady", "dengesiz / titrek", "Unsteady bloody hands.", "Titrek kanlı eller."],
        ["split", "bölünmek", "Do not split the squad.", "Mangayı bölme."],
        ["riftbetween", "aradaki çatlak", "The riftbetween widens.", "Aradaki çatlak genişliyor."],
        ["loyal", "sadık", "Who is still loyal?", "Kim hala sadık?"],
        ["disloyal", "sadakatsiz", "Kill the disloyal one.", "Sadakatsiz olanı öldür."],
        ["expose", "ifşa etmek", "Expose the hidden spy.", "Gizli casusu ifşa et."],
        ["doublecross", "arkadan bıçaklama", "A brutal doublecross.", "Acımasız arkadan bıçaklama."],
        ["scheme", "plan / entrika", "A cruel dark scheme.", "Acımasız karanlık plan."],
        ["manipulate", "yönlendirmek", "Kael loves to manipulate.", "Kael yönlendirmeyi sever."],
        ["pawn", "piyon", "We are only pawns.", "Biz sadece piyonuz."],
        ["trapdoor", "tuzak kapısı", "Open the trapdoor.", "Tuzak kapısını aç."],
        ["watchful", "dikkatli / gözcü", "Stay watchful tonight.", "Bu gece dikkatli kal."],
        ["uneasy", "huzursuz", "An uneasy cold night.", "Huzursuz soğuk gece."],
        ["grimace", "yüzünü buruşturmak", "Pain makes him grimace.", "Acı yüzünü buruşturuyor."],
        ["fracture", "çatlak / kırılma", "A deep team fracture.", "Derin ekip kırılması."]
      ],
      sentences: [
        ["Cold tension and distrust split our squad.", "Soğuk gerilim ve güvensizlik mangamızı bölüyor."],
        ["Mira confronts me with hostile eyes.", "Mira düşmanca gözlerle benimle yüzleşiyor."],
        ["We are pawns in Kael's dark scheme.", "Kael'in acımasız planında piyonuz."],
        ["He loves to manipulate every loyal man.", "Her sadık askeri yönlendirmeyi sever."],
        ["Do not accuse with no proof of doublecross.", "Arkadan bıçaklama kanıtı olmadan suçlama."],
        ["Stare coldly at the silent steel threat.", "Sessiz çelik tehdide soğukça dik bak."],
        ["Unsteady hands hold a hidden grudge.", "Titrek eller gizli bir kin tutuyor."],
        ["Expose the disloyal spy before curfew.", "Yasaktan önce sadakatsiz casusu ifşa et."],
        ["Uneasy shadows move near the trapdoor.", "Huzursuz gölgeler tuzak kapısı yanında geziyor."],
        ["This deep fracture grows fast.", "Bu derin çatlak hızla genişliyor."]
      ],
      story: {
        title: "A2 Bölüm 9: Kırılan Güven",
        image: "assets/a2-s09.jpg",
        en: "Uneasy tension is in the dark camp. I stare at Mira's ring — and she notices my distrust. \"Do not accuse me!\" she shouts, hostile and defensive. \"We are pawns in Kael's scheme — not loyal beasts!\" One moment of hesitation grows into a deep fracture. I step back like a cornered beast. Then a sudden glimpse of steel hits the trapdoor below! Not a fight between us... a hidden spy heard every word!",
        tr: "Huzursuz bir gerilim karanlık kampı dolduruyor. Mira'nın yüzüğüne dik bakıyorum — ve o güvensizliğimi fark ediyor. \"Beni suçlama!\" diye patlıyor, düşmanca ve savunmada. \"Kael'in planında piyonuz — sadık köpekler değil!\" Bir anlık tereddüt derin bir kırılmaya büyüyor. Köşeye sıkışmış bir canavar gibi geri adım atıyorum. Sonra aşağıdaki tuzak kapısında anlık bir çelik parıltısı görüyorum! Aramızda bir kavga değil... gizli bir casus her kelimeyi duydu!",
        cliffhanger: "Ren ve Mira birbirinden şüphelenirken, tuzak kapısının altındaki casus her şeyi duydu!",
        questions: [
          { q: "Ren ve Mira arasındaki kırılmaya ne sebep oluyor?", options: ["Güvensizlik ve yüzük", "Yemek paylaşımı", "Soğuk hava"], answer: 0 },
          { q: "Tuzak kapısının altında ne parlıyor?", options: ["Bir mum", "Gizli casusun çeliği", "Su"], answer: 1 }
        ]
      }
    }),

    // ===================== A2 SET 10 (871–900): Kızıl Kütüphane =====================
    makePlayableSet({
      id: "a2-s10",
      order: 10,
      title: "Set 10: Kızıl Kütüphane",
      theme: "Yasak arşiv, kan mühürlü kayıtlar ve büyük sır",
      words: [
        ["archive", "arşiv", "Enter the dark archive.", "Karanlık arşive gir."],
        ["tome", "kalın kitap", "An iron-bound tome.", "Demir ciltli kalın kitap."],
        ["ledger", "kayıt defteri", "A bloody war ledger.", "Kanlı savaş defteri."],
        ["entry", "kayıt / giriş", "Read the last entry.", "Son kaydı oku."],
        ["ink", "mürekkep", "Faded red ink.", "Solmuş kırmızı mürekkep."],
        ["margin", "kenar boşluğu", "Notes on the margin.", "Kenarda notlar."],
        ["sealbreak", "mühür kırma", "One quick sealbreak.", "Hızlı bir mühür kırma."],
        ["restricted", "yasak / kısıtlı", "A restricted cellar.", "Yasak bir mahzen."],
        ["forbid", "yasaklamak", "Kings forbid this book.", "Krallar bu kitabı yasaklar."],
        ["catalog", "dizin / katalog", "Search the old catalog.", "Eski dizini ara."],
        ["shelf", "raf", "A high dusty shelf.", "Yüksek tozlu raf."],
        ["dusty", "tozlu", "Old dusty pages.", "Eski tozlu sayfalar."],
        ["parchment", "parşömen kağıdı", "Torn yellow parchment.", "Yırtık sarı parşömen."],
        ["quill", "tüy kalem", "A black crow quill.", "Siyah karga tüy kalem."],
        ["record", "kayıt", "Keep every record.", "Her kaydı sakla."],
        ["chronicle", "tarihçe / vakayiname", "A grim chronicle.", "Kasvetli tarihçe."],
        ["experiment", "deney", "A cruel blood experiment.", "Acımasız kan deneyi."],
        ["subject", "denek / konu", "Subject zero escaped.", "Denek sıfır kaçtı."],
        ["vessel", "taşıyıcı / kap", "A human curse vessel.", "İnsan lanet taşıyıcısı."],
        ["origin", "köken", "Find the rift origin.", "Yarığın kökenini bul."],
        ["ritual", "ritüel", "A dark blood ritual.", "Karanlık kan ritüeli."],
        ["sacrifice", "kurban / fedakarlık", "A cruel human sacrifice.", "Acımasız insan kurbanı."],
        ["erase", "silmek", "Erase the true name.", "Gerçek adı sil."],
        ["burnedpage", "yanık sayfa", "A torn burnedpage.", "Yırtık yanık sayfa."],
        ["fragment", "parça", "One bloody fragment.", "Kanlı bir parça."],
        ["timeline", "zaman çizelgesi", "Check the war timeline.", "Savaş çizelgesini kontrol et."],
        ["unveil", "örtüsünü açmak", "Unveil the dark secret.", "Karanlık sırrı aç."],
        ["forbidden", "yasaklanmış", "Forbidden iron magic.", "Yasaklanmış demir büyü."],
        ["horrifying", "korkunç", "A horrifying truth.", "Korkunç bir gerçek."],
        ["vault", "kasa / mahzen", "Lock the red vault.", "Kırmızı mahzeni kilitle."]
      ],
      sentences: [
        ["We break into the restricted red vault.", "Yasak kırmızı mahzene giriyoruz."],
        ["Dusty shelves hold an iron tome.", "Tozlu raflarda demir ciltli kalın kitap var."],
        ["Read the dark ledger entry in red ink.", "Kırmızı mürekkepli kanlı defter kaydını oku."],
        ["This chronicle unveils a grim experiment.", "Bu tarihçe acımasız bir deneyi açığa çıkarıyor."],
        ["The dark ritual asked for sacrifice.", "Karanlık ritüel insan kurbanı istedi."],
        ["They worked to erase the subject origin.", "Denek sıfırın kökenini silmeye çalıştılar."],
        ["A burnedpage fragment shows the timeline.", "Yanık sayfa parçası zaman çizelgesini gösteriyor."],
        ["We are a living vessel for forbidden fire.", "Yasak ateş için yaşayan bir taşıyıcıyız."],
        ["Find the quill notes on the margin.", "Kenardaki tüy kalem notlarını bul."],
        ["This horrifying truth breaks every lie.", "Bu korkunç gerçek her yalanı kırıyor."]
      ],
      story: {
        title: "A2 Bölüm 10: Denek Sıfır",
        image: "assets/a2-s10.jpg",
        en: "We kill the spy and descend into the restricted archive vault. On a high dusty shelf lies an iron tome in red ink. Mira cuts the sealbreak. A horrifying chronicle opens: five years back, Blackwall started a grim blood experiment to build a curse vessel! One torn burnedpage fragment shows the origin of the Red Rift — first subject. I read the last entry cold: \"Vessel: Vael. Second Vessel: Ren.\"",
        tr: "Casusu öldürüp yasak arşiv mahzenine iniyoruz. Yüksek tozlu bir rafta kırmızı mürekkepli demir ciltli kalın bir kitap duruyor. Mira mührü kırıyor. Korkunç bir tarihçe açılıyor: beş yıl önce Blackwall bir lanet taşıyıcısı yaratmak için acımasız bir kan deneyi başlattı! Yırtık yanık bir sayfa parçası Kızıl Yarığın kökenini gösteriyor — Denek Sıfır. Son kaydı buz keserek okuyorum: \"Taşıyıcı: Vael. İkinci Taşıyıcı: Ren.\"",
        cliffhanger: "BOMBA GERÇEK: Kızıl Yarığı açan kan deneyini bizzat Blackwall yaptı — Vael Denek 1, Ren ise Denek 2!",
        questions: [
          { q: "Yasak mahzendeki kitap neyi ortaya çıkarıyor?", options: ["Yeni bir yemek tarifi", "Blackwall'un gizli kan deneyini", "Bir harita"], answer: 1 },
          { q: "Son kayıtta 'İkinci Taşıyıcı' olarak kimin adı var?", options: ["Toma", "Ren", "Mira"], answer: 1 }
        ]
      }
    })
  ];

  // Replace roadmap entries 6–10 now (we will append 11–15 next)
  const existing = window.LINGUA_A2.sets.filter((s) => s.order <= 5 || s.order > 10);
  window.LINGUA_A2.sets = [...existing.slice(0, 5), ...part2, ...existing.slice(5)];
  window.LINGUA_A2._helpers.part2Added = true;
})();
