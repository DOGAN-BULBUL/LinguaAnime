# LinguaAnime — Közlerin Kapısı (Gate of Embers)

En sık kullanılan **5.000 İngilizce kelimeyi** 30'arlık tematik setlerle öğreten ve bağlantılı bir **fantastik anime sagası** üzerinden pekiştiren statik web uygulaması.

## Özellikler
- **Global 5K Yol Haritası:** A1 (600 kelime, 20 set — **Hazır**), A2 (900), B1 (1.100), B2 (1.200), C1 (1.200).
- **Her Sette 4 Adımlı Akış:**
  1. **Kelime Ezberi:** 30 kelime, 3D flashcard, klavye kısayolları (`Boşluk` / Ok tuşları), normal & yavaş sesli okuma.
  2. **Günlük Cümleler:** Sadece o ana kadar öğrenilmiş kelimeler + yapı kelimeleriyle kurulmuş cümleler, sesli okuma ve Türkçe çeviri aç/kapa.
  3. **Hızlı Test:** 8 soruluk karışık test (kelime anlamı, boşluk doldurma, cümle eşleştirme).
  4. **Hikaye Bölümü:** *Közlerin Kapısı* sagasından tek sayfa bölüm, tıklanabilir kelimeler, karakter/özel ad açıklamaları, cliffhanger ve 2 anlama sorusu.
- **Oyunlaştırma:** XP, günlük seri (streak), rozetler, açık/koyu tema ve tarayıcıda (`localStorage`) otomatik kayıt.
- **Doğrulama:** `node validate.js` scripti ile her sette tam 30 benzersiz kelime ve bilinmeyen kelime kontrolü (A1: **600/600 benzersiz kelime, 0 hata**).

## Çalıştırma
Kurulum veya sunucu gerekmez. **`index.html`** dosyasını herhangi bir modern tarayıcıda açarak doğrudan çalıştırabilirsin.

## Görseller
Her A1 bölümü için tutarlı karakter tasarımlı anime görsel prompt'ları [`assets/prompts.md`](assets/prompts.md) dosyasında listelenmiştir.
