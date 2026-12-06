# Currency Converter — Kelompok 8

Aplikasi konversi mata uang. Tugas Kelompok mata kuliah Pemrograman Mobile,
Universitas Muhammadiyah Tangerang (kelas A2, semester 7).

- **Live demo (web):** https://currencyconverterkel8.netlify.app/
- **Versi mobile:** proyek Capacitor di repo ini, bisa di-build jadi APK Android.

## Fitur

- 10 mata uang: USD, IDR, EUR, JPY, GBP, SGD, MYR, AUD, SAR, CNY
- Default: USD → IDR, jumlah 100
- Dropdown mata uang asal / tujuan, input jumlah, tombol swap
- Hasil konversi otomatis, baris kurs, status rate real-time, tombol "Perbarui rate"
- API kurs gratis (tanpa key): https://open.er-api.com/v6/latest/USD
- Bendera negara dari flagcdn.com
- Tetap bisa dibuka offline (service worker + rate cadangan kalau API gagal)

## Cara jalanin (web)

Buka folder `www/` lalu jalankan server statis apa saja, misal:

```bash
npx serve www
```

atau buka `www/index.html` langsung di browser (fitur rate real-time butuh
internet).

## Cara build APK (Android)

Butuh Node.js dan Android Studio / Android SDK:

```bash
npm install
npx cap sync android
npx cap open android
```

Lalu build dari Android Studio, atau lewat Gradle:

```bash
cd android && ./gradlew assembleDebug
```

File APK hasil build ada di `android/app/build/outputs/apk/debug/app-debug.apk`.
Aplikasi memakai `appId` `com.kel8.currencyconverter`.

## Struktur

```text
├── README.md
├── package.json            ← @capacitor/core + @capacitor/cli v7
├── capacitor.config.json   ← appId com.kel8.currencyconverter
└── www/
    ├── index.html          ← halaman utama
    ├── style.css           ← tampilan + layout HP
    ├── script.js           ← logika konversi
    ├── manifest.json       ← identitas PWA
    ├── sw.js               ← service worker (cache offline)
    └── icons/
        ├── icon-192.png
        └── icon-512.png
```

## Catatan

- Format angka memakai `id-ID`: hasil 2 desimal (mis. `IDR 1.809.898,07`),
  kurs 4 desimal (mis. `1 USD = 18.098,9807 IDR`).
- `theme-color` teal `#0f766e`, layout menyesuaikan layar kecil (≤ 480 px)
  dan safe-area HP berponi.
