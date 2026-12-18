# Riset Tema, Warna, Tipografi — Liam CPNS

## Temuan kunci
- WCAG AA: teks normal ≥4.5:1, teks besar ≥3:1; AAA teks ≥7:1. Kontras maksimum 21:1 (putih pekat di hitam pekat) memicu halation (huruf tampak berpendar/blur, terutama astigmatisme) dan kelelahan pupil pada sesi panjang; zona nyaman baca lama sekitar 7:1–15:1 dengan latar tidak 100% terang/gelap.
- Mode terang (teks gelap di latar terang) terbukti dibaca lebih cepat/akurat untuk penglihatan normal (Piepenbrock dkk., Ergonomics 2013/2014); mode gelap unggul mengurangi silau di ruangan redup/malam. Uji crossover 2025: tidak ada beda signifikan kelelahan mata antar-mode dalam 1 jam — jadi pilihan mengikuti cahaya ruangan, bukan mitos.
- Animasi dekoratif = beban kognitif ekstrinsik (seductive details effect): mengganggu recall dan konsentrasi. Gerak yang dibenarkan: mikro-interaksi umpan balik (transisi tombol/progress ≤0,6 detik) dan gerak ambient sangat lambat di luar area soal. Hormati prefers-reduced-motion.
- Tipografi HP: isi 16–18px, line-height 1,5–1,65, sans-serif x-height besar, angka tabular untuk timer/skor.

## Palet terpasang (CSS variables, theme switcher ikon matahari/planet/bulan)
| Peran | Olympus · Soft Light Paper (default) | Asgard · Midnight Slate | Tartarus · Sepia Warm Dark |
|---|---|---|---|
| Background | #F7F3EA | #161B22 | #211A14 |
| Surface/kartu | #FFFCF4 | #1F2630 | #2C231B |
| Border | #D8CDB8 | #33404F | #4A3B2C |
| Teks utama | #2B2620 (14,6:1) | #E6E9EE (12,5:1) | #EDE3D3 (12,1:1) |
| Teks sekunder | #5F5648 (7,0:1) | #A8B3C0 (7,2:1) | #C4B299 (7,5:1) |
| Aksen | #8A6414 | #D9B45B | #D9A441 |
| Aksen hover/gradasi | #B98A2E | #E8C97A | #EABB63 |
| Benar | #176B45 | #6FD3A7 | #8FD0A8 |
| Salah | #B3261E | #FF9D94 | #FFAB9E |
| Tombol | gradasi aksen→hover, teks #FFFAF0/#241A05/#2A1C05 | | |

## Tipografi & tata letak
- Plus Jakarta Sans (judul brand Pirata One hanya untuk identitas, bukan isi soal).
- Isi 16,5px/1,62; teks soal 18px/1,65; opsi padding 15–16px, target sentuh ≥52px; kartu soal padding 22px.
- Timer/skor angka tabular agar tidak bergeser.

## Gerak (keputusan soal "gambar bergerak ala LiamvTrade")
Tidak ditambah gambar/karakter bergerak di halaman soal. Yang dipertahankan: orb latar sangat lambat (70–95 detik) + hero beranda melayang tipis (±4px); saat sesi soal berjalan latar otomatis meredup dan berhenti; prefers-reduced-motion mematikan semua animasi.
