# Star Wars App - Starships 🚀

Bu proje, Star Wars evrenindeki yıldız gemilerini listeleyen, arama yapılmasına olanak tanıyan ve detaylı teknik özelliklerini sunan bir Single Page Application (SPA) uygulamasıdır.

## ✨ Özellikler
- **Gemileri Listeleme:** SWAPI (Star Wars API) üzerinden tüm gemiler asenkron olarak çekilir.
- **Dinamik Arama:** Gemi adı veya modeline göre anlık arama yapılabilir.
- **Detay Sayfası:** Her geminin mürettebat, hız ve kapasite gibi teknik detayları gösterilir.
- **Daha Fazla Yükle:** Sayfalama (Pagination) yapısı ile daha fazla veri yüklenebilir.
- **Hata Yönetimi:** Dış servislerde oluşabilecek görsel hatalarına karşı yerel (local) görsel desteği mevcuttur.

## 🛠️ Teknolojiler
- **React** (Vite ile oluşturuldu)
- **React Router** (Sayfa yönetimi için)
- **Axios** (API istekleri için)
- **CSS** (Özel karanlık tema tasarımı)

## 🚀 Kurulum ve Çalıştırma

1. Projeyi bilgisayarınıza indirin veya clone'layın.
2. Terminali açın ve proje klasörüne gidin.
3. Gerekli paketleri yüklemek için:
   ```bash

npm install

   NOT: "Projede kullanılan dış görsel servisinin (visualguide) tarayıcılar tarafından 'güvenli değil' olarak işaretlenmesi ve bazı gemi ID'lerinin uyuşmaması nedeniyle, kullanıcı deneyimini (UX) korumak adına tüm gemiler için yüksek kaliteli ve yerel bir görsel (falcon.jpg) kullanılmıştır."



   
