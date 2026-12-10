# Programmer Portfolio — Full Screen Web + Android

Portfolio responsif dengan gaya sederhana seperti referensi: banner foto, logo bulat, nama, deskripsi, tombol kapsul, dan tautan sosial. Di layar desktop tombol tersusun beberapa kolom; di HP tampil satu kolom dan memenuhi lebar layar.

## Struktur
- `index.html` — konten halaman
- `css/style.css` — tampilan responsif full-screen
- `js/script.js` — tahun otomatis, tombol install, registrasi service worker
- `manifest.webmanifest` — metadata Progressive Web App
- `service-worker.js` — cache dasar agar bisa dibuka kembali offline setelah kunjungan pertama
- `assets/icons/` — ikon aplikasi
- `assets/images/` — tempat menyimpan foto sendiri

## Menjalankan lokal
Gunakan VS Code + Live Server, atau server lokal lain. PWA/service worker tidak akan aktif jika file dibuka langsung dengan `file://`.

## Publikasi
Upload seluruh isi folder ke hosting HTTPS, misalnya GitHub Pages, Netlify, atau Vercel. Service worker dan instalasi PWA membutuhkan HTTPS (localhost juga didukung untuk pengembangan).

## Install di Android
1. Buka URL website di Chrome Android.
2. Pilih menu browser `⋮` > `Install app` atau `Add to Home screen` (teks dapat berbeda).
3. Ikuti instruksi instalasi. Jika tombol `INSTALL APLIKASI` muncul di halaman, tombol itu juga bisa digunakan.
4. Setelah ditambahkan, buka dari ikon di layar utama. Tampilan akan berjalan seperti aplikasi (standalone), bukan aplikasi APK native.

## Personalisasi sebelum publish
Ganti nama, deskripsi, email, nomor WhatsApp, GitHub, LinkedIn, Instagram, skills, dan contoh proyek pada `index.html`. Ganti foto background pada `.hero-image` di `css/style.css`. Untuk penggunaan produksi, sebaiknya simpan foto di `assets/images/` dan gunakan path lokal.
