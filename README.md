# Harmoni Nusantara — Portal Edukasi 6 Agama di Indonesia

Website edukasi interaktif berbasis **HTML, CSS, dan JavaScript murni (Vanilla JS)** dengan penyimpanan konten terpisah dalam format **JSON**. Dibuat untuk tugas mata kuliah Teknik Informatika.

## Fitur Utama
- **Beranda & Navigasi Kategori:** Pengantar dan akses cepat ke 6 kategori (Sejarah, Ajaran Pokok, Kitab Suci, Ibadah, Hari Raya, Tokoh) lintas 6 agama di Indonesia.
- **Detail Topik Interaktif:** Tombol pengalih tampilan antara **Penjelasan Ringkas** dan **Penjelasan Mendalam** lengkap dengan sumber rujukan.
- **Linimasa Sejarah:** Kronologi peristiwa sejarah yang dapat diklik untuk membaca uraian lengkapnya.
- **Kalender Hari Raya:** Daftar hari besar keagamaan beserta waktu dan penjelasan makna perayaannya.
- **Glosarium Pencarian:** Pencarian istilah kunci secara *real-time*.
- **FAQ Terfilter:** Tanya jawab yang dapat disaring berdasarkan kategori.
- **Kuis Per Kategori:** Evaluasi pemahaman pilihan ganda dengan umpan balik langsung dan pembahasan jawaban.
- **Mode Terang & Gelap:** Mendukung pergantian tema dengan penyimpanan preferensi otomatis (`localStorage`).

## Cara Menjalankan di Komputer Lokal
Karena menggunakan `fetch('data/konten.json')`, jalankan proyek melalui web server lokal (bukan klik ganda `file://`):
1. Buka folder proyek di **Visual Studio Code**.
2. Pasang ekstensi **Live Server**, lalu klik kanan `index.html` → **Open with Live Server**.
3. Atau gunakan terminal Python: `python -m http.server 8000`, lalu buka `http://localhost:8000`.
