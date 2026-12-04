# FRAMEQUIZ

 Anggota Kelompok

Kelompok ini terdiri dari empat anggota. Komposisi kelompok telah dikomunikasikan kepada dosen.
1. Maryam Azzahra — 2606751491
2. Muhammad Alfa Pratama — 2606751610
3. R. Audria Azzahra — 2606752292
4. Muhammad Faishal Firdaus — 2606751636
5. Justin Lenz Tobing - 2606751030

Mata kuliah: Teknologi Informasi & Dasar-dasar Pemrograman  
Tema: Kuis Tebak Film  
Nama website: FRAMEQUIZ  
Tagline: Satu dialog. Satu film.

Tentang FRAMEQUIZ

FRAMEQUIZ adalah website kuis untuk menebak judul film dari dialog ikoniknya. Pemain akan mendapat sepuluh pertanyaan, dan setiap pertanyaan menyediakan empat pilihan judul film.

Kami memilih tema ini karena film dekat dengan keseharian dan budaya populer. Kadang satu dialog saja sudah cukup untuk mengingatkan kita pada film tertentu. Ide itu kami jadikan permainan singkat yang bisa dimainkan sambil mengingat film Indonesia maupun internasional.

Masalah yang ingin kami jawab adalah pengalaman mengenali film yang biasanya hanya berupa aktivitas membaca atau melihat daftar judul terasa pasif dan kurang mengajak pengunjung berpartisipasi. Melalui FRAMEQUIZ, pengunjung diajak menebak dialog, menggunakan petunjuk, melihat hasil permainan, dan menjelajahi informasi film di halaman koleksi.

Fitur Website

- Kuis tebak dialog: pemain memilih satu jawaban dari empat pilihan.
- Timer 20 detik: hitung mundur dimulai setelah pemain menyelesaikan panduan Poppy dan menekan tombol mulai.
- Petunjuk: Poppy memberikan satu petunjuk pada setiap pertanyaan.
- Skor: jawaban benar mendapat 10 poin. Skor tertinggi adalah 100.
- Poppy: maskot yang menyambut pemain, menjelaskan cara bermain, dan memberi respons selama kuis.
- Animasi popcorn: popcorn muncul saat jawaban benar, masuk kembali ke wadah saat jawaban salah, dan meramaikan layar pada akhir permainan.
- Mode terang dan gelap: pilihan tema diterapkan di seluruh halaman dan disimpan di browser.
- Koleksi film: menampilkan poster, tahun rilis, negara, genre, sutradara, dan deskripsi singkat. Kolom pencarian membantu menemukan judul film.
- Kartu hasil: menampilkan skor, jumlah jawaban benar, jumlah jawaban yang belum tepat, dan tanggal permainan.

Halaman yang Tersedia

1. `index.html` — Beranda dan pengenalan FRAMEQUIZ.
2. `quiz.html` — Panduan Poppy, permainan, timer, petunjuk, dan penilaian.
3. `library.html` — Koleksi sepuluh film beserta poster dan informasinya.
4. `reveal.html` — Penjelasan singkat cara bermain.
5. `result.html` — Kartu hasil setelah permainan selesai.

Kelima halaman terhubung melalui menu navigasi yang sama.

Cara Pembuatan

Website ini dibuat dengan tiga teknologi utama:

- HTML untuk menyusun struktur dan isi setiap halaman.
- CSS untuk mengatur tata letak, warna, tampilan responsif, serta animasi.
- JavaScript murni (vanilla JavaScript) untuk menjalankan kuis, timer, sistem skor, petunjuk, pencarian film, pergantian tema, dan interaksi Poppy.

Data pertanyaan disimpan dalam array JavaScript. Elemen halaman diperbarui melalui DOM dan event listener. Pilihan mode warna serta hasil permainan disimpan menggunakan `localStorage`, sehingga dapat dibaca kembali saat berpindah halaman pada alamat website yang sama.

Poster film disimpan di folder `assets/posters` dan dipanggil menggunakan path relatif. Dengan begitu, poster ikut tersedia saat seluruh folder proyek diunduh.

Tools yang Digunakan

- Visual Studio Code
- HTML5
- CSS3
- JavaScript (vanilla)
- Live Server untuk menjalankan website secara lokal
- Git dan GitHub untuk menyimpan serta mengumpulkan proyek

FRAMEQUIZ dibuat tanpa CMS dan tanpa website builder. Struktur halaman, tampilan, dan interaksinya ditulis menggunakan HTML, CSS, dan JavaScript.


1. Unduh repository atau ekstrak file proyek.
2. Buka folder `FRAMEQUIZ` di Visual Studio Code. Pastikan folder yang dibuka berisi `index.html`, `quiz.html`, `library.html`, `reveal.html`, `result.html`, serta folder `css`, `js`, dan `assets`.
3. Buka `index.html`.
4. Klik kanan pada file tersebut, lalu pilih Open with Live Server.
5. Website akan terbuka di browser. Mulai dari halaman Beranda dan gunakan menu navigasi untuk membuka halaman lainnya.

Jika Live Server belum tersedia, pasang ekstensi Live Server dari Extensions di Visual Studio Code. Menjalankan website melalui Live Server disarankan agar penyimpanan tema dan hasil kuis dapat digunakan secara konsisten saat berpindah halaman.

Struktur Folder

```text
FRAMEQUIZ/
├── index.html
├── quiz.html
├── library.html
├── reveal.html
├── result.html
├── README.md
├── SUBMISSION-CHECKLIST.txt
├── css/
│   └── style.css
├── js/
│   ├── home.js
│   ├── library.js
│   ├── questions.js
│   ├── quiz.js
│   ├── result.js
│   └── theme.js
└── assets/
    └── posters/
        ├── ada-apa-dengan-cinta.jpg
        ├── dead-poets-society.jpg
        ├── dilan.jpg
        ├── jatuh-cinta-seperti-di-film-film.jpg
        ├── laut-bercerita.jpg
        ├── legally-blonde.jpg
        ├── mean-girls.jpg
        ├── merah-putih-one-for-all.jpg
        ├── sore.jpg
        └── the-devil-wears-prada.jpg
```

