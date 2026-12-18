# Liam CPNS v1.0.0

Web aplikasi belajar CPNS 2026 untuk Liam — formasi **Pengadministrasi Perkantoran, Kementerian Hukum** (kebutuhan Umum, terdaftar 18 Desember 2026).

Bahasa desain keluarga LiamvTrade: tiga tema Olympus / Asgard / Tartarus, glassmorphism, background universe hidup, cincin navigasi bergerak, watermark xliamvr.

## Fitur

- **Bank soal 179 butir + pembahasan**: TWK 36, TIU 59 (termasuk varian numerik terhitung), TKP 48 (skor 1–5 tiap pilihan), SKB perkantoran 36.
- **Simulasi CAT**: SKD penuh 110 soal/100 menit (TWK 30, TIU 35, TKP 45) dengan penilaian dan ambang resmi, CAT mini 30 soal, CAT SKB 30 soal diskalakan dari format 100 soal/90 menit.
- **Latihan per kategori** dengan active recall (pilihan disembunyikan sampai menjawab dalam hati) dan pembahasan langsung.
- **Ulangan spaced repetition**: soal salah diulang besok, soal benar jedanya memanjang otomatis.
- **Latihan campuran (interleaving)** TWK + TIU + TKP + SKB.
- **Dashboard progres**: capaian per kategori, topik terlemah, soal sering salah, riwayat sesi, waktu belajar, runtutan hari.
- **Jadwal belajar otomatis** berdasarkan target tanggal SKD dan menit belajar per hari, dengan fase Fondasi → Penguatan → Simulasi → Penajaman.
- **Materi ringkas** per kategori + sumber resmi.
- Progres tersimpan lokal (localStorage), bisa ekspor/impor JSON. PWA: bisa di-install dan bekerja offline setelah kunjungan pertama.

## Struktur

```
index.html
css/style.css
js/questions.js   bank soal + pembahasan
js/app.js         mesin aplikasi
assets/icon.svg
manifest.webmanifest
sw.js             service worker offline
RISET.md          hasil riset kisi-kisi, SKB, dan metode belajar
```

## Pembaruan data

Repo ini sumber kebenaran aplikasi. Setiap push ke branch `main` otomatis
men-deploy ulang GitHub Pages, jadi soal, materi, dan fitur selalu versi
terbaru tanpa install ulang. Service worker memakai strategi network-first
(online = ambil terbaru, offline = salinan terakhir) dan versi cache di
`sw.js` dinaikkan tiap rilis bersama `APP_VERSION` di `js/app.js`.
Progres belajar tersimpan di localStorage perangkat dan tidak terhapus
oleh pembaruan; ekspor JSON berkala tetap disarankan sebagai cadangan.

## Ingesti berkas materi

Tab **Ingesti** di web dan `tools/ingest.py` mengubah berkas materi milik
owner (TXT/MD/CSV/JSON/HTML/PDF/DOCX/XLSX/ZIP/OCR gambar) menjadi bank soal
standar dengan atribusi sumber wajib, deduplikasi, karantina soal rusak, dan
laporan kualitas. Detail: [INGESTI.md](INGESTI.md).

## Deploy

- **GitHub Pages**: buat repo baru, unggah seluruh isi folder ini, aktifkan Pages dari branch utama. Tidak ada proses build.
- **Vercel**: impor folder/repo sebagai proyek statis, framework preset "Other", tanpa build command.

Soal latihan bersifat orisinal sesuai kisi-kisi resmi, bukan soal resmi BKN. Ketentuan dan jadwal akhir selalu mengikuti pengumuman resmi instansi dan SSCASN.

xliamvr · Olympus Forge
