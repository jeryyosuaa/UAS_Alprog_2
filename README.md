# Harmoni Nusantara — Portal Edukasi 6 Agama di Indonesia

Website edukasi interaktif berbasis **HTML, CSS, dan JavaScript murni (Vanilla JS)** dengan penyimpanan konten terpisah dalam format **JSON**. Dibuat untuk tugas mata kuliah Teknik Informatika.

## Struktur File (Siap Upload ke Root GitHub Pages)
Semua file diletakkan sejajar di dalam satu folder agar dapat langsung di-*select all* (`Ctrl+A`) dan diunggah ke halaman utama (*root*) repositori GitHub tanpa perlu menyesuaikan jalur sub-folder:
- `index.html` — Kerangka utama aplikasi (navigasi, kontainer halaman, toggle tema)
- `style.css` — Sistem desain, variabel mode terang/gelap, dan komponen UI
- `responsive.css` — Penyesuaian tampilan tablet & ponsel
- `data-loader.js` — Pengambilan data `konten.json` dan helper keamanan HTML
- `views.js` — Render Beranda, Daftar Topik per Kategori, dan Detail Topik (Ringkas/Mendalam)
- `features.js` — Fitur interaktif: Linimasa, Kalender Hari Raya, Glosarium, FAQ, Kuis
- `app.js` — Routing SPA berbasis hash (`#`), manajemen tema gelap/terang, inisialisasi
- `konten.json` — Data terstruktur (12 topik, linimasa, hari raya, glosarium, FAQ, kuis)

## Cara Publikasi ke GitHub Pages
1. Ekstrak folder `harmoni-nusantara`.
2. Buka folder tersebut, blok semua file (`Ctrl + A`), lalu tarik (*drag & drop*) ke repositori GitHub Anda (**Add file → Upload files**) dan klik **Commit changes**.
3. Masuk ke **Settings → Pages**, pilih Branch **`main`** dan folder **`/ (root)`**, lalu klik **Save**.
