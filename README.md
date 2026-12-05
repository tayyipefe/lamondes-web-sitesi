# La'mondes Cafe — Web Sitesi ve Yönetim Paneli

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=white) ![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?style=flat-square&logo=supabase&logoColor=white) ![Netlify](https://img.shields.io/badge/Netlify-00C7B7?style=flat-square&logo=netlify&logoColor=white)

Bir kafe için hazırladığım mobil uyumlu kurumsal web sitesi. Menü, galeri ve etkinlikler işletme sahibinin kendi
yönetim panelinden güncellenir; kod bilmeden içerik değiştirilebilir.

## Özellikler

- **Sayfalar:** ana sayfa, menü, galeri, hakkımızda, iletişim ve "Quiz Night" etkinlik sayfası
- **Yönetim paneli** (`admin/`): giriş, menü ve fiyat düzenleme, galeri yükleme, gelen mesajlar
- **Veritabanı:** Supabase (PostgreSQL); satır düzeyi güvenlik (RLS) kuralları `supabase/` klasöründe
- **Bildirim:** iletişim formundan mesaj gelince e-posta gönderen Supabase Edge Function
- **Yasal metinler:** KVKK aydınlatma metni, gizlilik, çerez, kullanım ve iade koşulları
- Tüm işletme bilgileri tek dosyadan (`assets/js/config.js`) yönetilir

## Teknolojiler

HTML5, CSS3, JavaScript, Supabase (PostgreSQL, Auth, Storage, Edge Functions), Node.js (yerel sunucu), Netlify

## Çalıştırma

1. Supabase'de yeni bir proje aç, `supabase/00-HEPSI-BIRDEN.sql` dosyasını SQL Editor'da çalıştır.
2. `assets/js/config.js` içine kendi Supabase adresini ve **anon** anahtarını yaz.
3. `SITEYI-AC.bat` dosyasını çalıştır ya da `node sunucu.js` komutuyla siteyi aç.

Ayrıntılı kurulum ve yönetim rehberi: [BENIOKU.md](BENIOKU.md)

## Not

Bu proje gerçek bir işletme için geliştirildi ve portföy amacıyla paylaşılıyor. Depodaki iletişim bilgileri, adresler ve anahtarlar örnek değerlerle değiştirildi. Kod Tayyip Efe Güneş'e aittir; izin alınmadan ticari olarak kullanılamaz.

---
Geliştiren: [Tayyip Efe Güneş](https://github.com/tayyipefe) · Bilgisayar Programcısı
