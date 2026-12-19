# Harcama Takibi

Günlük harcamalarını kategori bazlı kaydedip takip etmek, aylık bütçe limitini kontrol altında tutmak ve harcama dağılımını hızlıca görmek için geliştirilmiş React Native (Expo) uygulaması.

## Canlı Bağlantı
- Web (GitHub Pages): `https://KULLANICI_ADINIZ.github.io/harcama-takibi` *(yayınladıktan sonra güncelleyin)*
- Tanıtım Videosu: `VIDEO_BAGLANTISI` *(14. haftada ekleyin)*

## Ekran Görüntüleri
*(14. haftada `docs/` klasörüne 3–4 ekran görüntüsü ekleyip buraya bağlayın.)*

## Kullanılan Teknolojiler ve Seçmeli Özellik
- **React Native & Expo (SDK 52)** — Mobil ve web ortak kod tabanı
- **Expo Router** — Sekme (`tabs`) ve yığın (`stack`) tabanlı gezinme, `/harcama/[id]` detay rotası
- **AsyncStorage** — Cihazda kalıcı veri saklama
- **Seçmeli özellik (Teknik derinlik):** `Context API` (`AppContext`) ile uygulama geneli karanlık/aydınlık mod, aylık bütçe limiti ve harcama durumu yönetimi

## Özellikler
- Harcama ekleme, düzenleme ve onaylı silme (`map`, `filter`, `find` ile immutability)
- Arama, kategori filtreleme ve tarih/tutara göre sıralama
- Kontrollü form (`useState`) ve anlaşılır alan bazlı hata mesajları
- Yükleniyor (`ActivityIndicator`), boş liste, arama sonucu yok ve hata durumları
- Telefon ve masaüstü tarayıcıya uyumlu tasarım ve ikon butonlarında `accessibilityLabel`

## Yerel Kurulum
```bash
npm install
npx expo start
```
Web'de açmak için terminalde `w` tuşuna basabilir veya `npx expo start --web` çalıştırabilirsiniz.

## GitHub Pages'te Yayınlama
1. GitHub'da `harcama-takibi` adlı herkese açık bir depo oluşturun ve projeyi yükleyin.
2. Yayın komutunu çalıştırın:
   ```bash
   npm run deploy
   ```
3. GitHub'da **Settings → Pages** altında **Deploy from a branch**, dal olarak **gh-pages** ve **/ (root)** seçin.
