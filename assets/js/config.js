/* ============================================================================
   La'mondes — Yapılandırma
   İşletme bilgileri BURADAN yönetilir; tüm sayfalara otomatik yansır.

   Buradaki anahtar "anon" (public) anahtardır; tarayıcıda görünmesi normaldir.
   Güvenlik, Supabase üzerindeki RLS politikalarıyla sağlanır.
   ASLA "service_role" anahtarını buraya yazmayın.
   ========================================================================== */
window.LM_CONFIG = {
  SUPABASE_URL: "https://PROJE-ADIN.supabase.co",
  SUPABASE_ANON_KEY:
    "SUPABASE_ANON_KEY_BURAYA",
  BUCKET: "lm-medya",

  /* --------------------------------------------------------------------------
     QR KODLARI
     Ana sayfadaki iki QR kod bu adresten üretilir:
       1. Menü QR   → SITE_ADRESI + "/menu.html"
       2. Site QR   → SITE_ADRESI
     Alan adınızı aldığınızda SADECE aşağıdaki satırı değiştirin;
     QR kodları kendiliğinden güncellenir, yeniden üretmeye gerek yoktur.

     ⚠ Netlify'da site adını farklı seçtiyseniz (örn. lamondes.netlify.app)
     bu satırı ona göre düzeltin — QR kodları buradan üretiliyor.
     İleride kendi alan adınızı alırsanız yine sadece burayı değiştirin.
     -------------------------------------------------------------------------- */
  SITE_ADRESI: "https://lamondescafe.netlify.app",

  ISLETME: {
    ad: "La'mondes",
    altAd: "Cafe & Bakery",

    adres: "Mimar Sinan Mah., Ayık Sk. No:18",
    ilce: "41780 Körfez / Kocaeli",

    telefon: "+90 500 000 00 00",
    telefonLink: "tel:+905000000000",

    eposta: "iletisim@ornek-kafe.com",

    /* Çalışma saatleri. Tek satır varsa sitede her zaman vurgulanır. */
    saatler: [["Her gün", "11:00 – 00:00"]],

    sosyal: {
      instagram: "https://www.instagram.com/lamondescafe?igsh=NDM4OGh6NTMzN2Rv",
      whatsapp: "https://wa.me/905000000000"
    },

    /* --- Google Haritalar ---------------------------------------------------
       harita      : iletişim sayfasındaki gömülü harita
       haritaYol   : "Yol tarifi al" bağlantısı
       googleProfil: "Google'da görüntüle" bağlantısı
       yorumYaz    : "Google'da yorum yaz" bağlantısı

       NOT: yorumYaz şu an arama tabanlıdır — kullanıcıyı işletme kartınıza
       götürür, oradan yorum yazabilir. Doğrudan yorum kutusunu açmak için
       Place ID gerekir:
         1) https://developers.google.com/maps/documentation/places/web-service/place-id
            adresindeki "Place ID Finder" aracına işletmenizi yazın
         2) Çıkan ID'yi (ChIJ... ile başlar) aşağıdaki satıra yerleştirin:
            yorumYaz: "https://search.google.com/local/writereview?placeid=BURAYA_ID"
    ------------------------------------------------------------------------ */
    harita:
      "https://maps.google.com/maps?q=" +
      encodeURIComponent("Mimar Sinan Mahallesi, Ayık Sokak No:18, 41780 Körfez, Kocaeli") +
      "&t=&z=17&ie=UTF8&iwloc=&output=embed",

    haritaYol:
      "https://www.google.com/maps/dir/?api=1&destination=" +
      encodeURIComponent("Mimar Sinan Mahallesi, Ayık Sokak No:18, 41780 Körfez, Kocaeli"),

    googleProfil:
      "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent("La'mondes Cafe Ayık Sokak Körfez Kocaeli"),

    yorumYaz:
      "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent("La'mondes Cafe Ayık Sokak Körfez Kocaeli")
  }
};
