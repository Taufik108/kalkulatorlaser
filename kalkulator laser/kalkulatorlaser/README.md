# Kalkulator Harga Plat Logam

## Deskripsi
Kalkulator Harga Plat Logam adalah aplikasi web yang memungkinkan pengguna untuk menghitung harga plat logam berdasarkan jenis material, ketebalan, kualitas, panjang, dan lebar. Aplikasi ini dirancang dengan antarmuka yang responsif dan mudah digunakan.

## Struktur Proyek
```
kalkulatorlaser
├── src
│   ├── index.html       # Struktur HTML untuk aplikasi
│   ├── app.js           # Logika utama untuk kalkulator
│   ├── index.css        # Gaya CSS untuk aplikasi
│   └── utils
│       └── priceCalculator.js # Fungsi terkait perhitungan harga
├── .gitignore           # File untuk mengabaikan file tertentu di Git
├── package.json         # Konfigurasi npm untuk proyek
├── README.md            # Dokumentasi proyek
└── LICENSE              # Informasi lisensi proyek
```

## Instalasi
1. Clone repositori ini ke mesin lokal Anda:
   ```
   git clone https://github.com/Taufik108/kalkulatorlaser.git
   ```
2. Masuk ke direktori proyek:
   ```
   cd kalkulatorlaser
   ```
3. Instal dependensi yang diperlukan:
   ```
   npm install
   ```

## Penggunaan
1. Buka file `src/index.html` di browser Anda.
2. Pilih jenis material, ketebalan, kualitas, panjang, dan lebar plat.
3. Hasil perhitungan harga akan ditampilkan di bagian bawah formulir.

## Lisensi
Proyek ini dilisensikan di bawah [Lisensi MIT](LICENSE).