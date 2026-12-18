/* Bank soal orisinal sesuai kisi-kisi SKD KepmenPANRB 674/2026 dan tugas
   Pengadministrasi Perkantoran. Bukan soal resmi BKN. */
(function () {
  const Q = [];
  let n = 0;
  const add = (cat, topic, q, opts, ans, exp) =>
    Q.push({ id: cat.toLowerCase() + "-" + (++n), cat, topic, q, opts, ans, exp });
  const tkp = (topic, q, opts, exp) =>
    Q.push({ id: "tkp-" + (++n), cat: "TKP", topic, q, opts: opts.map(o => o[0]), scores: opts.map(o => o[1]), ans: opts.findIndex(o => o[1] === 5), exp });

  /* ================= TWK ================= */
  add("TWK","Pancasila","Sila Pancasila yang menjadi landasan utama musyawarah untuk mencapai mufakat dalam pengambilan keputusan bersama adalah…",
    ["Sila kedua","Sila ketiga","Sila keempat","Sila kelima","Sila pertama"],2,
    "Sila keempat (Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan) menekankan musyawarah mufakat. Sila kelima soal keadilan sosial, sila ketiga soal persatuan.");
  add("TWK","Pancasila","Seorang ASN menolak gratifikasi dari pemohon layanan meskipun tidak ada yang melihat. Sikap ini paling tepat mencerminkan pengamalan Pancasila sila…",
    ["Pertama","Kedua","Ketiga","Keempat","Kelima"],1,
    "Menolak gratifikasi adalah wujud kemanusiaan yang adil dan beradab sekaligus integritas: memperlakukan semua pemohon secara adil tanpa membeda-bedakan. Kuncinya kata 'adil' pada sila kedua.");
  add("TWK","Pancasila","Pancasila sebagai dasar negara berkedudukan sebagai sumber dari segala sumber hukum. Makna pernyataan tersebut adalah…",
    ["Semua peraturan perundang-undangan tidak boleh bertentangan dengan nilai Pancasila","Pancasila dapat diubah oleh DPR setiap periode","Pancasila hanya berlaku bagi aparatur negara","Peraturan daerah lebih tinggi dari Pancasila","Pancasila menggantikan UUD NRI 1945"],0,
    "Sebagai sumber dari segala sumber hukum, seluruh peraturan di bawahnya harus selaras dengan Pancasila. Pancasila tidak diganti UUD; UUD justru menjabarkannya.");
  add("TWK","UUD 1945","Perubahan (amendemen) UUD NRI Tahun 1945 dilakukan sebanyak empat kali pada tahun…",
    ["1998–2001","1999–2002","2000–2004","1997–2000","2001–2004"],1,
    "Amendemen UUD 1945 berlangsung empat tahap: 1999, 2000, 2001, dan 2002. Ingat rentangnya 1999–2002.");
  add("TWK","UUD 1945","Menurut UUD NRI 1945, kekuasaan kehakiman dilakukan oleh Mahkamah Agung dan Mahkamah Konstitusi. Ketentuan ini terdapat pada bab tentang…",
    ["Pemerintahan Daerah","Kekuasaan Kehakiman","Hak Asasi Manusia","Pertahanan dan Keamanan","Perekonomian Nasional"],1,
    "Bab IX UUD 1945 mengatur Kekuasaan Kehakiman (Pasal 24–25), termasuk Mahkamah Agung dan Mahkamah Konstitusi.");
  add("TWK","UUD 1945","Setiap warga negara berhak mendapat pendidikan dan pemerintah wajib membiayai pendidikan dasar. Ketentuan ini diatur dalam UUD NRI 1945 Pasal…",
    ["Pasal 27","Pasal 28","Pasal 30","Pasal 31","Pasal 33"],3,
    "Pasal 31 mengatur pendidikan dan kebudayaan, termasuk kewajiban negara membiayai pendidikan dasar dan alokasi minimal 20% APBN/APBD.");
  add("TWK","UUD 1945","Presiden dan Wakil Presiden memegang jabatan selama lima tahun dan sesudahnya dapat dipilih kembali dalam jabatan yang sama untuk…",
    ["Dua kali masa jabatan berturut-turut","Satu kali masa jabatan lagi","Tanpa batas periode","Tiga kali masa jabatan","Hanya jika disetujui MPR"],1,
    "Pasal 7 UUD 1945 hasil amendemen: masa jabatan 5 tahun dan hanya dapat dipilih kembali untuk satu kali masa jabatan lagi (maksimal dua periode).");
  add("TWK","NKRI","Bentuk negara Indonesia menurut Pasal 1 ayat (1) UUD NRI 1945 adalah…",
    ["Negara federal","Negara kesatuan yang berbentuk republik","Negara monarki konstitusional","Negara serikat","Negara demokrasi parlementer"],1,
    "Pasal 1 ayat (1): 'Negara Indonesia ialah Negara Kesatuan, yang berbentuk Republik.' Bentuk negara = kesatuan, bentuk pemerintahan = republik.");
  add("TWK","NKRI","Otonomi daerah di Indonesia memberikan kewenangan kepada daerah untuk mengatur urusan pemerintahan sendiri, kecuali urusan yang oleh undang-undang ditentukan sebagai urusan pemerintah pusat. Urusan yang tetap menjadi kewenangan pusat antara lain…",
    ["Kebersihan pasar","Perizinan usaha mikro","Pertahanan, keamanan, dan moneter","Pengelolaan taman kota","Retribusi parkir"],2,
    "Urusan absolut pemerintah pusat: politik luar negeri, pertahanan, keamanan, yustisi, moneter/fiskal nasional, dan agama. Sisanya dapat didesentralisasikan.");
  add("TWK","Bhinneka Tunggal Ika","Semboyan Bhinneka Tunggal Ika diambil dari kitab Sutasoma karya…",
    ["Mpu Tantular","Mpu Prapanca","Mpu Kanwa","Mpu Sedah","Mpu Panuluh"],0,
    "Bhinneka Tunggal Ika berasal dari Kakawin Sutasoma karya Mpu Tantular pada masa Majapahit. Mpu Prapanca menulis Negarakertagama.");
  add("TWK","Bhinneka Tunggal Ika","Di kantor, rekan kerja berbeda suku dan agama meminta tukar jadwal piket karena hari besar agamanya. Sikap yang paling sesuai Bhinneka Tunggal Ika adalah…",
    ["Menolak karena jadwal sudah tetap untuk semua","Mengabulkan selama tugas tetap berjalan dan dicatat resmi","Mengabulkan diam-diam tanpa sepengetahuan atasan","Meminta imbalan untuk menggantikan","Menyarankan ia mengambil cuti tahunan saja"],1,
    "Menghargai perbedaan sambil menjaga layanan tetap berjalan dan tercatat resmi adalah inti Bhinneka Tunggal Ika dalam praktik kerja.");
  add("TWK","Nasionalisme","Nasionalisme dalam konteks ASN modern paling tepat diwujudkan dengan…",
    ["Mengutamakan kelompok asal daerah dalam pelayanan","Bekerja profesional melayani seluruh warga tanpa diskriminasi","Menolak semua budaya asing tanpa kecuali","Hanya membeli produk dari daerah sendiri","Menghindari kerja sama dengan pihak luar negeri"],1,
    "Nasionalisme ASN = loyal pada negara dan melayani seluruh warga secara adil dan profesional, bukan primordialisme kedaerahan.");
  add("TWK","Nasionalisme","Peristiwa Sumpah Pemuda 28 Oktober 1928 penting bagi nasionalisme Indonesia karena…",
    ["Mengawali perlawanan bersenjata melawan Belanda","Menegaskan tekad satu tanah air, satu bangsa, dan satu bahasa persatuan","Membentuk pemerintahan Republik Indonesia","Menghapus kerajaan-kerajaan di Nusantara","Menetapkan Pancasila sebagai dasar negara"],1,
    "Sumpah Pemuda meneguhkan persatuan: satu tanah air Indonesia, satu bangsa Indonesia, menjunjung bahasa persatuan Bahasa Indonesia.");
  add("TWK","Integritas","Integritas seorang ASN ditunjukkan oleh keselarasan antara…",
    ["Jabatan dan penghasilan","Pikiran, perkataan, dan perbuatan berdasarkan nilai kejujuran","Atasan dan bawahan","Aturan tertulis dan kebiasaan lama","Target kerja dan bonus"],1,
    "Definisi integritas dalam kisi-kisi TWK: keselarasan pikiran, perkataan, sikap, dan tindakan berdasarkan kejujuran, tanggung jawab, dan konsistensi.");
  add("TWK","Integritas","Anda menemukan kesalahan data pada laporan yang sudah terlanjur dikirim ke atasan dan kesalahan itu menguntungkan unit Anda. Tindakan berintegritas adalah…",
    ["Diam saja karena laporan sudah terkirim","Segera melapor dan mengajukan perbaikan data secara resmi","Menunggu sampai ada yang mempertanyakan","Mengubah data diam-diam di arsip","Menyalahkan rekan yang membantu menyusun"],1,
    "Integritas berarti jujur dan bertanggung jawab meski merugikan diri/unit: laporkan dan perbaiki melalui jalur resmi.");
  add("TWK","Bela Negara","Nilai dasar bela negara yang tercermin dari kesediaan mendahulukan kepentingan bangsa di atas kepentingan pribadi adalah…",
    ["Cinta tanah air","Kesadaran berbangsa dan bernegara","Setia kepada Pancasila","Rela berkorban untuk bangsa dan negara","Kemampuan awal bela negara"],3,
    "Lima nilai dasar bela negara: cinta tanah air, kesadaran berbangsa-bernegara, setia Pancasila, rela berkorban, kemampuan awal bela negara. Kata kuncinya 'mendahulukan kepentingan bangsa' = rela berkorban.");
  add("TWK","Bela Negara","Bela negara bagi pegawai administrasi perkantoran paling nyata dilakukan dengan…",
    ["Ikut latihan militer setiap bulan","Menjaga kerahasiaan dokumen negara dan bekerja sesuai prosedur","Membawa pulang dokumen penting agar aman","Menolak tugas dari atasan yang berbeda pendapat","Mengunggah kegiatan kantor ke media sosial"],1,
    "Bela negara sesuai profesi: menjaga rahasia jabatan/dokumen negara dan bekerja sesuai prosedur adalah kontribusi nyata pegawai administrasi.");
  add("TWK","Bahasa Indonesia","Penulisan kata yang baku menurut kaidah Bahasa Indonesia adalah…",
    ["Apotik","Ijin","Jadual","Kualitas","Nasehat"],3,
    "Bentuk baku: apotek, izin, jadwal, kualitas, nasihat. Hanya 'kualitas' yang baku pada pilihan di atas.");
  add("TWK","Bahasa Indonesia","Kalimat yang paling efektif untuk surat dinas adalah…",
    ["Dengan ini kami beritahukan bahwa rapat akan dilaksanakan pada hari Senin.","Rapat dilaksanakan Senin.","Kami memberitahukan rapat pada hari Senin dilaksanakan.","Bahwa rapat Senin akan dilaksanakan kami beritahukan.","Rapat pada hari Senin akan dilaksanakan oleh kami."],0,
    "Kalimat efektif surat dinas: subjek jelas, struktur lengkap, dan hemat. Pilihan pertama paling lengkap dan baku strukturnya.");
  add("TWK","Bahasa Indonesia","Penggunaan tanda baca yang tepat terdapat pada kalimat…",
    ["Rapat dihadiri oleh Kepala Bagian, Kepala Subbagian dan staf.","Rapat dihadiri oleh Kepala Bagian, Kepala Subbagian, dan staf.","Rapat dihadiri oleh: Kepala Bagian, Kepala Subbagian, dan staf.","Rapat, dihadiri oleh Kepala Bagian Kepala Subbagian dan staf.","Rapat dihadiri oleh Kepala Bagian; Kepala Subbagian; dan staf."],1,
    "Perincian tiga unsur atau lebih memakai koma sebelum kata 'dan' terakhir. Titik dua tidak dipakai jika kalimat belum lengkap sebelum perincian.");
  add("TWK","Bahasa Indonesia","Kata 'mengadministrasikan' terbentuk dari kata dasar 'administrasi' dengan imbuhan…",
    ["me- … -kan","meng- … -i","meN- … -kan","ber- … -kan","peN- … -an"],2,
    "Imbuhan meN-…-kan pada kata berawalan vokal 'administrasi' menjadi mengadministrasikan. Huruf N menunjukkan nasal yang menyesuaikan bunyi awal kata dasar.");
  add("TWK","Pancasila","Lambang negara Garuda Pancasila memegang perisai dengan bintang di tengah. Bintang melambangkan sila…",
    ["Pertama","Kedua","Ketiga","Keempat","Kelima"],0,
    "Bintang = Ketuhanan Yang Maha Esa. Rantai = sila kedua, pohon beringin = ketiga, kepala banteng = keempat, padi kapas = kelima.");
  add("TWK","UUD 1945","Lembaga negara yang berwenang menguji undang-undang terhadap UUD NRI 1945 adalah…",
    ["Mahkamah Agung","Mahkamah Konstitusi","Dewan Perwakilan Rakyat","Komisi Yudisial","Badan Pemeriksa Keuangan"],1,
    "Pengujian UU terhadap UUD adalah kewenangan Mahkamah Konstitusi. Mahkamah Agung menguji peraturan di bawah UU terhadap UU.");
  add("TWK","NKRI","Wawasan Nusantara memandang wilayah Indonesia sebagai satu kesatuan. Implikasi pandangan ini bagi pelayanan publik adalah…",
    ["Setiap daerah membuat standar layanan sendiri-sendiri tanpa acuan nasional","Standar pelayanan berlaku merata dan warga di daerah mana pun berhak atas layanan yang setara","Daerah terluar diprioritaskan mengalahkan daerah lain","Pelayanan hanya terpusat di ibu kota","Daerah boleh menolak kebijakan nasional"],1,
    "Wawasan Nusantara = satu kesatuan politik, ekonomi, sosial budaya, pertahanan keamanan; layanan publik harus merata dan setara di seluruh wilayah.");
  add("TWK","Nasionalisme","Penggunaan produk dalam negeri oleh instansi pemerintah dalam pengadaan barang/jasa terutama bertujuan…",
    ["Menutup pasar dari semua produk impor","Menggerakkan industri nasional dan kemandirian ekonomi bangsa","Menghindari persaingan usaha","Menurunkan kualitas barang pemerintah","Menguntungkan pejabat pengadaan"],1,
    "Keberpihakan produk dalam negeri bertujuan memperkuat industri nasional dan kemandirian ekonomi, tetap dalam koridor aturan pengadaan.");
  add("TWK","Integritas","Atasan meminta Anda mengubah tanggal surat agar seolah-olah terbit sebelum tenggat. Sikap yang benar adalah…",
    ["Menuruti karena perintah atasan wajib dilaksanakan","Menolak dengan sopan dan menawarkan solusi sesuai prosedur, misalnya surat keterangan keterlambatan","Mengubah tanggal tetapi mencatatnya di buku pribadi","Meminta rekan lain yang mengubahnya","Mengubah tanggal sebagian saja"],1,
    "Perintah yang melanggar aturan tidak wajib ditaati. Tolak dengan sopan, jelaskan risikonya, dan tawarkan jalur resmi yang benar.");
  add("TWK","Bela Negara","Ancaman nonmiliter terhadap negara yang relevan dengan pekerjaan perkantoran digital adalah…",
    ["Invasi pasukan asing","Kebocoran data negara akibat kelalaian keamanan informasi","Gempa bumi","Kenaikan harga bahan pokok","Kemacetan lalu lintas"],1,
    "Ancaman nonmiliter mencakup ancaman siber dan kebocoran data. Keamanan informasi perkantoran adalah bagian bela negara modern.");
  add("TWK","Bahasa Indonesia","Penulisan singkatan yang benar dalam surat dinas adalah…",
    ["a.n. Kepala Kantor","an. Kepala Kantor","A/N Kepala Kantor","a.n Kepala Kantor","an Kepala Kantor"],0,
    "Singkatan 'atas nama' ditulis a.n. dengan titik pada tiap unsur singkatan, diikuti nama jabatan pejabat yang memberi mandat.");
  add("TWK","Pancasila","Keadilan sosial bagi seluruh rakyat Indonesia dalam pelayanan administrasi berarti…",
    ["Semua pemohon dilayani sama tanpa pungutan dan tanpa membedakan status","Pemohon yang dikenal didahulukan","Layanan cepat hanya bagi yang memberi imbalan","Pejabat mendapat antrean khusus di semua layanan","Biaya layanan ditentukan petugas"],0,
    "Sila kelima dalam layanan: perlakuan adil, setara, tanpa pungutan liar dan tanpa diskriminasi status.");
  add("TWK","UUD 1945","Hak asasi manusia dalam UUD NRI 1945 diatur secara khusus pada…",
    ["Pasal 27A","Pasal 28A sampai 28J","Pasal 29","Pasal 30","Pasal 34"],1,
    "Bab XA Pasal 28A–28J mengatur HAM hasil amendemen kedua. Pasal 29 tentang agama, Pasal 30 pertahanan keamanan.");
  add("TWK","NKRI","Semangat persatuan dalam keberagaman paling tepat diterapkan di lingkungan kerja dengan…",
    ["Membentuk kelompok berdasarkan daerah asal","Menggunakan Bahasa Indonesia dalam komunikasi resmi dan menghormati perbedaan","Menghindari rekan yang berbeda keyakinan","Hanya merayakan hari besar kelompok mayoritas","Menyeragamkan semua kebiasaan pribadi pegawai"],1,
    "Bahasa Indonesia sebagai bahasa persatuan dalam urusan resmi plus sikap hormat pada perbedaan adalah praktik persatuan di kantor.");
  add("TWK","Integritas","Konflik kepentingan dalam tugas ASN terjadi apabila…",
    ["Pegawai berbeda pendapat dengan atasan","Kepentingan pribadi pegawai dapat memengaruhi objektivitas pelaksanaan tugas","Pegawai bekerja lembur","Pegawai mengikuti pelatihan di luar kota","Dua unit berebut anggaran"],1,
    "Konflik kepentingan = situasi kepentingan pribadi berpotensi memengaruhi objektivitas dan profesionalitas tugas; wajib dihindari/dideklarasikan.");
  add("TWK","Bahasa Indonesia","Kata serapan yang penulisannya benar adalah…",
    ["Sistim","Analisa","Praktek","Risiko","Kwalitas"],3,
    "Bentuk baku: sistem, analisis, praktik, risiko, kualitas. Hanya 'risiko' yang benar.");
  add("TWK","Nasionalisme","Lagu kebangsaan Indonesia Raya diciptakan oleh…",
    ["Ismail Marzuki","W.R. Supratman","C. Simanjuntak","H. Mutahar","Ibu Sud"],1,
    "Indonesia Raya karya Wage Rudolf Supratman, pertama diperdengarkan pada Kongres Pemuda II 28 Oktober 1928.");
  add("TWK","Bhinneka Tunggal Ika","Toleransi antarumat beragama dalam kehidupan bermasyarakat yang sesuai Pancasila adalah…",
    ["Memaksakan keyakinan kepada orang lain","Menghormati ibadah pemeluk agama lain dan tidak mengganggu ketertiban","Melarang perayaan agama minoritas","Menganggap semua agama sama ajarannya","Menolak bertetangga dengan pemeluk agama lain"],1,
    "Toleransi = menghormati hak beribadah orang lain dan menjaga ketertiban bersama, tanpa memaksakan keyakinan.");
  add("TWK","UUD 1945","Badan Pemeriksa Keuangan bertugas memeriksa pengelolaan dan tanggung jawab keuangan negara. Hasil pemeriksaannya diserahkan kepada…",
    ["Presiden saja","DPR, DPD, dan DPRD sesuai kewenangannya","Mahkamah Agung","Kementerian Keuangan","Komisi Pemberantasan Korupsi"],1,
    "Pasal 23E UUD 1945: hasil pemeriksaan BPK diserahkan kepada DPR, DPD, dan DPRD sesuai kewenangannya.");

  /* ================= TIU verbal ================= */
  add("TIU","Silogisme","Semua pegawai yang lulus diklat mendapat sertifikat. Sebagian pegawai unit administrasi lulus diklat. Kesimpulan yang pasti benar adalah…",
    ["Semua pegawai unit administrasi mendapat sertifikat","Sebagian pegawai unit administrasi mendapat sertifikat","Tidak ada pegawai unit administrasi yang mendapat sertifikat","Semua yang mendapat sertifikat adalah pegawai unit administrasi","Sebagian pegawai unit administrasi tidak mendapat sertifikat"],1,
    "Sebagian pegawai administrasi termasuk kelompok lulus diklat, dan semua yang lulus mendapat sertifikat; jadi sebagian pegawai administrasi pasti mendapat sertifikat. 'Semua' dan 'sebagian tidak' tidak dapat dipastikan.");
  add("TIU","Silogisme","Jika berkas lengkap, maka permohonan diproses hari ini. Permohonan Rina tidak diproses hari ini. Kesimpulan yang sah adalah…",
    ["Berkas Rina lengkap","Berkas Rina tidak lengkap","Rina tidak mengajukan permohonan","Petugas sedang cuti","Permohonan Rina ditolak"],1,
    "Modus tollens: Jika P maka Q; tidak Q, maka tidak P. Tidak diproses hari ini berarti berkasnya tidak lengkap (berdasarkan premis).");
  add("TIU","Silogisme","Semua arsip vital disimpan di ruang khusus. Dokumen X disimpan di ruang khusus. Kesimpulan yang tepat adalah…",
    ["Dokumen X pasti arsip vital","Dokumen X mungkin arsip vital, tetapi tidak dapat dipastikan","Dokumen X pasti bukan arsip vital","Semua dokumen di ruang khusus adalah arsip vital","Dokumen X harus dimusnahkan"],1,
    "Ini jebakan silogisme klasik: semua A adalah B tidak berarti semua B adalah A. Ruang khusus bisa menyimpan dokumen lain.");
  add("TIU","Penalaran Induktif","Data: Senin 40 berkas selesai, Selasa 45, Rabu 50, Kamis 55. Pola yang paling masuk akal untuk Jumat bila tren berlanjut adalah…",
    ["50 berkas","55 berkas","60 berkas","65 berkas","40 berkas"],2,
    "Kenaikan tetap +5 berkas per hari, sehingga Jumat diperkirakan 60. Penalaran induktif menarik pola dari data berurutan.");
  add("TIU","Penalaran Induktif","Setiap kali antrean dibuka pukul 08.00 tepat, keluhan warga menurun. Hari ini antrean dibuka pukul 08.00 tepat. Dugaan yang paling wajar adalah…",
    ["Keluhan pasti hilang sama sekali","Keluhan warga kemungkinan menurun","Warga tidak akan datang","Petugas boleh datang terlambat","Antrean harus ditutup lebih awal"],1,
    "Induksi menghasilkan dugaan probabilistik, bukan kepastian mutlak. Kata 'kemungkinan' membuatnya paling tepat.");
  add("TIU","Analitis","Lima pegawai A, B, C, D, E duduk berurutan. A di paling kiri. C tepat di sebelah kanan B. E di paling kanan. D tidak bersebelahan dengan A. Urutan yang mungkin adalah…",
    ["A-B-C-D-E","A-D-B-C-E","A-B-D-C-E","A-C-B-D-E","A-D-C-B-E"],0,
    "A paling kiri dan E paling kanan. C tepat di kanan B berarti pasangan B-C berurutan, dan D tidak bersebelahan A. Hanya A-B-C-D-E yang memenuhi semua syarat.");
  add("TIU","Analitis","Rapat dijadwalkan setelah apel, sebelum makan siang, dan sesudah pengecekan berkas. Apel pukul 07.30, makan siang pukul 12.00. Urutan kegiatan yang benar adalah…",
    ["Rapat, apel, pengecekan berkas, makan siang","Apel, pengecekan berkas, rapat, makan siang","Pengecekan berkas, makan siang, apel, rapat","Apel, rapat, makan siang, pengecekan berkas","Makan siang, apel, rapat, pengecekan berkas"],1,
    "Susun batasnya: apel paling awal, rapat di antara pengecekan berkas dan makan siang, sehingga apel–pengecekan–rapat–makan siang.");
  add("TIU","Analitis","Dalam antrean, Sari di depan Budi, Budi di depan Tono, dan Rina di belakang Tono. Yang berada paling belakang adalah…",
    ["Sari","Budi","Tono","Rina","Tidak dapat ditentukan"],3,
    "Urutannya Sari–Budi–Tono–Rina, jadi Rina paling belakang.");
  add("TIU","Silogisme","Tidak ada surat rahasia yang boleh difotokopi tanpa izin. Dokumen ini surat rahasia. Kesimpulan yang benar adalah…",
    ["Dokumen ini boleh difotokopi bebas","Dokumen ini tidak boleh difotokopi tanpa izin","Dokumen ini harus dimusnahkan","Semua dokumen tidak boleh difotokopi","Dokumen ini bukan surat"],1,
    "Premis umum berlaku untuk semua surat rahasia, termasuk dokumen ini.");
  add("TIU","Penalaran Induktif","Tiga bulan berturut-turut, unit yang memakai daftar cek (checklist) mengalami lebih sedikit kesalahan input. Kesimpulan induktif yang paling hati-hati adalah…",
    ["Checklist pasti menghilangkan semua kesalahan","Checklist cenderung membantu mengurangi kesalahan input","Kesalahan input tidak penting","Semua unit wajib memakai checklist yang sama persis","Petugas tidak perlu lagi memeriksa hasil input"],1,
    "Data berulang mendukung kecenderungan, bukan jaminan mutlak. Kesimpulan hati-hati memakai kata 'cenderung'.");
  add("TIU","Analitis","Jika hari ini Rabu, maka 45 hari lagi adalah hari…",
    ["Senin","Selasa","Rabu","Kamis","Sabtu"],4,
    "45 hari = 6 minggu + 3 hari. Enam minggu lagi tetap Rabu, tambah 3 hari menjadi Sabtu. Triknya: bagi selisih hari dengan 7, pakai sisanya.");
  add("TIU","Silogisme","Semua peserta yang hadir tepat waktu mendapat nomor antrean awal. Dedi tidak mendapat nomor antrean awal. Kesimpulan yang sah adalah…",
    ["Dedi tidak hadir","Dedi tidak hadir tepat waktu","Dedi hadir tepat waktu","Dedi bukan peserta","Nomor antrean habis"],1,
    "Kontraposisi: tidak mendapat nomor awal berarti tidak termasuk yang hadir tepat waktu, menurut premis.");

  /* ================= TIU figural (teks bentuk) ================= */
  add("TIU","Figural Serial","Perhatikan pola: ●○, ●○○, ●○○○, … Pola berikutnya yang paling tepat adalah…",
    ["●○○○○","○○○○●","●●○○○","●○○","○●○○○"],0,
    "Satu lingkaran hitam tetap di depan, lingkaran putih bertambah satu tiap langkah: 1, 2, 3, maka berikutnya 4 lingkaran putih setelah satu hitam.");
  add("TIU","Figural Serial","Pola: ▲ ▲▲ ▲▲▲ ▲▲▲▲ … Berikutnya adalah…",
    ["▲▲▲","▲▲▲▲▲","▲▲","▲▲▲▲▲▲","▲"],1,
    "Jumlah segitiga bertambah satu tiap langkah: 1, 2, 3, 4, maka berikutnya 5 segitiga.");
  add("TIU","Figural Analogi","■ : □ = ● : …",
    ["▲","○","■","◆","△"],1,
    "Hubungannya: bentuk terisi menjadi bentuk kosong (outline) yang sama. Persegi terisi menjadi persegi kosong, maka lingkaran terisi menjadi lingkaran kosong.");
  add("TIU","Figural Analogi","△ : ▲ = ☆ : …",
    ["☆","★","○","□","◆"],1,
    "Hubungannya terbalik dari biasanya: bentuk kosong menjadi terisi. Segitiga kosong menjadi terisi, maka bintang kosong menjadi bintang terisi.");
  add("TIU","Penalaran Matriks","Matriks 3×3: baris pertama ● ○ ▲, baris kedua ○ ▲ ●, baris ketiga ▲ ● … Isi sel terakhir adalah…",
    ["●","○","▲","■","◆"],1,
    "Tiap baris dan kolom memuat ketiga bentuk tepat sekali (Latin square). Baris ketiga sudah punya ▲ dan ●, jadi sisanya ○.");
  add("TIU","Penalaran Matriks","Matriks jumlah titik: baris pertama 1, 2, 3; baris kedua 2, 3, 4; baris ketiga 3, 4, … Nilai sel terakhir adalah…",
    ["4","5","6","7","3"],1,
    "Nilai bertambah 1 ke kanan dan ke bawah. Baris ketiga: 3, 4, 5.");
  add("TIU","Figural Serial","Pola arah panah: ↑ → ↓ ← ↑ → … Berikutnya adalah…",
    ["↑","→","↓","←","↗"],2,
    "Panah berputar 90 derajat searah jarum jam tiap langkah: atas, kanan, bawah, kiri, lalu berulang. Setelah → adalah ↓.");
  add("TIU","Figural Serial","Pola: A1 B2 C3 D4 … Berikutnya adalah…",
    ["E5","D5","E4","F5","E6"],0,
    "Huruf maju satu (A-B-C-D-E) dan angka naik satu (1-2-3-4-5), jadi E5.");

  /* ================= TIU numerik: varian terhitung =================
     Setiap varian dihitung program agar kunci dan pembahasan selalu cocok. */
  const fmt = x => Number.isInteger(x) ? String(x) : String(Math.round(x * 100) / 100).replace(".", ",");
  const opts5 = (correct, distractors) => {
    const set = [correct];
    for (const d of distractors) { if (!set.includes(d) && set.length < 5) set.push(d); }
    let k = 2;
    while (set.length < 5) { const d = correct + k; if (!set.includes(d)) set.push(d); k++; }
    return { opts: set.map(fmt), ans: 0 };
  };
  // Deret aritmetika
  [[3,4],[5,3],[7,6],[2,9],[11,5],[4,7]].forEach(([a,d],i)=>{
    const seq=[0,1,2,3,4].map(k=>a+k*d), next=a+5*d, o=opts5(next,[next+d,next-d,next+2*d,a+4*d]);
    add("TIU","Deret Angka",`Deret: ${seq.join(", ")}, … Bilangan berikutnya adalah…`,o.opts,o.ans,
      `Selisih tetap +${d} tiap langkah (${seq[0]} ke ${seq[1]}, dan seterusnya). Berikutnya ${seq[4]} + ${d} = ${next}.`);
  });
  // Deret geometri
  [[2,3],[3,2],[5,2],[1,4]].forEach(([a,r])=>{
    const seq=[0,1,2,3].map(k=>a*Math.pow(r,k)), next=a*Math.pow(r,4), o=opts5(next,[next*r,next/r,next+a,seq[3]+r]);
    add("TIU","Deret Angka",`Deret: ${seq.join(", ")}, … Bilangan berikutnya adalah…`,o.opts,o.ans,
      `Tiap suku dikali ${r}. Berikutnya ${seq[3]} × ${r} = ${next}. Bedakan deret kali (geometri) dari deret tambah (aritmetika).`);
  });
  // Deret kuadrat / selisih bertambah
  [[1,3],[2,5],[0,4]].forEach(([a,d0])=>{
    const seq=[a]; let d=d0; for(let k=0;k<4;k++){seq.push(seq[k]+d); d+=2;}
    const next=seq[4]+d, o=opts5(next,[next+2,next-2,seq[4]+d0,next+4]);
    add("TIU","Deret Angka",`Deret: ${seq.join(", ")}, … Bilangan berikutnya adalah…`,o.opts,o.ans,
      `Selisihnya bertambah 2 tiap langkah: ${d0}, ${d0+2}, ${d0+4}, ${d0+6}, lalu ${d}. Jadi berikutnya ${seq[4]} + ${d} = ${next}.`);
  });
  // Persentase
  [[200,15],[400,25],[150,20],[800,12.5],[60,30],[250,8]].forEach(([base,p])=>{
    const val=base*p/100, o=opts5(val,[val*2,base-val,val+10,base*p/10]);
    add("TIU","Berhitung",`${fmt(p)}% dari ${base} adalah…`,o.opts,o.ans,
      `${fmt(p)}% = ${fmt(p)}/100. ${base} × ${fmt(p)}/100 = ${fmt(val)}. Trik cepat: 10% dari ${base} = ${fmt(base/10)}, lalu sesuaikan.`);
  });
  // Perbandingan / rasio
  [[3,5,40],[2,7,45],[4,5,72],[5,3,64]].forEach(([a,b,total])=>{
    const part=total*a/(a+b), o=opts5(part,[total*b/(a+b),total/2,part+a,total-a]);
    add("TIU","Perbandingan Kuantitatif",`Perbandingan berkas A : B = ${a} : ${b}. Jumlah seluruhnya ${total} berkas. Banyak berkas A adalah…`,o.opts,o.ans,
      `Total bagian = ${a}+${b} = ${a+b}. Nilai satu bagian = ${total}/${a+b} = ${fmt(total/(a+b))}. Berkas A = ${a} × ${fmt(total/(a+b))} = ${fmt(part)}.`);
  });
  // Kecepatan-jarak-waktu
  [[60,2.5],[80,1.5],[45,2],[90,3]].forEach(([v,t])=>{
    const s=v*t, o=opts5(s,[v+t,v/t,s+v,s/2]);
    add("TIU","Soal Cerita",`Kendaraan dinas melaju rata-rata ${v} km/jam selama ${fmt(t)} jam. Jarak yang ditempuh adalah… km`,o.opts,o.ans,
      `Jarak = kecepatan × waktu = ${v} × ${fmt(t)} = ${fmt(s)} km.`);
  });
  // Kerja bersama
  [[6,3],[4,12],[10,15]].forEach(([a,b])=>{
    const t=1/(1/a+1/b), o=opts5(t,[a+b,(a+b)/2,Math.abs(a-b),t+1]);
    add("TIU","Soal Cerita",`Petugas A menyelesaikan input data dalam ${a} jam, petugas B dalam ${b} jam. Jika bekerja bersama, waktu yang dibutuhkan adalah… jam`,o.opts,o.ans,
      `Kecepatan gabungan = 1/${a} + 1/${b} pekerjaan per jam. Waktu = 1 ÷ (1/${a} + 1/${b}) = ${fmt(t)} jam. Jangan menjumlahkan waktunya.`);
  });
  // Untung-rugi
  [[50000,20],[80000,25],[120000,10]].forEach(([modal,p])=>{
    const jual=modal*(1+p/100), o=opts5(jual,[modal*(1-p/100),modal+p*1000,modal*2,jual+modal/10]);
    add("TIU","Soal Cerita",`Harga beli alat tulis Rp${modal.toLocaleString("id-ID")}. Dijual dengan untung ${p}%. Harga jualnya adalah… rupiah`,o.opts.map(x=>Number(x.replace(",",".")).toLocaleString("id-ID")),o.ans,
      `Untung = ${p}% × Rp${modal.toLocaleString("id-ID")} = Rp${(modal*p/100).toLocaleString("id-ID")}. Harga jual = modal + untung = Rp${jual.toLocaleString("id-ID")}.`);
  });
  // Rata-rata
  [[[70,80,90]],[[60,75,85,80]],[[88,92,84]]].forEach(([arr])=>{
    const avg=arr.reduce((s,x)=>s+x,0)/arr.length, o=opts5(avg,[avg+5,avg-5,arr[0],avg+10]);
    add("TIU","Berhitung",`Nilai latihan: ${arr.join(", ")}. Rata-ratanya adalah…`,o.opts,o.ans,
      `Jumlah = ${arr.reduce((s,x)=>s+x,0)}, dibagi ${arr.length} data = ${fmt(avg)}.`);
  });
  // Pecahan
  [[3,4,8],[2,5,15],[5,6,12]].forEach(([a,b,c])=>{
    const val=a/b*c, o=opts5(val,[val+1,a+b+c,c-a,val*2]);
    add("TIU","Berhitung",`${a}/${b} dari ${c} adalah…`,o.opts,o.ans,
      `${c} ÷ ${b} = ${fmt(c/b)}, lalu × ${a} = ${fmt(val)}.`);
  });

  /* ================= TKP =================
     Skor 5 = paling sesuai nilai ASN; aplikasi mengacak urutan pilihan. */
  const T = (topic,q,best,good,mid,weak,worst,exp)=>tkp(topic,q,[[best,5],[good,4],[mid,3],[weak,2],[worst,1]],exp);
  // Pelayanan publik
  T("Pelayanan Publik","Warga datang menjelang jam tutup dengan berkas belum lengkap dan tampak kebingungan. Sikap Anda…",
    "Menyambut ramah, memeriksa berkas, menjelaskan kekurangan dengan jelas dan memberi daftar tertulis agar ia bisa melengkapi",
    "Memeriksa berkas dan memberitahu kekurangannya secara lisan",
    "Memintanya kembali besok karena jam layanan hampir tutup",
    "Menyuruhnya membaca papan pengumuman sendiri",
    "Menolak melayani karena sudah mau tutup",
    "Pelayanan prima: tetap melayani, beri kejelasan dan kepastian langkah berikutnya, bukan sekadar menolak.");
  T("Pelayanan Publik","Antrean panjang dan seorang warga mulai marah karena merasa dilewati. Anda…",
    "Mendengarkan keluhannya, memeriksa nomor antrean secara transparan, dan menjelaskan urutan layanan dengan tenang",
    "Meminta maaf dan memanggil nomor berikutnya lebih cepat",
    "Memintanya menunggu tanpa penjelasan",
    "Menyuruhnya tenang karena semua juga menunggu",
    "Membiarkannya karena bukan bagian tugas Anda",
    "Tangani emosi dengan empati + transparansi data antrean. Jangan membalas emosi atau mengabaikan.");
  T("Pelayanan Publik","Warga lanjut usia kesulitan mengisi formulir daring. Anda…",
    "Mendampingi mengisi langkah demi langkah sambil menjelaskan, tanpa meminta imbalan apa pun",
    "Memberi contoh formulir yang sudah terisi untuk ditiru",
    "Memintanya meminta bantuan keluarga di rumah",
    "Mengisikan seluruhnya tanpa menjelaskan isinya",
    "Menyuruhnya memakai jasa calo di luar kantor",
    "Pendampingan yang memberdayakan dan tanpa pungutan adalah inti pelayanan publik yang inklusif.");
  T("Pelayanan Publik","Sistem layanan daring error saat warga menunggu. Anda…",
    "Menginformasikan gangguan secara terbuka, memberi estimasi dan alternatif layanan manual sesuai prosedur",
    "Meminta warga menunggu sambil Anda mencoba lagi",
    "Diam saja berharap sistem segera normal",
    "Menyalahkan bagian IT di depan warga",
    "Menutup loket tanpa pengumuman",
    "Keterbukaan informasi + solusi alternatif menjaga kepercayaan publik saat gangguan terjadi.");
  T("Pelayanan Publik","Seorang pemohon menawarkan uang agar berkasnya dipercepat. Anda…",
    "Menolak dengan sopan, menjelaskan layanan gratis dan semua diproses sesuai urutan serta standar waktu",
    "Menolak tetapi tidak menjelaskan alasannya",
    "Menerima untuk disumbangkan ke kas sosial kantor",
    "Menerima karena ia memaksa dan tidak ada yang tahu",
    "Meminta jumlah yang lebih besar agar sepadan risiko",
    "Menolak gratifikasi/pungli dan menjelaskan standar layanan adalah jawaban bernilai tertinggi TKP.");
  T("Pelayanan Publik","Warga mengeluh lewat media sosial tentang layanan unit Anda. Anda…",
    "Merespons sopan, meminta maaf atas ketidaknyamanan, dan mengarahkan ke kanal pengaduan resmi untuk ditindaklanjuti",
    "Menjawab singkat bahwa keluhan akan diteruskan",
    "Mengabaikan karena bukan kanal resmi",
    "Membalas dengan nada defensif membela kantor",
    "Meminta admin menghapus unggahan tersebut",
    "Pengaduan di kanal mana pun ditanggapi sopan dan diarahkan ke mekanisme resmi, bukan diabaikan/dibungkam.");
  T("Pelayanan Publik","Standar waktu layanan 3 hari, tetapi berkas warga bisa selesai hari ini. Anda…",
    "Menyelesaikannya hari ini dan memberitahu warga, selama tidak melanggar urutan dan prosedur",
    "Menyelesaikan hari ini tanpa memberitahu siapa pun",
    "Menahan sampai hari ketiga sesuai standar",
    "Meminta imbalan karena selesai lebih cepat",
    "Mendahulukan berkas kenalan Anda saja",
    "Melebihi standar untuk semua secara adil itu baik; menahan atau meminta imbalan itu buruk.");
  T("Pelayanan Publik","Warga difabel netra datang mengurus layanan. Anda…",
    "Menyapa, menawarkan pendampingan, membacakan informasi penting, dan memastikan ia memahami tiap tahap",
    "Memanggil petugas lain yang lebih berpengalaman",
    "Memberinya formulir braille bila tersedia lalu membiarkannya",
    "Memintanya datang lagi bersama pendamping",
    "Melayaninya paling akhir agar tidak mengganggu antrean",
    "Layanan inklusif: akses setara dengan pendampingan aktif, bukan penundaan atau pengecualian.");
  // Jejaring kerja
  T("Jejaring Kerja","Unit lain meminta data yang Anda kelola untuk laporan bersama, tenggatnya besok. Anda…",
    "Mengirim data yang diminta setelah memastikan kewenangan dan kerahasiaannya, serta mengonfirmasi penerimaannya",
    "Mengirim data langsung tanpa pemeriksaan",
    "Meminta surat resmi dulu baru memproses",
    "Menunda sampai pekerjaan Anda benar-benar kosong",
    "Menolak karena itu bukan tugas unit Anda",
    "Kolaborasi antarunit dengan tetap menjaga kewenangan/kerahasiaan data adalah jejaring kerja yang sehat.");
  T("Jejaring Kerja","Rekan satu tim sering terlambat menyerahkan bahan sehingga laporan bersama tertunda. Anda…",
    "Mengajaknya bicara baik-baik, mencari kendalanya, dan menyepakati tenggat internal yang realistis",
    "Mengingatkan lewat pesan grup setiap hari",
    "Mengerjakan bagiannya sendiri tanpa bicara",
    "Melaporkannya ke atasan tanpa pernah menegur langsung",
    "Membiarkan karena bukan urusan Anda",
    "Komunikasi langsung yang solutif lebih bernilai daripada diam, mengambil alih, atau langsung melapor.");
  T("Jejaring Kerja","Anda ditugaskan dalam tim lintas unit dengan anggota yang belum dikenal. Langkah awal terbaik…",
    "Memperkenalkan diri, memahami peran masing-masing, dan menyepakati cara komunikasi serta pembagian tugas",
    "Menunggu ketua tim memberi instruksi rinci",
    "Fokus pada bagian Anda saja tanpa peduli bagian lain",
    "Mengusulkan Anda menjadi ketua agar cepat",
    "Meminta dipindah ke tim yang sudah dikenal",
    "Membangun jejaring dimulai dari kejelasan peran dan komunikasi sejak awal.");
  T("Jejaring Kerja","Atasan dua unit memberi instruksi yang bertentangan untuk pekerjaan bersama. Anda…",
    "Mengonfirmasi kepada kedua atasan secara sopan untuk menyelaraskan prioritas sebelum melaksanakan",
    "Mengikuti atasan unit Anda saja",
    "Melaksanakan keduanya sebisa mungkin tanpa konfirmasi",
    "Menunda semua pekerjaan sampai ada yang menegur",
    "Memilih instruksi yang paling ringan",
    "Koordinasi untuk menyelaraskan instruksi mencegah kesalahan dan konflik antarunit.");
  T("Jejaring Kerja","Rekan kerja mendapat penghargaan atas proyek yang juga Anda bantu. Sikap Anda…",
    "Mengucapkan selamat dengan tulus dan menjadikannya motivasi meningkatkan kontribusi",
    "Mengucapkan selamat meski merasa kurang dihargai",
    "Diam saja karena bukan Anda yang menang",
    "Menyindir bahwa hasil itu kerja tim",
    "Mengeluh ke rekan lain bahwa penghargaan tidak adil",
    "Mengakui keberhasilan rekan dengan tulus menunjukkan kedewasaan jejaring kerja.");
  T("Jejaring Kerja","Instansi mitra mengundang rapat koordinasi di luar jam kerja karena mendesak. Anda…",
    "Hadir atau memastikan ada perwakilan unit yang kompeten, lalu melaporkan hasilnya ke atasan",
    "Hadir tetapi tidak melaporkan hasilnya",
    "Meminta rapat digeser ke jam kerja minggu depan",
    "Tidak hadir tanpa kabar",
    "Hadir hanya jika ada uang lembur",
    "Responsif terhadap kebutuhan koordinasi dan tetap akuntabel lewat laporan.");
  T("Jejaring Kerja","Anda menemukan cara kerja yang lebih efisien dan rekan lain belum tahu. Anda…",
    "Membagikan cara tersebut dan membantu rekan yang ingin mempelajarinya",
    "Membagikannya bila ada yang bertanya",
    "Menyimpannya sebagai keunggulan pribadi",
    "Membagikannya hanya ke rekan dekat",
    "Menggunakannya untuk terlihat lebih unggul dari rekan",
    "Berbagi pengetahuan memperkuat tim; menahan ilmu demi keunggulan pribadi bernilai rendah.");
  T("Jejaring Kerja","Terjadi salah paham dengan rekan unit lain lewat pesan teks. Anda…",
    "Mengajak bertemu atau menelepon untuk meluruskan maksud dengan kepala dingin",
    "Mengirim pesan penjelasan yang lebih panjang",
    "Diam dan berharap salah paham hilang sendiri",
    "Membalas dengan nada yang sama kerasnya",
    "Menyebarkan tangkapan layar ke rekan lain",
    "Komunikasi langsung meredakan salah paham teks yang rawan tafsir.");
  // Sosial budaya
  T("Sosial Budaya","Rekan baru berasal dari daerah dan budaya berbeda, logatnya terdengar asing bagi tim. Anda…",
    "Menyambutnya, mengajaknya makan bersama, dan menghormati kebiasaannya selama tidak melanggar aturan",
    "Bersikap biasa saja tanpa perlakuan khusus",
    "Menjaga jarak sampai mengenalnya lebih jauh",
    "Menjadikan logatnya bahan candaan tim",
    "Memintanya menyesuaikan diri sepenuhnya dengan budaya mayoritas",
    "Menghargai keberagaman secara aktif adalah nilai sosial budaya tertinggi.");
  T("Sosial Budaya","Di lingkungan kerja ada perayaan hari besar agama yang bukan agama Anda. Sikap Anda…",
    "Mengucapkan selamat dan menghormati rekan yang merayakan, ikut menjaga ketertiban acara",
    "Mengucapkan selamat sekadarnya",
    "Tidak peduli karena bukan hari besar Anda",
    "Menghindari rekan yang merayakan",
    "Mengeluh karena acara mengganggu pekerjaan",
    "Toleransi aktif: menghormati dan ikut menjaga suasana, bukan sekadar abai.");
  T("Sosial Budaya","Warga yang Anda layani memiliki adat yang mengharuskan didampingi keluarga saat urusan resmi. Anda…",
    "Menghormati adat tersebut sambil memastikan prosedur layanan tetap terpenuhi",
    "Mengizinkan pendamping masuk tanpa bicara",
    "Meminta pendamping menunggu di luar tanpa penjelasan",
    "Menolak melayani karena tidak sesuai kebiasaan kantor",
    "Menyindir adat tersebut di depan warga lain",
    "Peka budaya: hormati adat warga, prosedur tetap jalan.");
  T("Sosial Budaya","Beredar kabar tidak jelas tentang kelompok masyarakat tertentu di grup kantor. Anda…",
    "Tidak meneruskan kabar, memeriksa kebenarannya dari sumber resmi, dan mengingatkan grup agar tidak menyebar hoaks",
    "Membacanya saja tanpa meneruskan",
    "Meneruskan ke grup lain agar waspada",
    "Ikut berkomentar menyudutkan kelompok tersebut",
    "Menjadikannya bahan candaan",
    "Menahan hoaks dan memverifikasi adalah tanggung jawab sosial ASN.");
  T("Sosial Budaya","Kegiatan bakti sosial kantor diadakan di kampung dengan budaya yang berbeda dari Anda. Anda…",
    "Ikut serta, berbaur, dan menghormati tata cara setempat selama kegiatan",
    "Ikut serta tetapi hanya berkumpul dengan rekan kantor",
    "Datang hanya untuk absensi",
    "Menolak ikut karena tidak terbiasa",
    "Mengkritik kebiasaan warga setempat",
    "Partisipasi dan penghormatan pada budaya setempat menunjukkan kepekaan sosial budaya.");
  T("Sosial Budaya","Rekan kerja perempuan mendapat komentar merendahkan dari warga saat melayani. Anda…",
    "Membela rekan secara sopan, mengalihkan pembicaraan ke urusan layanan, dan melaporkan bila berlanjut",
    "Mengalihkan topik tanpa membela",
    "Diam karena bukan urusan Anda",
    "Ikut tertawa agar suasana cair",
    "Menyalahkan rekan karena terlalu sensitif",
    "Melindungi martabat rekan dan menjaga profesionalitas layanan.");
  T("Sosial Budaya","Bahasa daerah Anda berbeda dengan mayoritas warga yang dilayani. Anda…",
    "Menggunakan Bahasa Indonesia yang jelas dan mempelajari sapaan dasar bahasa setempat",
    "Menggunakan Bahasa Indonesia saja",
    "Meminta warga menyesuaikan bahasa Anda",
    "Menghindari melayani warga tersebut",
    "Menertawakan bahasa warga yang tidak Anda pahami",
    "Bahasa persatuan plus usaha memahami budaya lokal memperkuat layanan.");
  T("Sosial Budaya","Tradisi kantor mengadakan iuran sukarela untuk rekan yang berduka. Anda…",
    "Ikut berkontribusi sesuai kemampuan dan menyampaikan belasungkawa",
    "Ikut berkontribusi tanpa menyampaikan apa pun",
    "Menunggu diminta secara pribadi",
    "Menolak karena tidak dekat dengan rekan tersebut",
    "Mengeluhkan tradisi tersebut sebagai beban",
    "Empati dan solidaritas sosial di lingkungan kerja bernilai tinggi.");
  // Adaptasi TIK
  T("Adaptasi TIK","Kantor beralih ke aplikasi persuratan elektronik yang baru. Anda…",
    "Mempelajari panduan, berlatih, dan membantu rekan yang kesulitan selama masa transisi",
    "Mempelajari sendiri sampai bisa",
    "Menunggu pelatihan resmi sebelum mencoba",
    "Tetap memakai cara manual selama bisa",
    "Menolak karena cara lama lebih nyaman",
    "Adaptif terhadap teknologi dan membantu transisi tim adalah nilai tertinggi.");
  T("Adaptasi TIK","Anda menerima email mencurigakan meminta kata sandi akun kantor. Anda…",
    "Tidak mengklik tautan, melaporkan ke pengelola TI, dan mengingatkan rekan agar waspada",
    "Menghapus email tersebut",
    "Membalas menanyakan maksud pengirim",
    "Mengklik tautan untuk memeriksa isinya",
    "Memberikan kata sandi karena terlihat resmi",
    "Keamanan informasi: jangan klik, laporkan phishing, ingatkan tim.");
  T("Adaptasi TIK","Pekerjaan input data berulang memakan waktu lama. Anda…",
    "Mencari fitur/fungsi aplikasi yang dapat mengotomatiskan, mengujinya, dan mengusulkannya ke atasan",
    "Mempelajari pintasan keyboard untuk mempercepat",
    "Tetap mengerjakan manual seperti biasa",
    "Meminta tambahan pegawai untuk membantu",
    "Mengurangi ketelitian agar lebih cepat",
    "Pemanfaatan teknologi untuk efisiensi, dengan tetap menjaga ketelitian.");
  T("Adaptasi TIK","Rapat daring dengan instansi lain, koneksi Anda tidak stabil. Anda…",
    "Menyiapkan alternatif sejak awal: bahan dibagikan sebelumnya, siap bergabung lewat telepon, dan mencatat hasil rapat",
    "Bergabung sebisa mungkin dan meminta notulen",
    "Tidak ikut dan menunggu hasil",
    "Menyalahkan penyedia internet di forum rapat",
    "Meminta rapat dibatalkan",
    "Antisipasi kendala teknologi dengan rencana cadangan menunjukkan adaptasi TIK yang matang.");
  T("Adaptasi TIK","Data kantor perlu dibagikan ke tim. Cara paling aman dan tepat adalah…",
    "Menggunakan penyimpanan resmi instansi dengan hak akses terbatas sesuai kebutuhan",
    "Mengirim lewat email pribadi masing-masing",
    "Mengunggah ke penyimpanan publik agar mudah diakses",
    "Mengirim lewat grup pesan pribadi",
    "Menyimpan di flashdisk dan bergantian memakai",
    "Gunakan kanal resmi dengan kontrol akses; kanal pribadi/publik berisiko bocor.");
  T("Adaptasi TIK","Aplikasi perkantoran diperbarui dan tampilannya berubah total. Anda…",
    "Menjelajahi menu baru, membaca catatan pembaruan, dan menyesuaikan alur kerja",
    "Beradaptasi perlahan sambil bekerja",
    "Meminta versi lama dipasang kembali",
    "Menghindari tugas yang memakai aplikasi itu",
    "Mengeluh di grup kantor setiap hari",
    "Kemauan belajar ulang saat teknologi berubah adalah inti adaptasi TIK.");
  T("Adaptasi TIK","Anda diminta membuat laporan dengan grafik dari data spreadsheet. Anda belum pernah melakukannya. Anda…",
    "Mempelajari tutorial resmi, mencoba dengan data contoh, lalu membuat laporan dan memeriksanya",
    "Mencoba sendiri sebisanya",
    "Meminta rekan membuatkan seluruhnya",
    "Membuat laporan tanpa grafik",
    "Menunda sampai ada pelatihan",
    "Belajar mandiri memanfaatkan sumber digital untuk menyelesaikan tugas.");
  T("Adaptasi TIK","Kata sandi akun kerja Anda diduga diketahui orang lain. Anda…",
    "Segera mengganti kata sandi, mengaktifkan verifikasi dua langkah, dan melapor ke pengelola TI",
    "Mengganti kata sandi saja",
    "Menunggu sampai ada aktivitas mencurigakan",
    "Membagikan kata sandi baru ke rekan satu tim",
    "Membiarkan karena akun jarang dipakai",
    "Respons cepat keamanan akun: ganti sandi, MFA, dan lapor.");
  // Profesionalisme
  T("Profesionalisme","Tenggat laporan besok pagi, tetapi data dari unit lain belum masuk. Anda…",
    "Menghubungi unit terkait, menyiapkan bagian yang bisa dikerjakan, dan menginformasikan kondisi ke atasan sejak awal",
    "Menyiapkan kerangka laporan sambil menunggu",
    "Menunggu data masuk tanpa kabar",
    "Mengisi data perkiraan agar laporan selesai",
    "Menyalahkan unit lain saat tenggat terlewat",
    "Profesional: antisipasi, komunikasi dini, dan tidak mengarang data.");
  T("Profesionalisme","Anda melakukan kesalahan input yang memengaruhi laporan tim. Anda…",
    "Mengakui kesalahan, segera memperbaikinya, dan menyampaikan dampak serta langkah pencegahannya",
    "Memperbaikinya diam-diam sebelum ketahuan",
    "Menunggu ada yang menemukan kesalahan itu",
    "Menyalahkan aplikasi yang dipakai",
    "Membiarkan karena dampaknya kecil",
    "Mengakui dan memperbaiki kesalahan adalah profesionalisme dan integritas.");
  T("Profesionalisme","Beban kerja Anda sedang tinggi, lalu atasan memberi tugas tambahan mendesak. Anda…",
    "Menyampaikan kondisi beban kerja dan meminta arahan prioritas, lalu mengerjakan sesuai prioritas yang disepakati",
    "Menerima dan mengerjakan semuanya lembur",
    "Menolak tugas tambahan secara langsung",
    "Mengerjakan tugas tambahan dan mengabaikan tugas lama tanpa kabar",
    "Menerima tetapi mengerjakannya asal-asalan",
    "Komunikasi prioritas yang jujur lebih profesional daripada menolak mentah atau asal terima.");
  T("Profesionalisme","Jam kerja dimulai pukul 07.30, Anda sering tiba 07.45 karena macet. Langkah profesional adalah…",
    "Berangkat lebih awal atau mengubah rute agar tiba tepat waktu secara konsisten",
    "Meminta dispensasi keterlambatan tetap",
    "Tetap berangkat jam yang sama karena macet di luar kendali",
    "Meminta rekan mengabsenkan",
    "Datang lebih siang sekalian agar tidak tanggung",
    "Disiplin waktu adalah tanggung jawab pribadi; sesuaikan keberangkatan, jangan titip absen.");
  T("Profesionalisme","Anda menemukan dokumen rahasia tertinggal di mesin fotokopi. Anda…",
    "Mengamankan dokumen dan menyerahkannya ke pemilik/pejabat berwenang tanpa membacanya",
    "Menyimpannya di laci Anda sampai pemilik mencari",
    "Membacanya sebentar untuk tahu pemiliknya",
    "Membiarkannya karena bukan dokumen Anda",
    "Memfotonya untuk dibagikan ke grup",
    "Jaga kerahasiaan: amankan dan serahkan ke pihak berwenang tanpa mengintip isi.");
  T("Profesionalisme","Hasil kerja Anda dikritik atasan di depan tim. Sikap Anda…",
    "Mendengarkan, mencatat masukan, dan memperbaiki hasil kerja tanpa membela diri berlebihan",
    "Mendengarkan dan memperbaiki diam-diam",
    "Membela diri dengan menyalahkan keadaan",
    "Menunjukkan kesalahan rekan lain sebagai pembanding",
    "Mengabaikan kritik karena disampaikan di depan umum",
    "Menerima kritik secara terbuka dan memperbaiki adalah profesionalisme.");
  T("Profesionalisme","Tugas Anda selesai lebih awal, sementara rekan masih kewalahan. Anda…",
    "Menawarkan bantuan dan membantu bagian yang bisa Anda kerjakan sesuai kewenangan",
    "Menunggu instruksi atasan untuk membantu",
    "Pulang lebih awal tanpa izin",
    "Bersantai karena tugas sendiri sudah selesai",
    "Membantu hanya bila ada imbalan",
    "Inisiatif membantu tim setelah tugas sendiri tuntas menunjukkan profesionalisme kolaboratif.");
  T("Profesionalisme","Anda diminta menandatangani berita acara yang isinya tidak sesuai kejadian sebenarnya. Anda…",
    "Menolak menandatangani dan meminta isi diperbaiki sesuai fakta sebelum ditandatangani",
    "Meminta waktu membaca ulang sebelum memutuskan",
    "Menandatangani karena semua sudah menandatangani",
    "Menandatangani dengan catatan kecil di belakang",
    "Meminta rekan menggantikan tanda tangan Anda",
    "Dokumen resmi harus sesuai fakta; jangan tanda tangani yang tidak benar.");
  // Anti radikalisme
  T("Anti Radikalisme","Rekan kerja menyebarkan paham yang menolak Pancasila dan mengajak pegawai lain bergabung. Anda…",
    "Tidak ikut, mengingatkan dengan cara baik, dan melaporkan melalui jalur resmi bila ajakan berlanjut",
    "Tidak ikut dan menjauh",
    "Diam saja agar tidak bermasalah",
    "Ikut mendengarkan karena penasaran",
    "Membantu menyebarkan agar dianggap loyal kawan",
    "ASN wajib setia Pancasila dan NKRI; tolak paham radikal dan laporkan lewat jalur resmi.");
  T("Anti Radikalisme","Di media sosial beredar ajakan membenci kelompok agama tertentu. Sikap Anda sebagai ASN…",
    "Tidak menyebarkan, melaporkan konten kebencian lewat kanal resmi, dan menyebarkan pesan persatuan",
    "Mengabaikan unggahan tersebut",
    "Membagikan dengan komentar netral",
    "Ikut berkomentar membenci",
    "Menjadikannya bahan candaan kantor",
    "Anti radikalisme: lawan ujaran kebencian dengan pelaporan dan pesan persatuan.");
  T("Anti Radikalisme","Seseorang menawarkan buku dan kajian yang mengajarkan kekerasan atas nama agama. Anda…",
    "Menolak dengan tegas dan melaporkan ajakan tersebut kepada pihak berwenang",
    "Menolak dan pergi",
    "Menerima bukunya tetapi tidak membaca",
    "Ikut kajian sekali untuk tahu isinya",
    "Mengajak rekan lain ikut serta",
    "Menolak paham kekerasan dan melapor adalah sikap anti radikalisme yang benar.");
  T("Anti Radikalisme","Perbedaan pendapat politik di kantor mulai memanas dan saling mengejek. Anda…",
    "Mengingatkan semua pihak untuk tetap profesional, menghormati perbedaan, dan fokus pada tugas pelayanan",
    "Menenangkan suasana sebisa mungkin",
    "Ikut membela kelompok Anda",
    "Merekam dan mengunggahnya ke media sosial",
    "Memanas-manasi kedua pihak",
    "Menjaga netralitas dan profesionalitas ASN di tengah perbedaan politik.");
  T("Anti Radikalisme","Anda melihat simbol dan selebaran organisasi terlarang di lingkungan kantor. Anda…",
    "Tidak menyentuh/menyebarkannya dan segera melaporkan ke atasan serta aparat berwenang",
    "Melaporkan ke atasan",
    "Membuangnya sendiri diam-diam",
    "Memfotonya untuk koleksi pribadi",
    "Membagikannya ke grup untuk bahan diskusi",
    "Temuan terkait organisasi terlarang dilaporkan ke pihak berwenang, bukan disebar.");
  T("Anti Radikalisme","Anak muda di lingkungan Anda mulai menarik diri dan mengagumi aksi kekerasan dari internet. Anda…",
    "Mengajaknya berdialog, melibatkan keluarga/tokoh masyarakat, dan mengarahkan ke kegiatan positif; laporkan bila ada ancaman nyata",
    "Menasihatinya sekali-sekali",
    "Menjauhinya agar tidak terlibat",
    "Menyebarkan kecurigaan ke tetangga",
    "Membiarkan karena urusan keluarganya",
    "Pencegahan radikalisme dimulai dari kepedulian dan pendampingan komunitas.");
  T("Anti Radikalisme","Dalam diskusi, seseorang menyatakan kekerasan adalah cara sah mengubah negara. Anda…",
    "Menegaskan perubahan harus lewat jalur konstitusional dan menolak kekerasan sebagai cara",
    "Menyatakan tidak setuju secara singkat",
    "Diam agar diskusi tidak panjang",
    "Mengangguk agar suasana tetap enak",
    "Mendukung bila tujuannya dianggap baik",
    "Komitmen pada konstitusi dan penolakan kekerasan adalah inti anti radikalisme.");
  T("Anti Radikalisme","Kegiatan keagamaan di kantor diikuti pegawai berbagai agama sebagai peserta pendengar. Sikap Anda…",
    "Menghormati kegiatan tersebut dan menjaga ketertiban, tanpa memaksakan keyakinan kepada siapa pun",
    "Menghormati dari jauh",
    "Menolak kehadiran agama lain di kantor",
    "Mengganggu kegiatan yang bukan agama Anda",
    "Memaksakan kegiatan agama Anda untuk semua",
    "Menghormati keberagaman beragama mencegah bibit intoleransi dan radikalisme.");

  /* ================= SKB Pengadministrasi Perkantoran ================= */
  add("SKB","Tata Naskah Dinas","Naskah dinas yang digunakan untuk komunikasi internal antarpejabat/unit dalam satu instansi, berisi pemberitahuan atau permintaan, adalah…",
    ["Surat edaran","Nota dinas","Surat pengantar","Berita acara","Surat kuasa"],1,
    "Nota dinas = komunikasi internal. Surat edaran menyampaikan pemberitahuan/arahan ke banyak pihak, berita acara mencatat peristiwa resmi.");
  add("SKB","Tata Naskah Dinas","Catatan arahan pimpinan pada surat masuk mengenai tindak lanjut yang harus dilakukan disebut…",
    ["Tembusan","Lampiran","Disposisi","Memorandum","Paraf"],2,
    "Disposisi adalah arahan/instruksi pimpinan tentang tindak lanjut surat masuk, termasuk siapa yang menangani dan batas waktunya.");
  add("SKB","Tata Naskah Dinas","Singkatan 'u.b.' pada penandatanganan surat dinas berarti…",
    ["Untuk beliau","Atas nama","Untuk perhatian","Urusan bersama","Umumnya berlaku"],0,
    "u.b. = untuk beliau, dipakai pejabat yang menandatangani atas nama pejabat di atasnya dalam batas kewenangan tertentu. a.n. = atas nama.");
  add("SKB","Tata Naskah Dinas","Plt. dan Plh. berbeda dalam hal…",
    ["Plt. untuk jabatan kosong, Plh. untuk pejabat berhalangan sementara","Plt. lebih tinggi dari pejabat definitif","Plh. hanya untuk jabatan fungsional","Keduanya sama persis","Plt. tidak boleh menandatangani surat"],0,
    "Pelaksana tugas (Plt.) mengisi jabatan yang kosong; pelaksana harian (Plh.) menggantikan pejabat yang berhalangan sementara.");
  add("SKB","Tata Naskah Dinas","Urutan alur surat masuk yang benar adalah…",
    ["Disposisi, penerimaan, pencatatan, distribusi","Penerimaan, pencatatan/agenda, disposisi pimpinan, distribusi ke unit tujuan","Distribusi, penerimaan, disposisi, pencatatan","Pencatatan, distribusi, penerimaan, disposisi","Penerimaan, distribusi, pencatatan, disposisi"],1,
    "Surat masuk diterima, dicatat dalam agenda/kartu kendali, diteruskan untuk disposisi pimpinan, lalu didistribusikan ke unit pelaksana.");
  add("SKB","Tata Naskah Dinas","Klasifikasi keamanan naskah dinas dari yang paling rahasia adalah…",
    ["Biasa, Terbatas, Rahasia, Sangat Rahasia","Sangat Rahasia, Rahasia, Terbatas, Biasa","Rahasia, Sangat Rahasia, Biasa, Terbatas","Terbatas, Biasa, Sangat Rahasia, Rahasia","Sangat Rahasia, Terbatas, Rahasia, Biasa"],1,
    "Urutan klasifikasi keamanan: Sangat Rahasia (SR), Rahasia (R), Terbatas (T), Biasa (B).");
  add("SKB","Tata Naskah Dinas","Dokumen resmi yang mencatat jalannya suatu peristiwa/kegiatan resmi dan ditandatangani pihak-pihak terkait adalah…",
    ["Nota dinas","Surat undangan","Berita acara","Memorandum","Surat pengantar"],2,
    "Berita acara adalah catatan resmi suatu peristiwa (serah terima, rapat, pemeriksaan) yang ditandatangani pihak terkait.");
  add("SKB","Kearsipan","Menurut UU Nomor 43 Tahun 2009, arsip yang digunakan secara langsung dalam kegiatan pencipta arsip dan disimpan dalam jangka waktu tertentu disebut…",
    ["Arsip statis","Arsip dinamis","Arsip vital","Arsip terjaga","Arsip inaktif"],1,
    "Definisi arsip dinamis dalam UU 43/2009. Arsip statis bernilai kesejarahan dan disimpan ANRI/lembaga kearsipan.");
  add("SKB","Kearsipan","Arsip aktif adalah arsip dinamis yang…",
    ["Sudah tidak digunakan lagi","Masih sering digunakan dalam kegiatan pencipta arsip","Bernilai sejarah tinggi","Harus segera dimusnahkan","Hanya disimpan di ANRI"],1,
    "Arsip aktif masih sering digunakan; arsip inaktif frekuensi penggunaannya sudah menurun tetapi masih perlu disimpan.");
  add("SKB","Kearsipan","Instrumen yang mengatur jangka waktu penyimpanan arsip dan nasib akhirnya disebut…",
    ["Klasifikasi arsip","Jadwal Retensi Arsip (JRA)","Daftar berkas","Kartu kendali","Agenda surat"],1,
    "JRA memuat jangka simpan aktif/inaktif dan keterangan nasib akhir: musnah, permanen, atau dinilai kembali.");
  add("SKB","Kearsipan","Penyusutan arsip meliputi kegiatan…",
    ["Penciptaan, penggunaan, pemeliharaan","Pemindahan, pemusnahan, dan penyerahan arsip","Pemberkasan dan penataan","Digitalisasi dan alih media","Peminjaman dan pengembalian"],1,
    "Tiga bentuk penyusutan arsip dinamis: pemindahan ke unit kearsipan, pemusnahan, dan penyerahan arsip statis ke lembaga kearsipan.");
  add("SKB","Kearsipan","Pemusnahan arsip yang telah habis masa retensinya harus dilakukan…",
    ["Kapan saja oleh petugas arsip","Sesuai prosedur dengan persetujuan pejabat berwenang dan dibuat berita acara","Diam-diam agar tidak diketahui","Hanya dengan membakar tanpa catatan","Setelah diunggah ke media sosial"],1,
    "Pemusnahan arsip wajib prosedural: penilaian, persetujuan, pelaksanaan disaksikan, dan berita acara pemusnahan.");
  add("SKB","Kearsipan","Arsip vital adalah arsip yang…",
    ["Paling tua usianya","Keberadaannya merupakan persyaratan dasar bagi kelangsungan operasional pencipta arsip dan tidak dapat diperbarui","Sudah habis retensinya","Hanya berbentuk digital","Boleh dipinjam siapa saja"],1,
    "Arsip vital esensial bagi kelangsungan organisasi dan tidak tergantikan, sehingga dilindungi dalam program arsip vital.");
  add("SKB","Pelayanan Publik","Undang-undang yang mengatur pelayanan publik di Indonesia adalah…",
    ["UU Nomor 14 Tahun 2008","UU Nomor 25 Tahun 2009","UU Nomor 43 Tahun 2009","UU Nomor 20 Tahun 2023","UU Nomor 30 Tahun 2014"],1,
    "UU 25/2009 tentang Pelayanan Publik. UU 14/2008 keterbukaan informasi, UU 43/2009 kearsipan, UU 20/2023 ASN.");
  add("SKB","Pelayanan Publik","Maklumat pelayanan adalah…",
    ["Janji penyelenggara pelayanan untuk melaksanakan pelayanan sesuai standar pelayanan","Pengumuman libur layanan","Daftar nama petugas piket","Sanksi bagi pemohon yang terlambat","Laporan keuangan unit layanan"],0,
    "Maklumat pelayanan adalah pernyataan kesanggupan penyelenggara melaksanakan pelayanan sesuai standar yang ditetapkan.");
  add("SKB","Pelayanan Publik","Yang termasuk komponen standar pelayanan menurut UU Pelayanan Publik adalah…",
    ["Dasar hukum, persyaratan, prosedur, jangka waktu, dan biaya/tarif","Warna seragam petugas","Jumlah kendaraan dinas","Jadwal rapat pimpinan","Daftar inventaris kantor"],0,
    "Komponen standar pelayanan antara lain dasar hukum, persyaratan, sistem/mekanisme/prosedur, jangka waktu, biaya, produk layanan, sarana prasarana, dan kompetensi pelaksana.");
  add("SKB","Keterbukaan Informasi","Pejabat yang bertanggung jawab mengelola dan melayani permohonan informasi publik di badan publik adalah…",
    ["PPID","Inspektur","Bendahara","Arsiparis","Pranata humas saja"],0,
    "PPID (Pejabat Pengelola Informasi dan Dokumentasi) mengelola layanan informasi publik sesuai UU 14/2008.");
  add("SKB","Keterbukaan Informasi","Badan publik wajib menyampaikan pemberitahuan tertulis atas permohonan informasi paling lambat…",
    ["3 hari kerja","7 hari kerja","10 hari kerja","14 hari kerja","30 hari kerja"],2,
    "UU 14/2008: pemberitahuan tertulis paling lambat 10 hari kerja sejak permohonan diterima, dapat diperpanjang 7 hari kerja dengan alasan tertulis.");
  add("SKB","Nilai Dasar ASN","Nilai dasar ASN 'BerAKHLAK' yang berarti memahami dan memenuhi kebutuhan masyarakat adalah…",
    ["Akuntabel","Berorientasi pelayanan","Kompeten","Harmonis","Loyal"],1,
    "Berorientasi pelayanan: memahami dan memenuhi kebutuhan masyarakat, ramah, cekatan, solutif, dan dapat diandalkan.");
  add("SKB","Nilai Dasar ASN","Tujuh nilai dasar ASN BerAKHLAK terdiri atas…",
    ["Berorientasi pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, Kolaboratif","Berani, Aktif, Kreatif, Harmonis, Loyal, Adaptif, Kolaboratif","Berorientasi pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, Koperatif","Berorientasi pelayanan, Akuntabel, Konsisten, Harmonis, Loyal, Adaptif, Kolaboratif","Berorientasi pelayanan, Akuntabel, Kompeten, Humanis, Loyal, Adaptif, Kolaboratif"],0,
    "BerAKHLAK: Berorientasi pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, Kolaboratif (UU 20/2023).");
  add("SKB","Disiplin ASN","Peraturan pemerintah yang mengatur disiplin PNS adalah…",
    ["PP Nomor 94 Tahun 2021","PP Nomor 11 Tahun 2017","PP Nomor 30 Tahun 2019","PP Nomor 17 Tahun 2020","PP Nomor 5 Tahun 2024"],0,
    "PP 94/2021 tentang Disiplin PNS mengatur kewajiban, larangan, dan hukuman disiplin.");
  add("SKB","SPBE & Aplikasi","SRIKANDI adalah aplikasi umum bidang kearsipan dinamis yang digunakan untuk…",
    ["Pengelolaan arsip dan tata naskah dinas elektronik terintegrasi","Pembayaran gaji pegawai","Pendaftaran CPNS","Pengadaan barang/jasa","Penilaian kinerja guru"],0,
    "SRIKANDI (Sistem Informasi Kearsipan Dinamis Terintegrasi) mendukung tata naskah dinas dan pengelolaan arsip elektronik antarinstansi.");
  add("SKB","SPBE & Aplikasi","SPBE adalah singkatan dari…",
    ["Sistem Pemerintahan Berbasis Elektronik","Sistem Pelayanan Birokrasi Efisien","Standar Pengelolaan Barang Elektronik","Sistem Perencanaan Belanja Efektif","Sistem Pengawasan Berbasis Evaluasi"],0,
    "SPBE = Sistem Pemerintahan Berbasis Elektronik, diatur Perpres 95/2018.");
  add("SKB","SPBE & Aplikasi","Fungsi spreadsheet untuk menjumlahkan nilai pada rentang sel A1 sampai A10 adalah…",
    ["=AVERAGE(A1:A10)","=SUM(A1:A10)","=COUNT(A1:A10)","=MAX(A1:A10)","=IF(A1:A10)"],1,
    "SUM menjumlahkan, AVERAGE rata-rata, COUNT menghitung banyak data, MAX nilai terbesar.");
  add("SKB","SPBE & Aplikasi","Fitur pengolah kata untuk membuat banyak surat dengan isi sama tetapi nama/alamat penerima berbeda secara otomatis adalah…",
    ["Mail merge","Track changes","Table of contents","Footnote","Watermark"],0,
    "Mail merge menggabungkan dokumen utama dengan sumber data penerima untuk surat massal yang personal.");
  add("SKB","Keamanan Informasi","Praktik keamanan akun yang paling kuat adalah…",
    ["Kata sandi sama untuk semua akun","Kata sandi panjang unik ditambah verifikasi dua langkah (MFA)","Kata sandi tanggal lahir","Berbagi kata sandi dengan rekan satu tim","Menulis kata sandi di catatan tempel monitor"],1,
    "Kata sandi unik dan panjang + MFA adalah pertahanan berlapis yang paling efektif untuk akun kerja.");
  add("SKB","Keamanan Informasi","Email yang menyamar sebagai pihak resmi untuk mencuri kata sandi/data disebut…",
    ["Spam biasa","Phishing","Malware enkripsi","Backup","Enkripsi"],1,
    "Phishing adalah penipuan lewat pesan palsu yang memancing korban memasukkan kredensial/data.");
  add("SKB","Manajemen Perkantoran","Dokumen yang mencatat hasil dan keputusan rapat untuk ditindaklanjuti peserta adalah…",
    ["Notulen rapat","Undangan rapat","Daftar hadir","Agenda pimpinan","Surat tugas"],0,
    "Notulen memuat jalannya rapat, keputusan, dan tindak lanjut beserta penanggung jawabnya.");
  add("SKB","Manajemen Perkantoran","Pengelolaan persediaan alat tulis kantor yang baik bertujuan…",
    ["Menumpuk stok sebanyak-banyaknya","Memastikan ketersediaan sesuai kebutuhan dengan pencatatan keluar-masuk yang tertib","Membagikan ATK tanpa pencatatan","Membeli ATK termurah tanpa memperhatikan mutu","Menyimpan ATK di rumah petugas"],1,
    "Persediaan dikelola berdasarkan kebutuhan riil dengan pencatatan tertib agar tidak boros dan tidak kehabisan.");
  add("SKB","Manajemen Perkantoran","Inventarisasi barang milik negara dilakukan untuk…",
    ["Mengetahui jumlah, kondisi, dan keberadaan barang secara akurat","Menjual barang kantor ke pegawai","Menghapus semua barang lama","Menambah anggaran belanja","Memindahkan barang tanpa catatan"],0,
    "Inventarisasi memastikan data barang akurat: jumlah, kondisi, lokasi, dan penanggung jawabnya.");
  add("SKB","Administrasi Pemerintahan","Keputusan tata usaha negara yang bersifat konkret, individual, dan final disebut…",
    ["Peraturan perundang-undangan","Keputusan administrasi pemerintahan (KTUN)","Surat edaran","Nota dinas","Pedoman umum"],1,
    "KTUN bersifat konkret, individual, final dan menimbulkan akibat hukum bagi seseorang/badan hukum perdata (UU 30/2014).");
  add("SKB","Administrasi Pemerintahan","Asas umum pemerintahan yang baik (AUPB) antara lain meliputi…",
    ["Kepastian hukum, kemanfaatan, ketidakberpihakan, dan akuntabilitas","Kecepatan, kerahasiaan, dan keberpihakan","Kekuasaan, kewenangan, dan kebebasan mutlak","Sentralisasi dan birokrasi berlapis","Diskresi tanpa batas"],0,
    "AUPB dalam UU 30/2014 antara lain kepastian hukum, kemanfaatan, ketidakberpihakan, kecermatan, tidak menyalahgunakan wewenang, keterbukaan, kepentingan umum, pelayanan yang baik, dan akuntabilitas.");
  add("SKB","Tata Naskah Dinas","Tembusan pada surat dinas berfungsi untuk…",
    ["Menambah jumlah halaman surat","Memberitahukan isi surat kepada pihak lain yang perlu mengetahui","Menggantikan tanda tangan pejabat","Menandai surat rahasia","Mencatat nomor agenda"],1,
    "Tembusan disampaikan kepada pihak yang perlu mengetahui isi surat, bukan penerima utama.");
  add("SKB","Kearsipan","Pemberkasan arsip aktif dilakukan dengan mengelompokkan arsip berdasarkan…",
    ["Warna map yang tersedia","Klasifikasi arsip dan kesamaan urusan/kegiatan","Nama petugas yang menangani","Ukuran kertas","Tanggal terima saja"],1,
    "Pemberkasan mengelompokkan arsip sejenis/satu urusan menurut klasifikasi agar mudah ditemukan kembali (retrieval).");
  add("SKB","Pelayanan Publik","Pengaduan masyarakat atas pelayanan publik wajib ditindaklanjuti penyelenggara dengan prinsip…",
    ["Cepat, tepat, dan memberikan kepastian penyelesaian kepada pengadu","Menunggu pengadu datang berkali-kali","Mengabaikan pengaduan anonim sepenuhnya","Menyelesaikan hanya bila diberitakan media","Meminta biaya penanganan pengaduan"],0,
    "Pengelolaan pengaduan harus responsif dan memberi kepastian tindak lanjut kepada masyarakat.");
  add("SKB","Manajemen Perkantoran","Agenda kegiatan pimpinan yang dikelola sekretaris/administrasi bertujuan…",
    ["Mengatur jadwal, mengingatkan persiapan bahan, dan menghindari bentrok kegiatan","Menentukan keputusan pimpinan","Menggantikan peran pimpinan dalam rapat","Menyembunyikan jadwal dari semua pihak","Menambah beban kerja pimpinan"],0,
    "Pengelolaan agenda memastikan pimpinan siap dengan bahan dan waktu, serta tidak terjadi bentrok jadwal.");

  window.CPNS_QUESTIONS = Q;
})();
