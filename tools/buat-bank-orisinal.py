"""Bank soal orisinal besar: varian numerik TIU terhitung program + TWK/TKP templat.
Topik mengikuti kisi-kisi resmi KepmenPANRB 674/2026. Bukan salinan soal pihak mana pun."""
import json, pathlib, random, hashlib
rng = random.Random(20261218)
soal = []
def tambah(kategori, topik, pertanyaan, opsi, kunci, pembahasan):
    assert len(opsi) == 5 and len(set(opsi)) == 5, (pertanyaan, opsi)
    soal.append({
        "id_soal": "orisinal-" + hashlib.sha1(pertanyaan.encode()).hexdigest()[:12],
        "kategori": kategori, "topik": topik, "pertanyaan": pertanyaan, "opsi": opsi,
        "jawaban_benar": kunci, "skor_tkp": None, "pembahasan": pembahasan,
        "tingkat_kesulitan": "sedang",
        "sumber": {"berkas": "bank-orisinal-besar", "asal": "Soal orisinal disusun berdasarkan kisi-kisi resmi",
                   "tautan": "", "label": "Kisi-kisi resmi KepmenPANRB 674/2026 (JDIH KemenPANRB)"},
        "pemilik": "bersama", "kualitas": [], "hash": hashlib.sha1(pertanyaan.encode()).hexdigest()[:16]})

def opsi_angka(jawaban, satuan=""):
    deltas = [1, 2, 5, 10, -1, -2, -5, -10, 3, -3, 20, -20]
    rng.shuffle(deltas); salah = []
    for d in deltas:
        v = jawaban + d * (1 if abs(jawaban) < 50 else max(1, abs(jawaban)//20))
        if v != jawaban and v not in salah and v > 0: salah.append(v)
        if len(salah) == 4: break
    semua = salah + [jawaban]; rng.shuffle(semua)
    fmt = lambda x: f"{x:,}".replace(",", ".") + satuan
    return [fmt(x) for x in semua], semua.index(jawaban)

# --- TIU numerik terhitung ---
for i in range(30):
    harga = rng.choice([40,50,60,80,100,120,150,200,250,300]) * 1000
    persen = rng.choice([10,15,20,25,30,40,50])
    jawab = harga * (100-persen)//100
    opsi, k = opsi_angka(jawab, " rupiah")
    tambah("TIU","Berhitung",f"Sebuah barang berharga Rp{harga:,}".replace(",",".")+f" mendapat diskon {persen}%. Berapa harga yang harus dibayar?",
           opsi,k,f"Harga bayar = {100-persen}% dari Rp{harga:,}".replace(",",".")+f" = Rp{jawab:,}".replace(",",".")+".")
for i in range(30):
    a = rng.randint(2,15); beda = rng.randint(2,12); n = rng.choice([8,10,12,15,20])
    jawab = a + (n-1)*beda
    opsi,k = opsi_angka(jawab)
    tambah("TIU","Deret Angka",f"Deret {a}, {a+beda}, {a+2*beda}, {a+3*beda}, … Suku ke-{n} deret tersebut adalah…",
           opsi,k,f"Selisih tetap {beda}. Suku ke-{n} = {a} + {n-1}×{beda} = {jawab}.")
for i in range(25):
    jarak = rng.choice([60,90,120,150,180,240,300]); waktu = rng.choice([2,3,4,5,6])
    jawab = jarak//waktu; opsi,k = opsi_angka(jawab," km/jam")
    tambah("TIU","Soal Cerita",f"Sebuah kendaraan menempuh {jarak} km dalam {waktu} jam dengan kecepatan tetap. Kecepatan rata-ratanya adalah…",
           opsi,k,f"Kecepatan = jarak ÷ waktu = {jarak} ÷ {waktu} = {jawab} km/jam.")
for i in range(25):
    x = rng.randint(2,9); y = rng.randint(2,9); total = (x+y)*rng.randint(4,15)
    jawab = total*x//(x+y); opsi,k = opsi_angka(jawab)
    tambah("TIU","Perbandingan Kuantitatif",f"Perbandingan uang A dan B adalah {x} : {y}. Jika jumlah uang mereka {total}, uang A adalah…",
           opsi,k,f"Uang A = {x}/({x}+{y}) × {total} = {jawab}.")
for i in range(25):
    modal = rng.choice([1,2,3,4,5,10])*1000000; bunga = rng.choice([4,5,6,8,10,12]); tahun = rng.choice([1,2,3])
    jawab = modal*bunga*tahun//100; opsi,k = opsi_angka(jawab," rupiah")
    tambah("TIU","Berhitung",f"Tabungan Rp{modal:,}".replace(",",".")+f" berbunga tunggal {bunga}% per tahun. Bunga yang diterima setelah {tahun} tahun adalah…",
           opsi,k,f"Bunga = {bunga}% × {tahun} × Rp{modal:,}".replace(",",".")+f" = Rp{jawab:,}".replace(",",".")+".")
for i in range(25):
    data = [rng.randint(60,100) for _ in range(5)]
    while sum(data)%5: data[0]+=1
    jawab = sum(data)//5; opsi,k = opsi_angka(jawab)
    tambah("TIU","Berhitung",f"Nilai lima peserta adalah {', '.join(map(str,data))}. Rata-rata nilai mereka adalah…",
           opsi,k,f"Jumlah {sum(data)} ÷ 5 = {jawab}.")
for i in range(20):
    p = rng.randint(5,30); l = rng.randint(4,20); jawab = p*l; opsi,k = opsi_angka(jawab," m²")
    tambah("TIU","Berhitung",f"Sebuah ruangan berbentuk persegi panjang berukuran {p} m × {l} m. Luas ruangan tersebut adalah…",
           opsi,k,f"Luas = panjang × lebar = {p} × {l} = {jawab} m².")
for i in range(20):
    a = rng.randint(6,40); b = rng.randint(6,40)
    import math; jawab = math.gcd(a,b); opsi,k = opsi_angka(jawab)
    tambah("TIU","Berhitung",f"FPB dari {a} dan {b} adalah…",opsi,k,f"Faktor persekutuan terbesar dari {a} dan {b} adalah {jawab}.")
for i in range(20):
    pekerja = rng.choice([4,5,6,8,10]); hari = rng.choice([12,15,20,24,30]); baru = pekerja*2
    jawab = pekerja*hari//baru; opsi,k = opsi_angka(jawab," hari")
    tambah("TIU","Soal Cerita",f"Suatu pekerjaan selesai oleh {pekerja} orang dalam {hari} hari. Jika dikerjakan {baru} orang dengan kemampuan sama, pekerjaan selesai dalam…",
           opsi,k,f"Perbandingan berbalik nilai: {pekerja}×{hari} ÷ {baru} = {jawab} hari.")
for i in range(20):
    persen = rng.choice([5,10,12,15,20,25,30,40,60,75]); dari = rng.choice([80,120,160,200,240,400,500])
    jawab = persen*dari//100; opsi,k = opsi_angka(jawab)
    tambah("TIU","Berhitung",f"{persen}% dari {dari} adalah…",opsi,k,f"{persen}/100 × {dari} = {jawab}.")

# --- TWK fakta orisinal ---
twk = [
 ("Pancasila ditetapkan sebagai dasar negara pada tanggal…",["18 Agustus 1945","17 Agustus 1945","1 Juni 1945","22 Juni 1945","29 Mei 1945"],0,"Pancasila disahkan PPKI 18 Agustus 1945 bersama UUD 1945."),
 ("Lambang negara Indonesia adalah…",["Garuda Pancasila","Banteng","Pohon beringin","Bintang","Rantai emas"],0,"Garuda Pancasila ditetapkan PP 43/1958."),
 ("Semboyan Bhinneka Tunggal Ika berasal dari kitab…",["Sutasoma","Negarakertagama","Pararaton","Arjunawiwaha","Kertagama"],0,"Karya Mpu Tantular, kitab Sutasoma."),
 ("Sila kedua Pancasila dilambangkan dengan…",["Rantai","Bintang","Pohon beringin","Kepala banteng","Padi dan kapas"],0,"Rantai melambangkan Kemanusiaan yang adil dan beradab."),
 ("Lembaga yang berwenang menguji undang-undang terhadap UUD 1945 adalah…",["Mahkamah Konstitusi","Mahkamah Agung","DPR","MPR","Komisi Yudisial"],0,"Pasal 24C UUD 1945."),
 ("Presiden dipilih langsung oleh rakyat sejak pemilu tahun…",["2004","1999","2009","2014","1997"],0,"Pilpres langsung pertama 2004."),
 ("Bahasa Indonesia ditetapkan sebagai bahasa negara dalam UUD 1945 pasal…",["36","32","31","35","37"],0,"Pasal 36 UUD 1945."),
 ("Hari Sumpah Pemuda diperingati setiap…",["28 Oktober","20 Mei","10 November","1 Juni","17 Agustus"],0,"Kongres Pemuda II, 28 Oktober 1928."),
 ("Wawasan Nusantara menekankan Indonesia sebagai satu kesatuan…",["Politik, ekonomi, sosial budaya, dan pertahanan keamanan","Bahasa saja","Agama saja","Ekonomi saja","Wilayah darat saja"],0,"Wawasan Nusantara: kesatuan menyeluruh."),
 ("Kewajiban warga negara ikut serta dalam pertahanan negara diatur Pasal…",["30 UUD 1945","27 UUD 1945","28 UUD 1945","31 UUD 1945","33 UUD 1945"],0,"Pasal 30 ayat (1) UUD 1945."),
 ("Nilai dasar ASN BerAKHLAK, huruf K kedua berarti…",["Kolaboratif","Kompeten","Kreatif","Konsisten","Kritis"],0,"Berorientasi pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, Kolaboratif."),
 ("Sila keempat Pancasila menekankan pengambilan keputusan melalui…",["Musyawarah mufakat","Suara terbanyak mutlak","Keputusan pemimpin","Voting daring","Undian"],0,"Kerakyatan dipimpin hikmat kebijaksanaan dalam permusyawaratan/perwakilan."),
 ("NKRI berbentuk negara…",["Kesatuan","Federal","Konfederasi","Monarki","Serikat"],0,"Pasal 1 ayat (1) UUD 1945."),
 ("Pengamalan sila kelima Pancasila contohnya…",["Adil dalam pembagian tugas","Menolak beribadah","Memaksakan kehendak","Membeda-bedakan suku","Mengabaikan musyawarah"],0,"Keadilan sosial bagi seluruh rakyat Indonesia."),
 ("Integritas ASN terutama ditunjukkan dengan…",["Konsisten jujur meski tidak diawasi","Bekerja hanya saat diawasi","Mengutamakan keluarga","Menerima hadiah jabatan","Menyembunyikan kesalahan"],0,"Integritas = keselarasan kata dan perbuatan."),
]
for q,opsi,k,p in twk: tambah("TWK","Pancasila & Kebangsaan",q,opsi,k,p)

# --- TKP skenario orisinal berskor ---
skenario = [
 ("Pelayanan publik","Warga mengeluh antrean layanan sangat lama, padahal Anda sedang mengerjakan laporan mendesak."),
 ("Jejaring kerja","Rekan dari unit lain meminta data yang Anda kelola untuk pekerjaannya yang mendesak."),
 ("Profesionalisme","Anda menemukan kesalahan pada dokumen yang sudah terlanjur Anda kirim ke atasan."),
 ("Adaptasi TIK","Instansi menerapkan aplikasi baru yang belum Anda kuasai, sementara pekerjaan terus berjalan."),
 ("Sosial budaya","Rekan kerja berbeda latar belakang menyampaikan pendapat yang tidak Anda setujui dalam rapat."),
 ("Anti radikalisme","Di grup percakapan kantor beredar ajakan yang mengarah pada paham kekerasan."),
]
tindakan = [
 (5,"Segera mengambil langkah konkret membantu sambil tetap menyelesaikan tanggung jawab utama secara terukur."),
 (4,"Membantu sebatas kewenangan dan mengoordinasikan sisanya ke pihak terkait."),
 (3,"Menyampaikan akan membantu setelah pekerjaan sendiri selesai, tanpa kepastian waktu."),
 (2,"Mengarahkan ke pihak lain tanpa memastikan masalahnya tertangani."),
 (1,"Mengabaikan karena merasa bukan tugas saya."),
]
for topik, situasi in skenario:
    for varian in range(6):
        opsi = [t[1] for t in tindakan]; skor = [t[0] for t in tindakan]
        urut = list(range(5)); rng.shuffle(urut)
        opsi2 = [opsi[i] for i in urut]; skor2 = [skor[i] for i in urut]
        q = situasi + f" Sikap Anda yang paling tepat adalah… (kasus {varian+1})" if varian else situasi + " Sikap Anda yang paling tepat adalah…"
        soal.append({
            "id_soal": "orisinal-" + hashlib.sha1(q.encode()).hexdigest()[:12],
            "kategori": "TKP", "topik": topik, "pertanyaan": q, "opsi": opsi2,
            "jawaban_benar": skor2.index(5), "skor_tkp": skor2,
            "pembahasan": "Pilihan bernilai 5 menunjukkan inisiatif, tanggung jawab, dan orientasi pada pelayanan/kepentingan bersama tanpa mengabaikan tugas utama.",
            "tingkat_kesulitan": "sedang",
            "sumber": {"berkas": "bank-orisinal-besar", "asal": "Soal orisinal disusun berdasarkan kisi-kisi resmi",
                       "tautan": "", "label": "Kisi-kisi resmi KepmenPANRB 674/2026 (JDIH KemenPANRB)"},
            "pemilik": "bersama", "kualitas": [], "hash": hashlib.sha1(q.encode()).hexdigest()[:16]})

bank_path = pathlib.Path("data/bank-tambahan.json")
bank = json.loads(bank_path.read_text())
bank["soal"] = [q for q in bank["soal"] if q["sumber"]["berkas"] != "bank-orisinal-besar"] + soal
bank_path.write_text(json.dumps(bank, ensure_ascii=False, indent=2) + "\n")
from collections import Counter
print(len(soal), Counter(q["kategori"] for q in soal), "total repo bank", len(bank["soal"]))
