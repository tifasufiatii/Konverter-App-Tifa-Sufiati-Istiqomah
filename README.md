# Pastel Unit Converter

Aplikasi konversi satuan berbasis Expo + React Native dengan desain pastel kawaii, responsif, dan mudah dikembangkan.

## Fitur Utama

- Konversi satuan fleksibel berbasis variabel KONVERSI.
- Tambah jenis konversi baru cukup menambahkan 1 item pada array KONVERSI di App.js.
- Tombol Tukar Arah untuk membalik satuan asal dan tujuan.
- Validasi input:
  - Mencegah input kosong.
  - Menolak karakter non-angka.
  - Menangani nilai tidak valid.
- Hasil konversi tampil otomatis saat input valid.
- UI modern, minimalis, cute pastel (pink + baby blue + putih).
- Font Poppins untuk seluruh aplikasi.
- Kartu hasil dengan microcopy ramah dan animasi kecil.
- Tata letak responsif untuk smartphone dan laptop/web.

## Teknologi

- Expo SDK 58
- React Native
- React
- expo-status-bar
- @expo-google-fonts/poppins
- expo-font

## Struktur Proyek

- App.js: logika utama konversi + tampilan UI.
- index.js: entry point aplikasi.
- app.json: konfigurasi Expo.
- assets/: ikon dan aset aplikasi.

## Cara Install

1. Clone repository:

   git clone https://github.com/tifasufiatii/Konverter-App-Tifa-Sufiati-Istiqomah.git

2. Masuk ke folder project:

   cd Konverter-App-Tifa-Sufiati-Istiqomah

3. Install dependencies:

   npm install

## Cara Menjalankan Aplikasi

1. Jalankan development server:

   npm run start

2. Pilih target platform:

   - Android:

     npm run android

   - iOS:

     npm run ios

   - Web:

     npm run web

3. Opsi menjalankan di smartphone:

   - Install Expo Go di HP.
   - Pastikan HP dan laptop berada di jaringan yang sama.
   - Scan QR code dari terminal atau browser Expo.

## Menambah Konversi Baru

Buka App.js, lalu tambahkan satu object baru di array KONVERSI dengan format:

{
  id: 'm-ft',
  label: 'Panjang',
  satuanAsal: 'm',
  satuanTujuan: 'ft',
  maju: (x) => x * 3.28084,
  balik: (x) => x / 3.28084,
  icon: '📏',
}

Keterangan:

- maju: fungsi konversi dari satuanAsal ke satuanTujuan.
- balik: fungsi konversi kebalikannya.

## Script NPM

- npm run start: Menjalankan Expo dev server.
- npm run android: Menjalankan pada Android.
- npm run ios: Menjalankan pada iOS.
- npm run web: Menjalankan versi web.

## Catatan

- Jika ada masalah versi package Expo, jalankan:

  npx expo install --fix

- Jika bundler terasa bermasalah, coba restart dengan clear cache:

  npx expo start -c

## Lisensi

Project ini menggunakan lisensi MIT. Lihat file LICENSE untuk detail.
