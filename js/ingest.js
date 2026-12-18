/* Modul Ingesti & Standardisasi Materi — Liam CPNS.
   Mengubah berkas sumber milik owner (teks, CSV, JSON, HTML, hasil ekstraksi
   PDF/DOCX/XLSX/ZIP/OCR) menjadi skema standar bank soal:

   {
     id_soal, kategori: "TWK|TIU|TKP|SKB", topik, pertanyaan,
     opsi: [5 pilihan], jawaban_benar: 0-4, skor_tkp: [1..5]|null,
     pembahasan, tingkat_kesulitan: "mudah|sedang|sulit|belum-dinilai",
     sumber: { berkas, asal, tautan, label },   // atribusi wajib, tidak boleh hilang
     kualitas: [penanda], hash
   }

   Soal tanpa kunci atau opsi tidak lengkap masuk karantina (tidak ikut
   latihan/CAT) sampai diperbaiki. Duplikat dideteksi dari teks pertanyaan
   ternormalisasi. */
(function (root) {
  "use strict";

  const KATEGORI = ["TWK", "TIU", "TKP", "SKB"];
  const norm = s => String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const clean = s => String(s || "").replace(/\s+/g, " ").trim();
  function hash(str) {
    let h = 5381;
    for (let i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) >>> 0;
    return h.toString(16).padStart(8, "0");
  }
  const dedupKey = q => norm(q.pertanyaan || q.q);

  function detectKategori(text, fallback) {
    const t = " " + String(text || "").toUpperCase() + " ";
    if (/\bTKP\b|KARAKTERISTIK PRIBADI/.test(t)) return "TKP";
    if (/\bTIU\b|INTELEGENSIA/.test(t)) return "TIU";
    if (/\bTWK\b|WAWASAN KEBANGSAAN/.test(t)) return "TWK";
    if (/\bSKB\b|SUBSTANSI JABATAN|PERKANTORAN|KEARSIPAN/.test(t)) return "SKB";
    return KATEGORI.includes(fallback) ? fallback : "TWK";
  }

  /* ---------- standardisasi satu soal mentah ---------- */
  function standardize(raw, meta) {
    meta = meta || {};
    const flags = [];
    const pertanyaan = clean(raw.pertanyaan || raw.q || raw.soal || raw.question);
    let opsi = (raw.opsi || raw.opts || raw.options || raw.pilihan || []).map(clean).filter(Boolean);
    const kategori = KATEGORI.includes(String(raw.kategori || raw.cat || "").toUpperCase())
      ? String(raw.kategori || raw.cat).toUpperCase()
      : detectKategori((raw.topik || raw.topic || "") + " " + pertanyaan, meta.kategori);
    let ans = raw.jawaban_benar !== undefined ? raw.jawaban_benar : (raw.ans !== undefined ? raw.ans : raw.kunci);
    if (typeof ans === "string") {
      const letter = ans.trim().toUpperCase();
      if (/^[A-E]$/.test(letter)) ans = letter.charCodeAt(0) - 65;
      else {
        const idx = opsi.findIndex(o => norm(o) === norm(ans));
        ans = idx >= 0 ? idx : null;
      }
    }
    if (typeof ans !== "number" || ans < 0 || ans > 4) ans = null;

    let skor = raw.skor_tkp || raw.scores || null;
    if (Array.isArray(skor)) {
      skor = skor.map(Number);
      if (skor.length !== 5 || skor.some(s => !(s >= 1 && s <= 5))) { skor = null; flags.push("skor-tkp-tidak-valid"); }
      else if (ans === null) ans = skor.indexOf(Math.max(...skor));
    }
    if (kategori === "TKP" && !skor && ans !== null) {
      /* Sumber hanya memberi pilihan terbaik: skor lain diperkirakan menurun
         dan DITANDAI, bukan diklaim sebagai skor resmi sumber. */
      const rest = [4, 3, 2, 1];
      skor = opsi.map((_, i) => (i === ans ? 5 : rest.shift()));
      flags.push("skor-tkp-perkiraan");
    }

    const pembahasan = clean(raw.pembahasan || raw.exp || raw.penjelasan || "");
    if (!pembahasan) flags.push("tanpa-pembahasan");
    if (new Set(opsi.map(norm)).size !== opsi.length) flags.push("opsi-duplikat-ambigu");
    if (pertanyaan.length < 15) flags.push("pertanyaan-sangat-pendek");

    const sumberRaw = raw.sumber || {};
    const sumber = {
      berkas: clean(sumberRaw.berkas || meta.berkas || "tanpa-nama-berkas"),
      asal: clean(sumberRaw.asal || meta.asal || "Berkas milik owner (Liam)"),
      tautan: clean(sumberRaw.tautan || meta.tautan || ""),
      label: clean(sumberRaw.label || meta.label || meta.berkas || "Sumber internal Liam")
    };

    const soal = {
      id_soal: "imp-" + hash(norm(pertanyaan)),
      kategori,
      topik: clean(raw.topik || raw.topic || "Umum"),
      pertanyaan,
      opsi,
      jawaban_benar: ans,
      skor_tkp: kategori === "TKP" ? skor : null,
      pembahasan,
      tingkat_kesulitan: ["mudah", "sedang", "sulit"].includes(String(raw.tingkat_kesulitan || "").toLowerCase())
        ? String(raw.tingkat_kesulitan).toLowerCase() : "belum-dinilai",
      sumber,
      pemilik: clean(raw.pemilik || meta.pemilik || "bersama"),
      kualitas: flags,
      hash: hash(norm(pertanyaan))
    };
    const karantina = [];
    if (!pertanyaan) karantina.push("pertanyaan-kosong");
    if (opsi.length !== 5) karantina.push("opsi-tidak-lengkap-" + opsi.length);
    if (ans === null) karantina.push("kunci-hilang");
    return { soal, karantina };
  }

  /* ---------- parser teks bebas (TXT/MD/hasil PDF/DOCX/OCR) ---------- */
  function parseText(text, meta) {
    meta = meta || {};
    let bodyText = String(text || "");
    /* dokumen model buku latihan: batasi parsing soal pada bagian soal saja,
       pengantar/materi dan pembahasan tidak ikut jadi soal */
    const mulai = bodyText.search(/BAGIAN\s*(?:\d+\s*)?[·\-]\s*SOAL|Kerjakan tanpa lihat kunci|^\s*SOAL\s+1\s*[·\-]/im);
    let akhir = bodyText.search(/\n\s*KUNCI JAWABAN\s*\n/i);
    const bahasIdx = bodyText.search(/\n\s*PEMBAHASAN SOAL\s*1\b/i);
    if (bahasIdx > 0 && (akhir < 0 || bahasIdx < akhir)) akhir = bahasIdx;
    if (mulai >= 0 && akhir > mulai) bodyText = bodyText.slice(mulai, akhir);
    else if (akhir > 0 && /PEMBAHASAN SOAL\s*\d+/i.test(bodyText)) bodyText = bodyText.slice(0, akhir);
    const lines = bodyText.replace(/\r/g, "").split("\n");
    const items = [];
    const materi = [];
    let kategori = meta.kategori || null;
    let cur = null, mode = null; // mode: q | opsi | pembahasan
    const keyTable = {};

    const flush = () => { if (cur) { items.push(cur); cur = null; mode = null; } };
    const startQ = (num, first) => {
      flush();
      cur = { nomor: num, kategori: kategori || undefined, pertanyaan: first || "", opsi: [], pembahasan: "" };
      mode = "q";
    };

    for (const rawLine of lines) {
      let line = rawLine.trim();
      if (!line) continue;
      if (/^(Download aplikasinya|PDF #\d+|Coba jawab|Catat\s|jawabanmu\.|Pembahasan\s+setelah|Kerjakan (dulu|tanpa)|Jawabanmu:\s*_+|\d+\/\d+$)/i.test(line)) continue;
      if (/^BAGIAN(\s+\d+)?\s*[·\-]\s*SOAL\s+\d+\s*[–\-]\s*\d+/i.test(line)) continue;
      const heading = line.match(/^(?:BAGIAN SOAL\s*[·\-]\s*)?SOAL\s+(\d+)\s*(?:[·\-]\s*(.+))?$/i)
        || line.match(/^Soal\s+(\d+)\s*(?:[·\-]\s*)?Jawabanmu/i);
      if (heading && !/PEMBAHASAN/i.test(line)) {
        if (!(cur && cur.nomor === Number(heading[1]) && !cur.pertanyaan && !cur.opsi.length))
          startQ(Number(heading[1]), "");
        continue;
      }
      /* opsi sebaris: "A 175   B 182   C 189   D 196   E 231" */
      if (cur && cur.opsi.length < 5 && new RegExp("(?:^|\\s)" + "ABCDE"[cur.opsi.length] + "\\s+\\S").test(line)
          && /\s[A-E]\s+\S/.test(line.slice(2))) {
        const parts = line.split(/\s+(?=[A-E]\s+\S)/).map(x => x.trim()).filter(Boolean);
        const parsed = parts.map(x => x.match(/^([A-E])\s+(.+)$/)).filter(Boolean);
        if (parsed.length >= 2 && parsed[0][1] === "ABCDE"[cur.opsi.length]) {
          for (const [, letter, text] of parsed)
            if (letter === "ABCDE"[cur.opsi.length] && cur.opsi.length < 5) cur.opsi.push(text.trim());
          mode = "opsi"; continue;
        }
      }

      const headCat = line.match(/^(?:#+\s*)?(?:soal\s+)?(TWK|TIU|TKP|SKB)\b.*$/i);
      if (headCat && line.length < 80 && !/^\d/.test(line)) { flush(); kategori = headCat[1].toUpperCase(); continue; }

      const kunciTabel = line.match(/^kunci(?:\s+jawaban)?\s*[:\-]\s*(.+)$/i);
      if (kunciTabel && /\d+\s*[.):\-]?\s*[A-E]/i.test(kunciTabel[1])) {
        for (const m of kunciTabel[1].matchAll(/(\d+)\s*[.):\-]?\s*([A-E])/gi))
          keyTable[Number(m[1])] = m[2].toUpperCase().charCodeAt(0) - 65;
        continue;
      }

      const qStart = line.match(/^(?:soal\s*)?(\d{1,3})\s*[.)]\s+(.+)$/i)
        || line.match(/^(\d{1,3})\s{2,}(\S.+)$/);
      const optStart = line.match(/^\(?([A-Ea-e])\s*[.)]\s+(.+)$/)
        || (cur && cur.opsi.length < 5 ? line.match(/^([A-E])\s+(\S.+)$/) : null);
      const kunci = line.match(/^(?:kunci(?:\s+jawaban)?|jawaban(?:\s+benar)?)\s*[:\-]\s*\(?([A-Ea-e])\b\.?\s*(.*)$/i);
      const bahas = line.match(/^(?:pembahasan|penjelasan)\s*[:\-]\s*(.*)$/i);

      if (qStart && (!cur || cur.opsi.length >= 2 || mode === "pembahasan" || Number(qStart[1]) === (cur.nomor || 0) + 1)) {
        startQ(Number(qStart[1]), qStart[2]);
      } else if (optStart && cur && cur.opsi.length < 5 &&
                 optStart[1].toUpperCase().charCodeAt(0) - 65 === cur.opsi.length) {
        cur.opsi.push(optStart[2]); mode = "opsi";
      } else if (kunci && cur) {
        cur.jawaban_benar = kunci[1].toUpperCase().charCodeAt(0) - 65;
        if (kunci[2]) cur.pembahasan = (cur.pembahasan + " " + kunci[2]).trim();
        mode = "pembahasan";
      } else if (bahas && cur) {
        cur.pembahasan = (cur.pembahasan + " " + bahas[1]).trim(); mode = "pembahasan";
      } else if (cur && mode === "q") {
        const diff = line.match(/\b(MUDAH|SEDANG|SULIT)\s*$/);
        if (diff) { cur.tingkat_kesulitan = diff[1].toLowerCase(); line = line.replace(/\s*\b(MUDAH|SEDANG|SULIT)\s*$/, ""); }
        cur.pertanyaan += " " + line;
      } else if (cur && mode === "opsi" && cur.opsi.length) {
        cur.opsi[cur.opsi.length - 1] += " " + line;
      } else if (cur && mode === "pembahasan") {
        cur.pembahasan += " " + line;
      } else if (!cur && line.length > 40) {
        materi.push(line);
      }
    }
    flush();
    /* tabel kunci model grid: "No. 1 No. 2 ..." diikuti baris huruf jawaban */
    const grid = String(text || "").match(/KUNCI JAWABAN([\s\S]{0,3000}?)(?:PEMBAHASAN|\f\s*PDF|\f\s*$|$)/i);
    if (grid) {
      const nums = [...grid[1].matchAll(/No\.\s*(\d+)/gi)].map(m => Number(m[1]));
      const letters = [...grid[1].replace(/No\.\s*\d+/gi, " ").matchAll(/(?:^|\s)([A-E])(?=\s|$)/g)].map(m => m[1]);
      nums.forEach((n, i) => { if (letters[i] && keyTable[n] === undefined) keyTable[n] = letters[i].charCodeAt(0) - 65; });
    }
    /* pembahasan per soal: "PEMBAHASAN SOAL 1 ... JAWABAN: A" */
    const bahasMap = {};
    for (const m of String(text || "").matchAll(/PEMBAHASAN SOAL\s*(\d+)([\s\S]*?)(?=PEMBAHASAN SOAL\s*\d+|\f[^\f]*?(?:PENUTUP|SELESAI)|$)/gi)) {
      const body = m[2].replace(/PDF #\d+[^\n]*/g, " ").replace(/Download aplikasinya[^\n]*/g, " ");
      const jawab = body.match(/JAWABAN\s*[:\-]\s*([A-E])\b/i)
        || body.match(/\b([A-E])\s*·\s*BENAR\b/)
        || body.match(/SKOR\s*5\s*[:\-]\s*([A-E])\b/i);
      const skorMap = {};
      for (const sm of body.matchAll(/SKOR\s*([1-5])\s+([A-E])\s*[.)]/gi))
        skorMap[sm[2].toUpperCase().charCodeAt(0) - 65] = Number(sm[1]);
      const skor = Object.keys(skorMap).length === 5
        ? [0, 1, 2, 3, 4].map(i => skorMap[i]) : undefined;
      bahasMap[Number(m[1])] = {
        teks: clean(body.replace(/JAWABAN\s*[:\-]\s*[A-E]\b/i, "")).slice(0, 1200),
        kunci: jawab ? jawab[1].toUpperCase().charCodeAt(0) - 65 : undefined,
        skor
      };
    }
    for (const it of items) {
      const b = bahasMap[it.nomor];
      if (b) {
        if (!it.pembahasan && b.teks) it.pembahasan = b.teks;
        if (it.jawaban_benar === undefined && b.kunci !== undefined) it.jawaban_benar = b.kunci;
        if (b.skor) it.skor_tkp = b.skor;
      }
    }
    for (const it of items)
      if (it.jawaban_benar === undefined && keyTable[it.nomor] !== undefined)
        it.jawaban_benar = keyTable[it.nomor];

    const hasil = items.map(it => standardize(it, meta));
    return {
      soal: hasil.filter(h => !h.karantina.length).map(h => h.soal),
      karantina: hasil.filter(h => h.karantina.length).map(h => ({ ...h.soal, alasan: h.karantina })),
      materi: items.length ? [] : (materi.length ? [{ judul: meta.berkas || "Materi impor", isi: materi.join("\n"), sumber: sumberDari(meta) }] : [])
    };
  }

  function sumberDari(meta) {
    meta = meta || {};
    return {
      berkas: clean(meta.berkas || "tanpa-nama-berkas"),
      asal: clean(meta.asal || "Berkas milik owner (Liam)"),
      tautan: clean(meta.tautan || ""),
      label: clean(meta.label || meta.berkas || "Sumber internal Liam")
    };
  }

  /* ---------- parser CSV/TSV ---------- */
  function splitCsvLine(line, delim) {
    const out = []; let cur = "", inQ = false;
    for (let i = 0; i < line.length; i++) {
      const c = line[i];
      if (inQ) {
        if (c === '"' && line[i + 1] === '"') { cur += '"'; i++; }
        else if (c === '"') inQ = false;
        else cur += c;
      } else if (c === '"') inQ = true;
      else if (c === delim) { out.push(cur); cur = ""; }
      else cur += c;
    }
    out.push(cur);
    return out.map(s => s.trim());
  }
  function parseCsv(text, meta) {
    const lines = String(text || "").replace(/\r/g, "").split("\n").filter(l => l.trim());
    if (!lines.length) return { soal: [], karantina: [], materi: [] };
    const delim = (lines[0].match(/;/g) || []).length > (lines[0].match(/,/g) || []).length ? ";" : ",";
    const head = splitCsvLine(lines[0], delim).map(h => norm(h).replace(/ /g, "_"));
    const col = (...names) => head.findIndex(h => names.includes(h));
    const idx = {
      kategori: col("kategori", "cat", "jenis"), topik: col("topik", "topic", "materi"),
      pertanyaan: col("pertanyaan", "soal", "question", "q"),
      opsi: ["a", "b", "c", "d", "e"].map(l => col("opsi_" + l, "pilihan_" + l, l, "opsi" + l)),
      kunci: col("jawaban_benar", "kunci", "jawaban", "ans", "answer"),
      pembahasan: col("pembahasan", "penjelasan", "exp"),
      kesulitan: col("tingkat_kesulitan", "kesulitan", "level"),
      sumber: col("sumber", "source", "asal")
    };
    const raws = lines.slice(1).map(line => {
      const c = splitCsvLine(line, delim);
      const get = i => (i >= 0 ? c[i] || "" : "");
      return {
        kategori: get(idx.kategori), topik: get(idx.topik), pertanyaan: get(idx.pertanyaan),
        opsi: idx.opsi.map(get), jawaban_benar: get(idx.kunci), pembahasan: get(idx.pembahasan),
        tingkat_kesulitan: get(idx.kesulitan),
        sumber: get(idx.sumber) ? { label: get(idx.sumber) } : undefined
      };
    }).filter(r => r.pertanyaan);
    const hasil = raws.map(r => standardize(r, meta));
    return {
      soal: hasil.filter(h => !h.karantina.length).map(h => h.soal),
      karantina: hasil.filter(h => h.karantina.length).map(h => ({ ...h.soal, alasan: h.karantina })),
      materi: []
    };
  }

  /* ---------- parser JSON (skema standar / skema aplikasi / bebas) ---------- */
  function parseJson(text, meta) {
    const data = typeof text === "string" ? JSON.parse(text) : text;
    const arr = Array.isArray(data) ? data : (data.soal || data.questions || data.bank || []);
    const hasil = arr.map(r => standardize(r, meta));
    const materi = (Array.isArray(data && data.materi) ? data.materi : []).map(m => ({
      judul: clean(m.judul || m.title || "Materi impor"),
      isi: String(m.isi || m.body || m.content || ""),
      sumber: m.sumber && m.sumber.label ? m.sumber : sumberDari(meta),
      pemilik: clean(m.pemilik || meta.pemilik || "bersama")
    })).filter(m => m.isi);
    return {
      soal: hasil.filter(h => !h.karantina.length).map(h => h.soal),
      karantina: hasil.filter(h => h.karantina.length).map(h => ({ ...h.soal, alasan: h.karantina })),
      materi
    };
  }

  /* ---------- gabung + deduplikasi ---------- */
  function mergeBank(existing, incoming) {
    const seen = new Set(existing.map(dedupKey));
    const masuk = [], duplikat = [];
    for (const q of incoming) {
      const k = dedupKey(q);
      if (!k || seen.has(k)) duplikat.push(q);
      else { seen.add(k); masuk.push(q); }
    }
    return { masuk, duplikat };
  }

  function laporan(berkas, hasil, gabung) {
    const perKategori = {};
    for (const q of gabung.masuk) perKategori[q.kategori] = (perKategori[q.kategori] || 0) + 1;
    const bertanda = gabung.masuk.filter(q => q.kualitas.length);
    return {
      berkas,
      tanggal: new Date().toISOString(),
      masuk: gabung.masuk.length,
      perKategori,
      duplikat: gabung.duplikat.length,
      karantina: hasil.karantina.length,
      materi: (hasil.materi || []).length,
      catatanKualitas: [
        ...bertanda.slice(0, 20).map(q => `${q.id_soal} (${q.kategori}): ${q.kualitas.join(", ")}`),
        ...hasil.karantina.slice(0, 20).map(q => `KARANTINA ${q.id_soal}: ${q.alasan.join(", ")} — ${q.pertanyaan.slice(0, 80)}`)
      ]
    };
  }

  const api = { KATEGORI, norm, clean, hash, dedupKey, detectKategori, standardize, parseText, parseCsv, parseJson, mergeBank, laporan, sumberDari };
  root.CPNS_INGEST = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
