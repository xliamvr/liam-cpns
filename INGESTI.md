# Modul Ingesti & Standardisasi Materi

Berkas materi milik owner (Liam) diubah menjadi bank soal/materi web belajar
dengan atribusi sumber yang tidak pernah hilang.

## Dua jalur masuk

1. **Unggah di web** — tab **Ingesti** di aplikasi. Hasilnya tersimpan di
   perangkat itu; bisa diekspor sebagai JSON standar untuk dimasukkan ke repo.
2. **Kirim ke Hephaestus** — berkas dikirim lewat chat, diproses dengan
   `tools/ingest.py`, hasilnya masuk `data/bank-tambahan.json`, di-push, dan
   web memuatnya otomatis di semua perangkat.

## Format yang didukung

TXT, MD, CSV/TSV, JSON, HTML, PDF, DOCX, XLSX, ZIP (rekursif), gambar (OCR).
Di web, PDF/DOCX/XLSX/ZIP/OCR memakai pustaka CDN yang dimuat saat dibutuhkan
(perlu internet pertama kali). Di CLI: `pdftotext` untuk PDF, `tesseract`
untuk OCR bila tersedia.

## Skema standar

```json
{
  "id_soal": "imp-<hash>",
  "kategori": "TWK|TIU|TKP|SKB",
  "topik": "Umum",
  "pertanyaan": "...",
  "opsi": ["...", "...", "...", "...", "..."],
  "jawaban_benar": 0,
  "skor_tkp": [5, 4, 3, 2, 1],
  "pembahasan": "...",
  "tingkat_kesulitan": "mudah|sedang|sulit|belum-dinilai",
  "sumber": { "berkas": "...", "asal": "...", "tautan": "...", "label": "..." },
  "kualitas": ["tanpa-pembahasan"],
  "hash": "..."
}
```

## Aturan kualitas

- **Atribusi wajib**: `sumber.label` tampil di kartu soal, pembahasan latihan,
  dan pembahasan hasil CAT. Soal bawaan berlabel "Bank orisinal Liam CPNS".
- **Deduplikasi** dari teks pertanyaan ternormalisasi, terhadap bank bawaan,
  bank repo, dan bank impor perangkat.
- **Karantina**: soal tanpa kunci atau opsi tidak lengkap tidak masuk latihan;
  dilaporkan dengan alasannya.
- **Penanda kualitas**: `tanpa-pembahasan`, `opsi-duplikat-ambigu`,
  `skor-tkp-perkiraan` (sumber TKP hanya memberi pilihan terbaik; skor lain
  diperkirakan menurun dan ditandai, bukan diklaim resmi),
  `pertanyaan-sangat-pendek`.
- **Laporan** tiap berkas: soal masuk per kategori, duplikat, karantina,
  materi, catatan kualitas.

## CLI

```bash
python3 tools/ingest.py berkas.pdf --label "Modul milik Liam" --kategori TWK
python3 tools/ingest.py arsip.zip --label "Arsip pribadi" --tautan https://...
```

Standardisasi CLI memakai `js/ingest.js` yang sama dengan web, jadi skemanya
identik. Setelah CLI, commit + push; GitHub Pages deploy ulang otomatis.
