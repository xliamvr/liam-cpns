/* Liam CPNS — sistem belajar SKD + SKB Pengadministrasi Perkantoran.
   Metode: active recall, spaced repetition adaptif, interleaving, simulasi CAT.
   Semua progres tersimpan lokal di perangkat (localStorage). */
(function () {
  "use strict";
  const ING = window.CPNS_INGEST;
  const SUMBER_BAWAAN = { berkas: "bank-bawaan", asal: "Soal orisinal disusun berdasarkan kisi-kisi & regulasi resmi", tautan: "", label: "KepmenPANRB 674/2026" };
  const SUMBER_TOPIK_SKB = {
    "Tata Naskah Dinas": "Peraturan ANRI 5/2021 (Tata Naskah Dinas)",
    "Kearsipan": "UU 43/2009 (Kearsipan)",
    "Pelayanan Publik": "UU 25/2009 (Pelayanan Publik)",
    "Keterbukaan Informasi": "UU 14/2008 (Keterbukaan Informasi Publik)",
    "Nilai Dasar ASN": "UU 20/2023 (ASN) · BerAKHLAK",
    "Disiplin ASN": "PP 94/2021 (Disiplin PNS)",
    "Administrasi Pemerintahan": "UU 30/2014 (Administrasi Pemerintahan)",
    "SPBE & Aplikasi": "Perpres 95/2018 (SPBE) · SRIKANDI ANRI",
    "Keamanan Informasi": "UU 27/2022 (Pelindungan Data Pribadi)",
    "Manajemen Perkantoran": "Peraturan ANRI 5/2021 · UU 25/2009"
  };
  function sumberBawaan(q) {
    if (q.cat === "SKB") return { ...SUMBER_BAWAAN, label: SUMBER_TOPIK_SKB[q.topic] || "Regulasi resmi perkantoran (ANRI/UU ASN)" };
    return { ...SUMBER_BAWAAN, label: "Kisi-kisi resmi KepmenPANRB 674/2026 (JDIH KemenPANRB)" };
  }
  const baseQ = (window.CPNS_QUESTIONS || []).map(q => ({ ...q, sumber: q.sumber || sumberBawaan(q), kualitas: q.kualitas || [] }));
  let Q = [...baseQ];
  let byId = Object.fromEntries(Q.map(q => [q.id, q]));

  /* ---------- multi-pengguna: data tiap orang terpisah penuh ----------
     SKD (TWK/TIU/TKP) sama untuk semua formasi. SKB, soal impor, materi,
     progres, dan jadwal dipisah per profil. Profil Liam memakai bank SKB
     Pengadministrasi Perkantoran Kementerian Hukum; profil lain mulai dari
     SKD saja sampai materi formasinya diingesti. */
  const LS_PROFILES = "liamCpnsProfilesV1";
  const PROFILE_BAWAAN = [
    { id: "liam", nama: "Ilham", instansi: "Kementerian Hukum", formasi: "Pengadministrasi Perkantoran", skbBawaan: true },
    { id: "fikri", nama: "Fikri", instansi: "Kementerian Pertanian", formasi: "Pengawas Benih Tanaman Terampil", skbBawaan: false }
  ];
  let profiles = loadProfiles();
  function loadProfiles() {
    try {
      const d = JSON.parse(localStorage.getItem(LS_PROFILES));
      if (d && Array.isArray(d.list) && d.list.length) {
        const liam = d.list.find(x => x.id === "liam");
        if (liam && liam.nama === "Liam") liam.nama = "Ilham";
        const fikri = d.list.find(x => x.id === "fikri");
        if (fikri && fikri.formasi === "Belum ditentukan") {
          fikri.instansi = "Kementerian Pertanian";
          fikri.formasi = "Pengawas Benih Tanaman Terampil";
        }
        return d;
      }
    } catch (e) {}
    /* migrasi data lama (sebelum multi-pengguna) menjadi milik profil Liam */
    try {
      for (const [lama, baru] of [["liamCpnsV1", "liamCpnsV1:liam"],
                                  ["liamCpnsSessionV1", "liamCpnsSessionV1:liam"],
                                  ["liamCpnsImportV1", "liamCpnsImportV1:liam"]]) {
        const v = localStorage.getItem(lama);
        if (v && !localStorage.getItem(baru)) localStorage.setItem(baru, v);
      }
    } catch (e) {}
    return { active: "liam", list: PROFILE_BAWAAN };
  }
  function saveProfiles() { try { localStorage.setItem(LS_PROFILES, JSON.stringify(profiles)); } catch (e) {} }
  function profile() { return profiles.list.find(x => x.id === profiles.active) || profiles.list[0]; }
  let LS = "liamCpnsV1:" + profile().id;
  let LS_SESSION = "liamCpnsSessionV1:" + profile().id;
  let LS_IMPORT = "liamCpnsImportV1:" + profile().id;
  function refreshKeys() {
    LS = "liamCpnsV1:" + profile().id;
    LS_SESSION = "liamCpnsSessionV1:" + profile().id;
    LS_IMPORT = "liamCpnsImportV1:" + profile().id;
  }
  let importStore = loadImport();
  let sharedImport = { soal: [], materi: [], laporan: [] };
  let repoBank = { soal: [], materi: [] };
  function loadImport() {
    try { const d = JSON.parse(localStorage.getItem(LS_IMPORT)); if (d && Array.isArray(d.soal)) return d; } catch (e) {}
    return { soal: [], materi: [], laporan: [] };
  }
  /* bank impor besar (ribuan soal) disimpan di IndexedDB; localStorage hanya cadangan kecil */
  function idb() {
    return new Promise((res, rej) => {
      const req = indexedDB.open("liamCpnsDB", 1);
      req.onupgradeneeded = () => req.result.createObjectStore("kv");
      req.onsuccess = () => res(req.result);
      req.onerror = () => rej(req.error);
    });
  }
  async function idbGet(key) {
    const db = await idb();
    return new Promise((res, rej) => {
      const rq = db.transaction("kv").objectStore("kv").get(key);
      rq.onsuccess = () => res(rq.result || null);
      rq.onerror = () => rej(rq.error);
    });
  }
  async function idbSet(key, val) {
    const db = await idb();
    return new Promise((res, rej) => {
      const rq = db.transaction("kv", "readwrite").objectStore("kv").put(val, key);
      rq.onsuccess = () => res();
      rq.onerror = () => rej(rq.error);
    });
  }
  function saveImport() {
    idbSet(LS_IMPORT, importStore).catch(() => {
      try { localStorage.setItem(LS_IMPORT, JSON.stringify(importStore)); }
      catch (e) { toast("Penyimpanan perangkat penuh; bank impor tidak tersimpan."); }
    });
  }
  async function loadSharedAsync() {
    try {
      const d = await idbGet("liamCpnsImportBersama");
      if (d && Array.isArray(d.soal)) { sharedImport = d; rebuildBank(); if (view === "home" || view === "ingesti") go(view); }
    } catch (e) {}
  }
  function saveShared() { idbSet("liamCpnsImportBersama", sharedImport).catch(() => {}); }
  async function loadImportAsync() {
    try {
      const d = await idbGet(LS_IMPORT);
      if (d && Array.isArray(d.soal)) { importStore = d; rebuildBank(); if (view === "home" || view === "ingesti") go(view); return; }
    } catch (e) {}
    const lama = loadImport();
    if (lama.soal.length) { importStore = lama; saveImport(); rebuildBank(); if (view === "home" || view === "ingesti") go(view); }
  }
  function toAppQ(std) {
    return { id: std.id_soal, cat: std.kategori, topic: std.topik, q: std.pertanyaan, opts: std.opsi,
      ans: std.jawaban_benar, scores: std.skor_tkp, exp: std.pembahasan || "Pembahasan belum tersedia dari sumbernya.",
      sumber: std.sumber, kualitas: std.kualitas || [], kesulitan: std.tingkat_kesulitan };
  }
  function baseUntukProfil() {
    /* bank SKB bawaan adalah milik formasi Liam; profil lain tidak memakainya */
    return profile().skbBawaan ? baseQ : baseQ.filter(q => q.cat !== "SKB");
  }
  function milikProfil(std) {
    const pemilik = std.pemilik || "bersama";
    return pemilik === "bersama" || pemilik === profile().id;
  }
  function rebuildBank() {
    const base = baseUntukProfil();
    const seen = new Set(base.map(q => ING.norm(q.q)));
    const extra = [];
    for (const std of [...repoBank.soal.filter(milikProfil), ...sharedImport.soal, ...importStore.soal]) {
      const k = ING.norm(std.pertanyaan);
      if (!k || seen.has(k)) continue;
      seen.add(k); extra.push(toAppQ(std));
    }
    Q = [...base, ...extra];
    byId = Object.fromEntries(Q.map(q => [q.id, q]));
  }
  function sumberHtml(q) {
    const sm = q.sumber || SUMBER_BAWAAN;
    const tautan = sm.tautan ? ` · <a href="${esc(sm.tautan)}" target="_blank" rel="noopener">referensi</a>` : "";
    const tanda = q.kualitas && q.kualitas.length ? ` · <span class="chip warn">${esc(q.kualitas.join(", "))}</span>` : "";
    return `<p class="small muted" style="margin:8px 0 0">Sumber: <strong>${esc(sm.label)}</strong>${sm.berkas && sm.berkas !== sm.label ? ` (${esc(sm.berkas)})` : ""}${tautan}${tanda}</p>`;
  }
  const $app = document.getElementById("app");
  const LS_THEME = "liamCpnsTheme";
  const APP_VERSION = "v1.0.0";
  const PASS = { TWK: 65, TIU: 80, TKP: 166 };
  const CAT_LABEL = { TWK: "TWK · Wawasan Kebangsaan", TIU: "TIU · Intelegensia Umum", TKP: "TKP · Karakteristik Pribadi", SKB: "SKB · Substansi Jabatan" };

  const todayStr = (d = new Date()) => d.toISOString().slice(0, 10);
  const addDays = (dateStr, days) => { const d = new Date(dateStr + "T12:00:00"); d.setDate(d.getDate() + days); return todayStr(d); };
  const fmtDate = s => new Date(s + "T12:00:00").toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const shuffle = arr => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pct = (a, b) => b ? Math.round(a / b * 100) : 0;

  let state = load();
  function defaultState() {
    return {
      settings: { instansi: profile().instansi, target: "2027-02-02", minutes: 60, recall: true },
      stats: {}, sessions: [], studySeconds: 0, activeDays: [], checks: {}
    };
  }
  function load() {
    try { const s = JSON.parse(localStorage.getItem(LS)); if (s && s.settings) return Object.assign(defaultState(), s); } catch (e) {}
    return defaultState();
  }
  function save() { try { localStorage.setItem(LS, JSON.stringify(state)); } catch (e) {} }
  function stat(id) {
    if (!state.stats[id]) state.stats[id] = { seen: 0, correct: 0, wrong: 0, scoreSum: 0, interval: 0, due: null, last: null };
    return state.stats[id];
  }
  function markActive() { const t = todayStr(); if (!state.activeDays.includes(t)) state.activeDays.push(t); }
  function streak() {
    let n = 0, d = todayStr();
    if (!state.activeDays.includes(d)) d = addDays(d, -1);
    while (state.activeDays.includes(d)) { n++; d = addDays(d, -1); }
    return n;
  }
  function dueQuestions() {
    const t = todayStr();
    return Q.filter(q => { const s = state.stats[q.id]; return s && s.due && s.due <= t; });
  }
  function toast(msg) {
    const el = document.createElement("div"); el.className = "toast"; el.textContent = msg;
    document.body.appendChild(el); setTimeout(() => el.remove(), 3200);
  }

  /* ---------- tema Olympus / Asgard / Tartarus (keluarga LiamvTrade) ---------- */
  const THEMES = ["olympus", "asgard", "tartarus"];
  function applyTheme(t) {
    if (!THEMES.includes(t)) t = "olympus";
    document.documentElement.dataset.theme = t;
    document.querySelectorAll("[data-theme-pick]").forEach(b => b.classList.toggle("active", b.dataset.themePick === t));
    try { localStorage.setItem(LS_THEME, t); } catch (e) {}
  }
  let savedTheme = "olympus";
  try { savedTheme = localStorage.getItem(LS_THEME) || "olympus"; } catch (e) {}
  applyTheme(savedTheme);
  document.querySelectorAll("[data-theme-pick]").forEach(b =>
    b.addEventListener("click", () => applyTheme(b.dataset.themePick)));

  /* cincin navigasi bergerak ke tab aktif, ikon tetap di tempat */
  function moveDockRing() {
    const ring = document.getElementById("dockRing");
    const active = document.querySelector(".dock-btn.active");
    if (!ring || !active) return;
    ring.style.width = active.offsetWidth + "px";
    ring.style.transform = `translateX(${active.offsetLeft}px)`;
  }
  window.addEventListener("resize", moveDockRing);

  /* ---------- navigasi ---------- */
  let view = "home";
  document.querySelectorAll(".dock-btn").forEach(b => b.addEventListener("click", () => go(b.dataset.view)));
  function go(v) {
    view = v;
    try { localStorage.setItem("liamCpnsView:" + profiles.active, v); } catch (e) {}
    document.querySelectorAll(".dock-btn").forEach(b => b.classList.toggle("active", b.dataset.view === v));
    requestAnimationFrame(moveDockRing);
    stopTimer();
    ({ home: renderHome, materi: renderMateri, latihan: renderLatihan, cat: renderCat, progres: renderProgres, jadwal: renderJadwal, ingesti: renderIngesti, profil: renderProfil }[v] || renderHome)();
    window.scrollTo({ top: 0 });
  }

  /* ---------- sesi soal ---------- */
  let session = null, timerInt = null;
  function saveSession() { try { session ? localStorage.setItem(LS_SESSION, JSON.stringify(session)) : localStorage.removeItem(LS_SESSION); } catch (e) {} }
  function loadSession() { try { return JSON.parse(localStorage.getItem(LS_SESSION)); } catch (e) { return null; } }
  function stopTimer() { if (timerInt) { clearInterval(timerInt); timerInt = null; } }

  function pickQuestions(cat, count) {
    const pool = Q.filter(q => q.cat === cat);
    const scored = pool.map(q => {
      const s = state.stats[q.id];
      let w = Math.random() * 2;
      if (!s || !s.seen) w += 3;                       // utamakan soal baru
      else if (s.wrong > s.correct) w += 2.5;          // lalu soal sering salah
      if (s && s.due && s.due <= todayStr()) w += 4;   // dan yang jatuh tempo ulangan
      return { q, w };
    }).sort((a, b) => b.w - a.w);
    return scored.slice(0, Math.min(count, pool.length)).map(x => x.q);
  }
  function startSession(mode, questions, minutes, title) {
    session = {
      mode, title, startedAt: Date.now(),
      endsAt: minutes ? Date.now() + minutes * 60000 : null, durationMin: minutes || null,
      idx: 0, immediate: mode === "latihan" || mode === "ulangan" || mode === "campuran",
      items: questions.map(q => ({ qid: q.id, order: shuffle([0, 1, 2, 3, 4]), answer: null, flagged: false, revealed: !(state.settings.recall && (mode === "latihan" || mode === "ulangan" || mode === "campuran")), checked: false, recorded: false }))
    };
    saveSession(); renderSession(); window.scrollTo({ top: 0 });
  }
  function itemScore(item) {
    const q = byId[item.qid];
    if (item.answer === null) return 0;
    const chosen = item.order[item.answer];
    return q.cat === "TKP" ? q.scores[chosen] : (chosen === q.ans ? 5 : 0);
  }
  function recordItem(item) {
    if (item.recorded || item.answer === null) return;
    item.recorded = true;
    const q = byId[item.qid], s = stat(q.id), score = itemScore(item);
    s.seen++; s.scoreSum += score; s.last = todayStr();
    const good = q.cat === "TKP" ? score >= 4 : score === 5;
    const mid = q.cat === "TKP" && score === 3;
    if (good) { s.correct++; s.interval = s.interval ? Math.min(s.interval * 2 + 1, 30) : 3; }
    else if (mid) { s.interval = 2; }
    else { s.wrong++; s.interval = 1; }
    s.due = addDays(todayStr(), s.interval);
    markActive(); save();
  }
  function renderSession() {
    if (!session) return go("home");
    const item = session.items[session.idx], q = byId[item.qid];
    const answered = session.items.filter(i => i.answer !== null).length;
    const letters = ["A", "B", "C", "D", "E"];
    const showFeedback = session.immediate && item.checked;
    $app.innerHTML = `
      <div class="session-head">
        <div><span class="chip">${esc(session.title)}</span>
        <div class="small muted" style="margin-top:6px">Soal ${session.idx + 1} dari ${session.items.length} · terjawab ${answered}</div></div>
        ${session.endsAt ? `<div class="timer" id="timer">--:--</div>` : ""}
      </div>
      <div class="bar"><i style="width:${pct(session.idx + 1, session.items.length)}%"></i></div>
      <div class="qcard">
        <span class="chip">${esc(CAT_LABEL[q.cat])}</span> <span class="chip warn">${esc(q.topic)}</span>${sumberHtml(q)}
        <div class="qtext">${esc(q.q)}</div>
        ${!item.revealed ? `
          <p class="muted">Active recall: jawab dulu dalam hati (atau ucapkan), baru tampilkan pilihan. Cara ini jauh lebih melekat daripada langsung membaca opsi.</p>
          <button class="btn" id="revealBtn"><svg><use href="#i-eye"/></svg> Saya sudah menjawab, tampilkan pilihan</button>`
        : `<div class="opts">${item.order.map((orig, pos) => {
            let cls = "opt";
            if (item.answer === pos) cls += " selected";
            if (showFeedback) {
              if (q.cat === "TKP") { if (q.scores[orig] === 5) cls += " correct"; else if (item.answer === pos) cls += " wrong"; }
              else { if (orig === q.ans) cls += " correct"; else if (item.answer === pos) cls += " wrong"; }
            }
            return `<button class="${cls}" data-opt="${pos}" ${showFeedback ? "disabled" : ""}>
              <span class="letter">${letters[pos]}</span><span>${esc(q.opts[orig])}</span>
              ${showFeedback && q.cat === "TKP" ? `<span class="score">${q.scores[orig]} poin</span>` : ""}
            </button>`;
          }).join("")}</div>`}
        ${showFeedback ? feedbackHtml(item) : ""}
      </div>
      <div class="btn-row">
        <button class="btn ghost" id="prevBtn" ${session.idx === 0 ? "disabled" : ""}>Sebelumnya</button>
        <button class="btn secondary" id="flagBtn"><svg><use href="#i-flag"/></svg> ${item.flagged ? "Hapus tanda" : "Tandai ragu"}</button>
        ${session.immediate && !item.checked
          ? `<button class="btn" id="checkBtn" ${item.answer === null ? "disabled" : ""}>Periksa jawaban</button>`
          : session.idx < session.items.length - 1
            ? `<button class="btn" id="nextBtn">Berikutnya</button>`
            : `<button class="btn" id="finishBtn">Selesai &amp; lihat hasil</button>`}
      </div>
      ${!session.immediate ? `<div class="btn-row"><button class="btn secondary" id="finishBtn2">Kumpulkan sekarang (${answered}/${session.items.length} terjawab)</button></div>` : ""}
      <h3>Peta soal</h3>
      <div class="navgrid">${session.items.map((it, i) =>
        `<button data-nav="${i}" class="${it.answer !== null ? "answered" : ""} ${i === session.idx ? "current" : ""} ${it.flagged ? "flagged" : ""}" aria-label="Soal ${i + 1}">${i + 1}</button>`).join("")}</div>
      <p class="small muted">Titik merah = ditandai ragu. Progres sesi tersimpan otomatis; kamu bisa menutup aplikasi dan melanjutkannya nanti.</p>
      <div class="btn-row">
        <button class="btn ghost" id="restartBtn">Restart sesi ini</button>
        <button class="btn ghost" id="quitBtn">Keluar sesi</button>
      </div>`;

    const reveal = document.getElementById("revealBtn");
    if (reveal) reveal.onclick = () => { item.revealed = true; saveSession(); renderSession(); };
    $app.querySelectorAll("[data-opt]").forEach(b => b.onclick = () => { item.answer = Number(b.dataset.opt); saveSession(); renderSession(); });
    $app.querySelectorAll("[data-nav]").forEach(b => b.onclick = () => { session.idx = Number(b.dataset.nav); saveSession(); renderSession(); });
    const prev = document.getElementById("prevBtn"); if (prev) prev.onclick = () => { session.idx--; saveSession(); renderSession(); };
    const next = document.getElementById("nextBtn"); if (next) next.onclick = () => { session.idx++; saveSession(); renderSession(); };
    document.getElementById("flagBtn").onclick = () => { item.flagged = !item.flagged; saveSession(); renderSession(); };
    const check = document.getElementById("checkBtn");
    if (check) check.onclick = () => { item.checked = true; recordItem(item); saveSession(); renderSession(); };
    const fin = document.getElementById("finishBtn"); if (fin) fin.onclick = finishSession;
    const fin2 = document.getElementById("finishBtn2");
    if (fin2) fin2.onclick = () => {
      const kosong = session.items.length - answered;
      if (kosong > 0 && !confirm(`Masih ada ${kosong} soal kosong (nilai 0). Tetap kumpulkan?`)) return;
      finishSession();
    };
    document.getElementById("restartBtn").onclick = () => {
      if (!confirm("Restart sesi ini dari soal pertama? Jawaban di sesi ini dihapus, progres belajar keseluruhan tetap tersimpan.")) return;
      const menit = session.durationMin || (session.endsAt ? Math.round((session.endsAt - session.startedAt) / 60000) : null);
      session.startedAt = Date.now();
      session.endsAt = menit ? Date.now() + menit * 60000 : null;
      session.idx = 0;
      session.items.forEach(it => { it.order = shuffle([0,1,2,3,4]); it.answer = null; it.flagged = false; it.checked = false; it.recorded = false;
        it.revealed = !(state.settings.recall && session.immediate); });
      saveSession(); renderSession(); window.scrollTo({ top: 0 });
      toast("Sesi di-restart dari awal.");
    };
    document.getElementById("quitBtn").onclick = () => {
      if (!confirm("Keluar dari sesi ini? Sesi tetap tersimpan dan bisa dilanjutkan dari beranda.")) return;
      go("home");
    };
    startTimer();
  }
  function feedbackHtml(item) {
    const q = byId[item.qid], score = itemScore(item);
    const chosen = item.order[item.answer];
    let cls = "bad", head = "";
    if (q.cat === "TKP") {
      cls = score === 5 ? "good" : score >= 3 ? "mid" : "bad";
      head = score === 5 ? "Pilihan terbaik (5 poin)." : `Pilihanmu bernilai ${score} poin. Pilihan terbaik bernilai 5 poin.`;
    } else {
      cls = score === 5 ? "good" : "bad";
      head = score === 5 ? "Benar (5 poin)." : `Kurang tepat. Jawaban benar: ${esc(q.opts[q.ans])}`;
    }
    return `<div class="feedback ${cls}"><strong>${head}</strong><p style="margin:6px 0 0">${esc(q.exp)}</p>
      ${sumberHtml(q)}<p class="small muted" style="margin:8px 0 0">${score >= 4 ? "Soal ini akan diulang beberapa hari lagi agar makin melekat." : "Soal ini masuk antrean ulangan besok (spaced repetition)."}</p></div>`;
  }
  function startTimer() {
    stopTimer();
    if (!session || !session.endsAt) return;
    const tick = () => {
      const el = document.getElementById("timer");
      if (!el || !session) return stopTimer();
      const left = Math.max(0, session.endsAt - Date.now());
      const m = Math.floor(left / 60000), s = Math.floor(left % 60000 / 1000);
      el.textContent = `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
      el.classList.toggle("danger", left < 5 * 60000);
      if (left <= 0) { stopTimer(); toast("Waktu habis. Jawaban dikumpulkan otomatis."); finishSession(); }
    };
    tick(); timerInt = setInterval(tick, 500);
  }
  function finishSession() {
    if (!session) return;
    stopTimer();
    session.items.forEach(recordItem);
    const elapsed = Math.round((Date.now() - session.startedAt) / 1000);
    state.studySeconds += Math.min(elapsed, 3 * 3600);
    const per = {};
    session.items.forEach(it => {
      const q = byId[it.qid];
      per[q.cat] = per[q.cat] || { n: 0, score: 0, max: 0, correct: 0 };
      per[q.cat].n++; per[q.cat].score += itemScore(it); per[q.cat].max += 5;
      if (itemScore(it) >= 4) per[q.cat].correct++;
    });
    const total = Object.values(per).reduce((s, x) => s + x.score, 0);
    const max = Object.values(per).reduce((s, x) => s + x.max, 0);
    const result = { mode: session.mode, title: session.title, date: new Date().toISOString(), total, max, per, seconds: elapsed,
      items: session.items.map(it => ({ qid: it.qid, order: it.order, answer: it.answer })) };
    state.sessions.unshift(result); state.sessions = state.sessions.slice(0, 60);
    markActive(); save();
    session = null; saveSession();
    renderResult(result);
  }
  function renderResult(r) {
    const isFullSkd = r.mode === "cat-skd";
    const rows = Object.entries(r.per).map(([cat, x]) => {
      const pass = isFullSkd && PASS[cat] !== undefined
        ? (x.score >= PASS[cat] ? `<span class="chip good">Lolos ambang ${PASS[cat]}</span>` : `<span class="chip bad">Di bawah ambang ${PASS[cat]}</span>`) : "";
      return `<tr><td><strong>${cat}</strong><div class="small muted">${x.n} soal</div></td>
        <td><strong>${x.score}</strong> / ${x.max}</td><td>${pct(x.score, x.max)}%</td><td>${pass}</td></tr>`;
    }).join("");
    const allPass = isFullSkd && ["TWK", "TIU", "TKP"].every(c => r.per[c] && r.per[c].score >= PASS[c]);
    const wrongIds = r.items.filter(it => { const q = byId[it.qid]; return it.answer === null || (q.cat === "TKP" ? q.scores[it.order[it.answer]] <= 3 : it.order[it.answer] !== q.ans); }).map(it => it.qid);
    $app.innerHTML = `
      <span class="chip">${esc(r.title)}</span>
      <h1>Skor kamu: ${r.total} <span class="muted" style="font-size:18px">/ ${r.max}</span></h1>
      <p class="muted">Waktu pengerjaan ${Math.floor(r.seconds / 60)} menit ${r.seconds % 60} detik.
      ${isFullSkd ? (allPass ? "Ketiga subtes melewati nilai ambang batas kebutuhan umum. Pertahankan dan naikkan marginnya, karena yang lolos SKB hanya peringkat terbaik maksimal 3 kali formasi." : "Ada subtes yang belum melewati ambang batas. Fokuskan latihan berikutnya ke subtes itu dan soal-soal yang salah di bawah.") : ""}</p>
      <div class="card" style="padding:6px 16px"><table><tr><th>Subtes</th><th>Skor</th><th>Capaian</th><th>Ambang</th></tr>${rows}</table></div>
      <div class="btn-row">
        ${wrongIds.length ? `<button class="btn" id="retryWrong">Ulangi ${wrongIds.length} soal yang belum tepat</button>` : ""}
        <button class="btn secondary" id="toHome">Ke beranda</button>
        <button class="btn ghost" id="toProgres">Lihat progres</button>
      </div>
      <h2>Pembahasan semua soal</h2>
      ${r.items.map((it, i) => {
        const q = byId[it.qid];
        const chosen = it.answer === null ? null : it.order[it.answer];
        const score = chosen === null ? 0 : (q.cat === "TKP" ? q.scores[chosen] : (chosen === q.ans ? 5 : 0));
        return `<details class="card" style="margin:10px 0"><summary>${i + 1}. [${q.cat} · ${esc(q.topic)}] ${score} poin ${score >= 4 ? "· tepat" : "· perlu diulang"}</summary>
          <div class="body"><p><strong>${esc(q.q)}</strong></p>
          <p class="small">Jawabanmu: ${chosen === null ? "<em>kosong</em>" : esc(q.opts[chosen])}<br>
          ${q.cat === "TKP" ? `Pilihan terbaik: ${esc(q.opts[q.ans])}` : `Jawaban benar: ${esc(q.opts[q.ans])}`}</p>
          <p>${esc(q.exp)}</p>${sumberHtml(q)}</div></details>`;
      }).join("")}`;
    const rw = document.getElementById("retryWrong");
    if (rw) rw.onclick = () => startSession("ulangan", shuffle(wrongIds.map(id => byId[id])), null, "Ulangan soal belum tepat");
    document.getElementById("toHome").onclick = () => go("home");
    document.getElementById("toProgres").onclick = () => go("progres");
    window.scrollTo({ top: 0 });
  }

  /* ---------- beranda ---------- */
  function totals() {
    let seen = 0, correct = 0, score = 0;
    Object.values(state.stats).forEach(s => { seen += s.seen; correct += s.correct; score += s.scoreSum; });
    return { seen, correct, score, acc: seen ? Math.round(score / (seen * 5) * 100) : 0 };
  }
  function renderHome() {
    const t = totals(), due = dueQuestions().length;
    const target = state.settings.target;
    const days = Math.max(0, Math.round((new Date(target + "T12:00:00") - new Date(todayStr() + "T12:00:00")) / 86400000));
    const saved = loadSession();
    const switcher = `<div class="card" style="margin:12px 0"><div class="small muted" style="margin-bottom:8px">Pengguna aktif — ketuk untuk ganti, data tiap orang terpisah dan tersimpan otomatis di HP ini:</div>
      <div class="btn-row">${profiles.list.map(p =>
        `<button class="btn ${p.id === profile().id ? "" : "ghost"}" data-switch-home="${esc(p.id)}">${esc(p.nama)}${p.id === profile().id ? " · aktif" : ""}</button>`).join("")}
      </div></div>`;
    const lastSkd = state.sessions.find(s => s.mode === "cat-skd");
    $app.innerHTML = `
      <section class="hero">
        <div class="hero-art" aria-hidden="true">${templeSvg()}</div>
        <div class="kicker">Olympus Forge · xliamvr</div>
        ${profile().id === "liam"
          ? `<h1>Halo, Ilham. Jalurmu sudah terkunci: Pengadministrasi Perkantoran, Kementerian Hukum.</h1>
             <p>Pendaftaranmu tercatat 18 Desember 2026 (kebutuhan Umum). Sekarang tugas kita satu: membuat SKD Februari nanti bukan sekadar lolos ambang, tetapi masuk peringkat terbaik maksimal 3 kali formasi agar lanjut ke SKB.</p>`
          : `<h1>Halo, ${esc(profile().nama)}. ${profile().formasi === "Belum ditentukan" ? "Formasimu belum ditentukan — SKD-nya sama untuk semua formasi, jadi mulai dari sini dulu." : `Jalurmu: ${esc(profile().formasi)}, ${esc(profile().instansi)}.`}</h1>
             <p>Progres, soal, dan materimu terpisah dari pengguna lain. ${profile().formasi === "Belum ditentukan" ? "Begitu formasimu jelas, lengkapi di tombol nama di atas, lalu kirim materi SKB-mu lewat tab Ingesti atau ke Liam." : "Target kita: SKD bukan sekadar lolos ambang, tetapi masuk peringkat terbaik maksimal 3 kali formasi agar lanjut ke SKB."}</p>`}
        <div class="countdown">
          <div><b>${days}</b><span>hari ke target SKD</span></div>
          <div><b>${due}</b><span>ulangan jatuh tempo</span></div>
          <div><b>${streak()}</b><span>hari beruntun</span></div>
          <div><b>${t.seen}</b><span>soal dikerjakan</span></div>
        </div>
        <p class="small muted">Target latihan: ${fmtDate(target)} (awal jendela SKD 2–21 Februari 2027). Jadwal ujian pastimu mengikuti pengumuman peserta, waktu, dan tempat dari instansi.</p>
        <div class="btn-row">
          <button class="btn" id="ctaDue"><svg><use href="#i-repeat"/></svg> ${due ? `Kerjakan ${due} ulangan hari ini` : "Mulai latihan campuran"}</button>
          <button class="btn secondary" id="ctaCat"><svg><use href="#i-clock"/></svg> Simulasi CAT SKD</button>
        </div>
        ${saved ? `<div class="feedback mid"><strong>Ada sesi belum selesai:</strong> ${esc(saved.title)} (${saved.items.filter(i => i.answer !== null).length}/${saved.items.length} terjawab).
          <div class="btn-row"><button class="btn" id="resumeBtn">Lanjutkan sesi</button><button class="btn ghost" id="dropBtn">Buang sesi</button></div></div>` : ""}
      </section>
      ${switcher}
      ${sharedImport.soal.length ? "" : `<div class="card" style="margin:12px 0">
        <h3 style="margin-top:0">Bank soal tambahan belum aktif di HP ini</h3>
        <p class="small muted" style="margin:6px 0">Satu ketuk saja: pilih file bank yang dikirim Liam, sisanya otomatis. Setelah aktif, 3.656 soal SKD tambahan muncul di profil Ilham dan Fikri.</p>
        <input type="file" id="bankFile" accept=".json" hidden>
        <div class="btn-row"><button class="btn" id="bankPick"><svg><use href="#i-upload"/></svg> Aktifkan bank soal tambahan</button></div>
        <p class="small muted" id="bankStatus"></p></div>`}

      <h2>Peta perangmu</h2>
      <div class="card" style="padding:6px 16px"><table>
        <tr><th>Tahap</th><th>Format resmi</th><th>Bobot</th></tr>
        <tr><td><strong>SKD</strong><div class="small muted">2–21 Feb 2027 · CAT BKN</div></td>
            <td>110 soal · 100 menit<br>TWK 30 · TIU 35 · TKP 45</td><td>40% nilai akhir</td></tr>
        <tr><td><strong>SKB Kementerian Hukum</strong><div class="small muted">30 Mar–6 Apr 2027 · CAT BKN</div></td>
            <td>100 soal substansi jabatan · 90 menit<br>Benar 5, salah/kosong 0, maks 500</td><td>60% nilai akhir</td></tr>
      </table>
      <p class="small muted">Ambang SKD kebutuhan umum: TWK ≥ 65, TIU ≥ 80, TKP ≥ 166. TWK/TIU benar 5, salah/kosong 0. TKP tiap pilihan bernilai 1–5. Lolos ke SKB hanya peringkat terbaik maksimal 3 kali jumlah formasi, jadi target kita bukan pas ambang, melainkan margin aman di atasnya.</p></div>

      <div class="grid">
        <div class="card"><div class="num">${t.acc}%</div><div class="lbl">Capaian skor rata-rata semua latihan</div></div>
        <div class="card"><div class="num">${Math.floor(state.studySeconds / 60)} mnt</div><div class="lbl">Total waktu latihan &amp; simulasi</div></div>
        <div class="card"><div class="num">${lastSkd ? lastSkd.total : "—"}</div><div class="lbl">Skor CAT SKD penuh terakhir ${lastSkd ? "/ 550" : "(belum pernah)"}</div></div>
        <div class="card"><div class="num">${Q.length}</div><div class="lbl">Bank soal + pembahasan, semua bersumber</div></div>
      </div>

      <h2>Sistem belajarnya</h2>
      <div class="card">
        <ul class="tight">
          <li><strong>Active recall:</strong> jawab dulu sebelum pilihan/pembahasan dibuka. Mengingat aktif terbukti jauh lebih melekat daripada membaca ulang.</li>
          <li><strong>Spaced repetition:</strong> soal salah diulang besok, soal benar diulang dengan jeda memanjang. Antreannya otomatis di tombol ulangan.</li>
          <li><strong>Interleaving:</strong> latihan campuran mengacak TWK, TIU, TKP, dan SKB agar otakmu berlatih membedakan jenis soal, seperti di CAT asli.</li>
          <li><strong>Simulasi CAT:</strong> 110 soal, 100 menit, penilaian dan ambang persis format resmi 2026.</li>
        </ul>
        <div class="btn-row">
          <button class="btn secondary" id="toJadwal"><svg><use href="#i-cal"/></svg> Jadwal belajar otomatis</button>
          <button class="btn ghost" id="toMateri">Baca materi ringkas</button>
        </div>
      </div>
      <p class="small muted" style="text-align:center;margin-top:18px">Liam CPNS ${APP_VERSION} · xliamvr · Olympus Forge<br>Soal latihan orisinal sesuai kisi-kisi, bukan soal resmi BKN.</p>`;
    $app.querySelectorAll("[data-switch-home]").forEach(b => b.onclick = () => switchProfile(b.dataset.switchHome));
    const bankPick = document.getElementById("bankPick");
    if (bankPick) {
      const bankFile = document.getElementById("bankFile");
      bankPick.onclick = () => bankFile.click();
      bankFile.onchange = async () => {
        const files = [...bankFile.files]; if (!files.length) return;
        const status = document.getElementById("bankStatus");
        status.textContent = "Memproses, tunggu sebentar…";
        const laps = await processFiles(files, { label: "JadiASN", asal: "Bank bersama Ilham & Fikri", pemilik: "bersama" }, status);
        const total = laps.reduce((a, l) => a + l.masuk, 0);
        toast(total ? total + " soal tambahan aktif di kedua profil." : "File tidak terbaca. Pastikan file bank dari Liam.");
        renderHome();
      };
    }
    document.getElementById("ctaDue").onclick = () => due ? startUlangan() : startCampuran(20);
    document.getElementById("ctaCat").onclick = () => go("cat");
    document.getElementById("toJadwal").onclick = () => go("jadwal");
    document.getElementById("toMateri").onclick = () => go("materi");
    const rb = document.getElementById("resumeBtn");
    if (rb) rb.onclick = () => { session = saved; renderSession(); };
    const db = document.getElementById("dropBtn");
    if (db) db.onclick = () => { session = null; saveSession(); renderHome(); };
  }
  function templeSvg() {
    return `<svg viewBox="0 0 320 190" role="img" aria-label="Istana Olympus">
      <path d="M160 18 L292 74 H28 Z" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/>
      <circle cx="160" cy="52" r="13" fill="none" stroke="currentColor" stroke-width="4"/>
      ${[52, 96, 140, 184, 228].map(x => `<path d="M${x} 86 V156 M${x - 12} 86 H${x + 12} M${x - 12} 156 H${x + 12}" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>`).join("")}
      <path d="M28 168 H292 M16 182 H304" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>
    </svg>`;
  }

  /* ---------- latihan ---------- */
  let latihanCat = "TWK", latihanCount = 10;
  function renderLatihan() {
    const due = dueQuestions().length;
    $app.innerHTML = `
      <span class="chip">Latihan terarah</span>
      <h1>Latihan per kategori</h1>
      <p class="muted">Pembahasan langsung muncul setelah kamu memeriksa jawaban. Soal baru dan soal yang sering salah diprioritaskan otomatis.</p>
      <div class="card">
        <h3 style="margin-top:0">Kategori</h3>
        <div class="seg" id="catSeg">${["TWK", "TIU", "TKP", "SKB"].map(c =>
          `<button data-cat="${c}" class="${latihanCat === c ? "active" : ""}">${c} · ${Q.filter(q => q.cat === c).length} soal</button>`).join("")}</div>
        <h3>Jumlah soal</h3>
        <div class="seg" id="countSeg">${[10, 20, 30].map(n =>
          `<button data-count="${n}" class="${latihanCount === n ? "active" : ""}">${n} soal</button>`).join("")}</div>
        <label class="checkline" style="border:0"><input type="checkbox" id="recallToggle" ${state.settings.recall ? "checked" : ""}>
          <span><strong>Mode active recall</strong><br><span class="small muted">Pilihan jawaban disembunyikan sampai kamu menjawab dalam hati. Sangat disarankan.</span></span></label>
        <div class="btn-row"><button class="btn" id="startLatihan">Mulai latihan ${latihanCat}</button></div>
      </div>
      <div class="grid">
        <div class="card"><h3 style="margin-top:0">Ulangan terjadwal</h3>
          <p class="small muted">${due ? `${due} soal jatuh tempo hari ini. Ini antrean spaced repetition-mu.` : "Belum ada soal jatuh tempo. Selesaikan latihan dulu, antrean ulangan terbentuk otomatis."}</p>
          <button class="btn secondary" id="startUlangan" ${due ? "" : "disabled"}>Kerjakan ulangan</button></div>
        <div class="card"><h3 style="margin-top:0">Campuran interleaving</h3>
          <p class="small muted">20 soal acak TWK + TIU + TKP + SKB. Melatih kecepatan berpindah jenis soal seperti CAT asli.</p>
          <button class="btn secondary" id="startCampuran">Mulai campuran 20 soal</button></div>
      </div>`;
    $app.querySelectorAll("#catSeg button").forEach(b => b.onclick = () => { latihanCat = b.dataset.cat; renderLatihan(); });
    $app.querySelectorAll("#countSeg button").forEach(b => b.onclick = () => { latihanCount = Number(b.dataset.count); renderLatihan(); });
    document.getElementById("recallToggle").onchange = e => { state.settings.recall = e.target.checked; save(); };
    document.getElementById("startLatihan").onclick = () =>
      startSession("latihan", pickQuestions(latihanCat, latihanCount), null, `Latihan ${latihanCat}`);
    const su = document.getElementById("startUlangan"); if (su) su.onclick = startUlangan;
    document.getElementById("startCampuran").onclick = () => startCampuran(20);
  }
  function startUlangan() {
    const due = dueQuestions();
    const weak = Q.filter(q => { const s = state.stats[q.id]; return s && s.wrong > s.correct && !due.includes(q); });
    const list = shuffle([...due, ...shuffle(weak)]).slice(0, 20);
    if (!list.length) return toast("Belum ada antrean ulangan.");
    startSession("ulangan", list, null, "Ulangan spaced repetition");
  }
  function startCampuran(n) {
    const per = Math.ceil(n / 4);
    const list = shuffle(["TWK", "TIU", "TKP", "SKB"].flatMap(c => pickQuestions(c, per))).slice(0, n);
    startSession("campuran", list, null, "Latihan campuran");
  }

  /* ---------- CAT ---------- */
  function renderCat() {
    $app.innerHTML = `
      <span class="chip">Simulasi CAT BKN</span>
      <h1>Simulasi waktu nyata</h1>
      <p class="muted">Tanpa pembahasan di tengah jalan, persis ujian asli. Tandai soal ragu, lompat lewat peta soal, dan kumpulkan sebelum waktu habis. Rata-rata hanya ±54 detik per soal SKD, jadi strategi melewati soal sulit itu wajib.</p>
      <div class="card">
        <h3 style="margin-top:0">CAT SKD penuh</h3>
        <p class="small muted">110 soal (TWK 30 · TIU 35 · TKP 45) · 100 menit · skor maks 550 · ambang TWK 65, TIU 80, TKP 166.</p>
        <button class="btn" id="catFull">Mulai CAT SKD penuh</button>
        <p class="small muted" style="margin:12px 0 6px">Tryout bimbel sering memakai 90 menit untuk 110 soal yang sama — lebih ketat dari ujian resmi. Mode ini melatih kecepatan ekstra; kalau lolos ambang di 90 menit, 100 menit resmi terasa longgar.</p>
        <button class="btn secondary" id="catTO">Mulai TO ketat 90 menit</button>
      </div>
      <div class="grid">
        <div class="card"><h3 style="margin-top:0">CAT SKD mini</h3>
          <p class="small muted">30 soal (10 per subtes) · 27 menit. Untuk hari sibuk, menjaga ritme dan kecepatan.</p>
          <button class="btn secondary" id="catMini">Mulai CAT mini</button></div>
        <div class="card"><h3 style="margin-top:0">CAT SKB ${esc(profile().formasi === "Belum ditentukan" ? "substansi jabatan" : profile().formasi)}</h3>
          ${Q.some(q => q.cat === "SKB")
            ? `<p class="small muted">Latihan 30 soal substansi jabatan · 27 menit${profile().id === "liam" ? ", diskalakan dari format resmi Kementerian Hukum 100 soal · 90 menit" : ""}.</p>
               <button class="btn secondary" id="catSkb">Mulai CAT SKB</button>`
            : `<p class="small muted">Belum ada soal SKB untuk profil ini. SKB tiap formasi berbeda — kirim materi formasimu lewat tab Ingesti atau ke Liam, nanti soal SKB-mu masuk terpisah di sini.</p>`}</div>
      </div>
      <div class="card"><h3 style="margin-top:0">Strategi 100 menit</h3>
        <ul class="tight">
          <li>Kerjakan yang mudah dulu di tiap subtes; tandai yang sulit dan kembali lagi.</li>
          <li>TIU numerik yang macet lebih dari 1 menit: tandai, lewati. Satu soal sama-sama 5 poin.</li>
          <li>TKP jangan sampai kosong: pilihan terburuk pun bernilai 1, kosong bernilai 0.</li>
          <li>Sisakan 5 menit terakhir untuk memeriksa soal kosong dan bertanda.</li>
        </ul></div>`;
    document.getElementById("catFull").onclick = () =>
      startSession("cat-skd", [...pickQuestions("TWK", 30), ...pickQuestions("TIU", 35), ...pickQuestions("TKP", 45)], 100, "CAT SKD penuh");
    document.getElementById("catMini").onclick = () =>
      startSession("cat-mini", [...pickQuestions("TWK", 10), ...pickQuestions("TIU", 10), ...pickQuestions("TKP", 10)], 27, "CAT SKD mini");
    document.getElementById("catTO").onclick = () =>
      startSession("cat-skd", [...pickQuestions("TWK", 30), ...pickQuestions("TIU", 35), ...pickQuestions("TKP", 45)], 90, "TO SKD ketat 90 menit");
    const catSkbBtn = document.getElementById("catSkb");
    if (catSkbBtn) catSkbBtn.onclick = () =>
      startSession("cat-skb", pickQuestions("SKB", 30), 27, "CAT SKB " + profile().formasi);
  }

  /* ---------- materi ---------- */
  const MATERI = [
    ["TWK · Tes Wawasan Kebangsaan (30 soal)", `
      <p><strong>Yang diuji (KepmenPANRB 674/2026):</strong> nasionalisme, integritas, bela negara, empat konsensus kebangsaan (Pancasila, UUD NRI 1945, NKRI, Bhinneka Tunggal Ika), dan Bahasa Indonesia.</p>
      <h3>Peta hafalan yang paling sering keluar</h3>
      <ul class="tight">
        <li><strong>Pancasila:</strong> bintang = sila 1, rantai = 2, beringin = 3, kepala banteng = 4, padi-kapas = 5. Soal skenario: cari kata kunci (adil = sila 2/5, musyawarah = 4, persatuan = 3).</li>
        <li><strong>UUD 1945:</strong> amendemen 4 kali (1999–2002). Pasal 1 bentuk negara, Pasal 7 masa jabatan presiden, Pasal 24 kekuasaan kehakiman, Pasal 28A–28J HAM, Pasal 29 agama, Pasal 30 hankam, Pasal 31 pendidikan, Pasal 33 perekonomian.</li>
        <li><strong>NKRI:</strong> urusan absolut pusat = luar negeri, pertahanan, keamanan, yustisi, moneter/fiskal, agama.</li>
        <li><strong>Bhinneka Tunggal Ika:</strong> dari Sutasoma karya Mpu Tantular.</li>
        <li><strong>Bela negara:</strong> 5 nilai dasar — cinta tanah air, kesadaran berbangsa-bernegara, setia Pancasila, rela berkorban, kemampuan awal bela negara.</li>
        <li><strong>Integritas:</strong> selaras pikiran-perkataan-perbuatan; tolak gratifikasi, laporkan kesalahan data, hindari konflik kepentingan.</li>
        <li><strong>Bahasa Indonesia:</strong> kata baku (apotek, izin, jadwal, nasihat, risiko, praktik, analisis), kalimat efektif, tanda baca perincian, singkatan a.n./u.b.</li>
      </ul>
      <p><strong>Jebakan:</strong> opsi yang terdengar patriotik tetapi primordial (mengutamakan daerah/kelompok) hampir selalu salah. ASN melayani semua warga tanpa diskriminasi.</p>`],
    ["TIU · Tes Intelegensia Umum (35 soal)", `
      <p><strong>Yang diuji:</strong> verbal (silogisme, penalaran induktif, analitis), numerik (berhitung, deret angka, perbandingan kuantitatif, soal cerita), figural (serial, analogi, penalaran matriks). Kisi-kisi 2026 menambahkan penalaran induktif dan matriks sebagai sub-materi tersendiri.</p>
      <h3>Teknik per jenis</h3>
      <ul class="tight">
        <li><strong>Silogisme:</strong> semua A adalah B, tidak berarti semua B adalah A. Modus tollens: jika P maka Q, tidak Q berarti tidak P.</li>
        <li><strong>Induktif:</strong> cari pola dari data, simpulkan dengan hati-hati (kata 'cenderung/kemungkinan' biasanya benar, 'pasti selalu' mencurigakan).</li>
        <li><strong>Analitis:</strong> tulis urutan/batasan di kertas coretan; untuk hari/tanggal pakai sisa bagi 7.</li>
        <li><strong>Deret:</strong> cek selisih tetap (aritmetika), kali tetap (geometri), selisih bertambah (kuadrat), atau dua pola berselang-seling.</li>
        <li><strong>Perbandingan:</strong> hitung nilai satu bagian dulu = total ÷ jumlah bagian.</li>
        <li><strong>Kerja bersama:</strong> jumlahkan kecepatan (1/a + 1/b), jangan jumlahkan waktu.</li>
        <li><strong>Figural:</strong> hitung jumlah bentuk, arah putaran, dan aturan baris/kolom matriks (tiap bentuk muncul sekali).</li>
      </ul>
      <p><strong>Manajemen waktu:</strong> TIU adalah pembunuh waktu. Soal numerik macet &gt;1 menit wajib ditandai dan dilewati.</p>`],
    ["TKP · Tes Karakteristik Pribadi (45 soal)", `
      <p><strong>Yang diuji:</strong> pelayanan publik, jejaring kerja, sosial budaya, adaptasi TIK, profesionalisme, anti radikalisme. Setiap pilihan bernilai 1–5, tidak ada yang benar-benar salah, dan kosong = 0. Target rata-rata minimal 3,7 poin per soal untuk mencapai 166.</p>
      <h3>Prinsip memilih jawaban 5 poin</h3>
      <ul class="tight">
        <li>Pilih tindakan paling <strong>aktif, solutif, dan melayani</strong>: mendampingi, menjelaskan, memberi kepastian, menindaklanjuti.</li>
        <li><strong>Tolak</strong> gratifikasi/pungli, hoaks, ujaran kebencian, dan paham anti-Pancasila; laporkan lewat jalur resmi.</li>
        <li><strong>Komunikasi dulu</strong> sebelum melapor ke atasan atau mengambil alih pekerjaan rekan.</li>
        <li>Jaga <strong>kerahasiaan dokumen/data</strong> dan keamanan akun (kata sandi unik + MFA, waspada phishing).</li>
        <li>Hormati <strong>keberagaman</strong> agama, budaya, dan difabel secara aktif, bukan sekadar tidak mengganggu.</li>
        <li>Opsi pasif ('diam', 'menunggu', 'membiarkan') hampir tidak pernah bernilai 5. Opsi menyalahkan orang lain hampir selalu bernilai rendah.</li>
      </ul>
      <p><strong>Jebakan:</strong> jawaban yang terasa 'baik hati' tetapi melanggar prosedur (mengabulkan diam-diam, mengubah tanggal surat) bernilai rendah. Yang dicari: baik <em>dan</em> sesuai aturan.</p>`],
    ["SKB · Pengadministrasi Perkantoran, Kementerian Hukum", `
      <p><strong>Format:</strong> SKB Kementerian Hukum hanya CAT substansi jabatan, 100 soal dalam 90 menit, benar 5, salah/kosong 0, maks 500, bobot 60% nilai akhir. Materi resmi disusun instansi dan tidak diterbitkan sebagai kisi-kisi publik tunggal, jadi materi di bawah disusun dari tugas jabatan dan peraturan yang mengaturnya. Ini peta belajar, bukan bocoran soal.</p>
      <h3>Ruang lingkup belajar</h3>
      <ul class="tight">
        <li><strong>Tata naskah dinas</strong> (Peraturan ANRI 5/2021): nota dinas, surat edaran, disposisi, berita acara, surat pengantar, tembusan, a.n./u.b., Plt./Plh., klasifikasi SR-R-T-B, alur surat masuk-keluar.</li>
        <li><strong>Kearsipan</strong> (UU 43/2009): arsip dinamis aktif/inaktif/vital/statis, pemberkasan, JRA, penyusutan (pemindahan, pemusnahan, penyerahan).</li>
        <li><strong>Pelayanan publik</strong> (UU 25/2009): asas, standar pelayanan, maklumat pelayanan, pengelolaan pengaduan.</li>
        <li><strong>Keterbukaan informasi</strong> (UU 14/2008): PPID, permohonan informasi 10 hari kerja + perpanjangan 7 hari kerja.</li>
        <li><strong>ASN</strong> (UU 20/2023, PP 94/2021): nilai dasar BerAKHLAK, kode etik, disiplin PNS.</li>
        <li><strong>SPBE &amp; aplikasi:</strong> SRIKANDI, tata naskah elektronik, spreadsheet (SUM, AVERAGE), mail merge, keamanan informasi.</li>
        <li><strong>Manajemen perkantoran:</strong> agenda pimpinan, notulen rapat, persediaan ATK, inventarisasi BMN.</li>
      </ul>
      <p><strong>Urutan prioritas:</strong> SKD dulu sampai Februari (gerbangnya), SKB menyusul intensif setelah pengumuman SKD awal Maret. Jadwal otomatis di aplikasi sudah mengatur fasenya.</p>`],
    ["Metode belajar yang dipakai aplikasi ini", `
      <ul class="tight">
        <li><strong>Active recall / practice testing</strong> dan <strong>spaced repetition</strong> adalah dua teknik berutilitas tertinggi dalam tinjauan Dunlosky dkk. (2013) dan meta-analisis sesudahnya. Membaca ulang dan menyorot teks termasuk yang terlemah.</li>
        <li><strong>Interleaving</strong> (mencampur jenis soal) berutilitas moderat dan sangat membantu untuk kategori yang mirip, seperti deret vs perbandingan atau skenario TKP.</li>
        <li><strong>Simulasi CAT</strong> melatih kecepatan, strategi melewati soal, dan ketahanan fokus 100 menit, yang tidak terlatih oleh latihan santai.</li>
        <li><strong>Tidur cukup</strong> sebelum hari ujian dan pada malam setelah belajar berat: konsolidasi memori terjadi saat tidur.</li>
      </ul>
      <p>Ritme harian yang disarankan: ulangan jatuh tempo dulu, lalu materi singkat, lalu latihan, dan akhiri dengan membaca pembahasan soal yang salah. Satu CAT penuh per minggu, naik menjadi dua kali per minggu menjelang Februari.</p>`],
    ["Sumber & atribusi", `
      <p><strong>Aturan dan jadwal seleksi (resmi):</strong></p>
      <ul class="tight">
        <li>KepmenPANRB Nomor 674 Tahun 2026 — mekanisme seleksi, materi SKD (TWK 30, TIU 35, TKP 45), penilaian, dan nilai ambang batas. Tercatat di <a href="https://jdih.menpan.go.id" target="_blank" rel="noopener">JDIH KemenPANRB</a>.</li>
        <li>Surat Kepala BKN Nomor 7758/B-KS.04.01/SD/K/2026 — jadwal seleksi CPNS 2026. <a href="https://www.bkn.go.id" target="_blank" rel="noopener">bkn.go.id</a></li>
        <li>Pengumuman CPNS Kementerian Hukum Nomor SEK.2-KP.02.01-326 (27 November 2026) — formasi dan ketentuan SKB Kementerian Hukum (hanya CAT). <a href="https://kemenkum.go.id" target="_blank" rel="noopener">kemenkum.go.id</a></li>
        <li><a href="https://sscasn.bkn.go.id" target="_blank" rel="noopener">Portal SSCASN BKN</a> — pendaftaran, kartu ujian, pengumuman resmi.</li>
      </ul>
      <p><strong>Materi SKB Pengadministrasi Perkantoran (peraturan yang mengatur tugas jabatan):</strong></p>
      <ul class="tight">
        <li>Peraturan ANRI Nomor 5 Tahun 2021 — tata naskah dinas.</li>
        <li>UU Nomor 43 Tahun 2009 — kearsipan.</li>
        <li>UU Nomor 25 Tahun 2009 — pelayanan publik.</li>
        <li>UU Nomor 14 Tahun 2008 — keterbukaan informasi publik.</li>
        <li>UU Nomor 20 Tahun 2023 — Aparatur Sipil Negara.</li>
        <li>PP Nomor 94 Tahun 2021 — disiplin PNS.</li>
        <li>SPBE dan aplikasi SRIKANDI — kearsipan dinamis terintegrasi.</li>
      </ul>
      <p class="small muted">Materi resmi SKB disusun instansi dan tidak diterbitkan sebagai kisi-kisi publik tunggal; peta belajar SKB di aplikasi ini disusun dari tugas jabatan dan peraturan di atas, bukan bocoran soal.</p>
      <p><strong>Bank soal:</strong> soal bawaan adalah soal <em>orisinal</em> yang disusun berdasarkan kisi-kisi dan regulasi resmi di atas — BKN tidak menerbitkan bank soal resminya, jadi tidak ada aplikasi yang bisa mengklaim soalnya soal resmi BKN. Setiap soal menampilkan dasar resminya (keputusan/undang-undang/peraturan yang menjadi acuan materinya) agar bisa dicek sendiri. Soal dari berkas yang diunggah pengguna mencantumkan nama berkas dan label sumber asalnya.</p>
      <p><strong>Metode belajar:</strong> active recall (practice testing) dan spaced repetition berdasarkan tinjauan Dunlosky dkk. (2013) di <em>Psychological Science in the Public Interest</em> dan meta-analisis sesudahnya; interleaving dari riset Rohrer dkk. Simulasi CAT meniru format resmi BKN.</p>
      <p class="small muted">Selalu cocokkan jadwal dan ketentuan akhir dengan pengumuman resmi instansi dan SSCASN. Aplikasi ini alat belajar pribadi, bukan kanal resmi pemerintah, dan tidak menjanjikan kelulusan.</p>`]
  ];
  function renderMateri() {
    $app.innerHTML = `<span class="chip">Materi ringkas</span><h1>Rangkuman per kategori</h1>
      <p class="muted">Baca singkat, lalu langsung uji dengan latihan. Membaca tanpa menguji diri adalah cara belajar paling lemah menurut riset.</p>
      ${MATERI.map(([title, body], i) => {
        if (i === 3 && !profile().skbBawaan) {
          title = "SKB · " + (profile().formasi === "Belum ditentukan" ? "formasi belum ditentukan" : profile().formasi);
          body = `<p>Materi SKB tiap formasi berbeda dan disusun instansi masing-masing. Profil ini belum punya materi SKB bawaan — begitu formasimu jelas, kirim materinya lewat tab Ingesti atau ke Liam, dan materi serta soal SKB-mu akan tampil terpisah di sini. Sambil menunggu, fokus SKD dulu: itu gerbangnya untuk semua formasi.</p>`;
        }
        return `<details class="card" style="margin:12px 0" ${i === 0 ? "open" : ""}>
        <summary>${esc(title)}</summary><div class="body">${body}
        ${i < 4 ? `<div class="btn-row"><button class="btn secondary" data-train="${["TWK", "TIU", "TKP", "SKB"][i]}">Latihan ${["TWK", "TIU", "TKP", "SKB"][i]} sekarang</button></div>` : ""}
        </div></details>`; }).join("")}
      ${(() => { const imp = [...repoBank.materi.filter(milikProfil), ...sharedImport.materi, ...importStore.materi]; return imp.length ? `<h2>Materi dari berkasmu</h2>` + imp.map(m =>
        `<details class="card" style="margin:12px 0"><summary>${esc(m.judul)}</summary><div class="body">
         <p style="white-space:pre-wrap">${esc(m.isi.slice(0, 6000))}</p>
         <p class="small muted">Sumber: <strong>${esc((m.sumber || {}).label || "-")}</strong>${(m.sumber || {}).berkas ? ` (${esc(m.sumber.berkas)})` : ""}</p>
         </div></details>`).join("") : ""; })()}`;
    $app.querySelectorAll("[data-train]").forEach(b => b.onclick = () =>
      startSession("latihan", pickQuestions(b.dataset.train, 10), null, `Latihan ${b.dataset.train}`));
  }

  /* ---------- jadwal ---------- */
  function phaseFor(daysLeft) {
    if (daysLeft > 35) return ["Fondasi", "Kuasai peta materi tiap subtes, bangun kebiasaan harian, dan kenali soal yang sering salah."];
    if (daysLeft > 14) return ["Penguatan", "Perbanyak interleaving dan ulangan, kejar topik terlemah, satu CAT penuh per minggu."];
    if (daysLeft > 7) return ["Simulasi", "Dua CAT penuh per minggu, bedah setiap kesalahan, latih strategi melewati soal sulit."];
    return ["Penajaman akhir", "CAT ringan, ulangan soal salah, jaga tidur dan kondisi. Jangan belajar materi baru di hari terakhir."];
  }
  function renderJadwal() {
    const s = state.settings;
    const days = Math.max(0, Math.round((new Date(s.target + "T12:00:00") - new Date(todayStr() + "T12:00:00")) / 86400000));
    const [phase, phaseDesc] = phaseFor(days);
    const m = s.minutes;
    const todayItems = [
      [`Ulangan spaced repetition (${Math.round(m * 0.25)} menit)`, "Kerjakan antrean jatuh tempo lebih dulu."],
      [`Materi ringkas satu subtes (${Math.round(m * 0.2)} menit)`, "Baca satu bagian materi, lalu tutup dan ingat kembali poinnya."],
      [`Latihan terarah (${Math.round(m * 0.35)} menit)`, "Fokus kategori/topik terlemah dari dashboard progres."],
      [`Campuran + bedah kesalahan (${Math.round(m * 0.2)} menit)`, "Soal campuran, lalu baca pembahasan yang salah sampai paham polanya."]
    ];
    const rotation = [
      ["Senin", "TWK + ulangan"], ["Selasa", "TIU numerik + ulangan"], ["Rabu", "TKP + ulangan"],
      ["Kamis", "TIU verbal/figural + ulangan"], ["Jumat", "Campuran interleaving"], ["Sabtu", "CAT penuh / mini + bedah hasil"],
      ["Minggu", "SKB perkantoran ringan + ulangan"]
    ];
    $app.innerHTML = `
      <span class="chip">Jadwal otomatis</span><h1>Rencana menuju SKD</h1>
      <div class="card">
        <label class="field">Target tanggal SKD
          <input type="date" id="targetDate" value="${s.target}"></label>
        <label class="field">Waktu belajar per hari (menit)
          <input type="number" id="minutesInput" min="15" max="480" step="5" value="${m}"></label>
        <p class="small muted">Bawaan target adalah 2 Februari 2027, awal jendela SKD. Ubah setelah jadwal ujian pastimu diumumkan instansi.</p>
        <button class="btn" id="savePlan">Simpan &amp; hitung ulang</button>
      </div>
      <div class="hero" style="margin-top:16px">
        <div class="kicker">Fase saat ini · ${days} hari lagi</div>
        <h1 style="font-size:22px">${phase}</h1><p>${phaseDesc}</p>
      </div>
      <h2>Rencana hari ini (${m} menit)</h2>
      <div class="card">${todayItems.map(([t, d], i) => {
        const id = todayStr() + "-" + i, done = !!state.checks[id];
        return `<label class="checkline ${done ? "done" : ""}"><input type="checkbox" data-check="${id}" ${done ? "checked" : ""}>
          <span><strong>${t}</strong><br><span class="small muted">${d}</span></span></label>`;
      }).join("")}</div>
      <h2>Rotasi mingguan</h2>
      <div class="card" style="padding:6px 16px"><table><tr><th>Hari</th><th>Fokus</th></tr>
      ${rotation.map(([d, f]) => `<tr><td><strong>${d}</strong></td><td>${f}</td></tr>`).join("")}</table>
      <p class="small muted">Setelah pengumuman hasil SKD (1–7 Maret 2027), rotasi berubah: SKB perkantoran menjadi fokus utama sampai CAT SKB 30 Maret–6 April 2027, dengan TWK/TIU/TKP cukup dijaga lewat ulangan.</p></div>
      <h2>Tanggal penting</h2>
      <div class="card" style="padding:6px 16px"><table>
        <tr><td>Pendaftaran</td><td>27 Nov–21 Des 2026 · <strong>sudah kamu selesaikan 18 Des</strong></td></tr>
        <tr><td>Pengumuman administrasi</td><td>5–8 Jan 2027</td></tr>
        <tr><td>Pelaksanaan SKD</td><td>2–21 Feb 2027</td></tr>
        <tr><td>Pengumuman hasil SKD</td><td>1–7 Mar 2027</td></tr>
        <tr><td>SKB CAT Kementerian Hukum</td><td>30 Mar–6 Apr 2027</td></tr>
        <tr><td>Pengumuman akhir</td><td>15–20 Apr 2027</td></tr>
      </table></div>`;
    document.getElementById("savePlan").onclick = () => {
      const d = document.getElementById("targetDate").value;
      const mins = Math.min(480, Math.max(15, Number(document.getElementById("minutesInput").value) || 60));
      if (d) state.settings.target = d;
      state.settings.minutes = mins; save(); toast("Jadwal diperbarui."); renderJadwal();
    };
    $app.querySelectorAll("[data-check]").forEach(c => c.onchange = () => {
      state.checks[c.dataset.check] = c.checked; if (c.checked) markActive(); save(); renderJadwal();
    });
  }

  /* ---------- progres ---------- */
  function renderProgres() {
    const t = totals();
    const perCat = ["TWK", "TIU", "TKP", "SKB"].map(cat => {
      let seen = 0, score = 0;
      Q.filter(q => q.cat === cat).forEach(q => { const s = state.stats[q.id]; if (s) { seen += s.seen; score += s.scoreSum; } });
      return { cat, seen, acc: seen ? Math.round(score / (seen * 5) * 100) : 0 };
    });
    const topicMap = {};
    Q.forEach(q => {
      const s = state.stats[q.id]; if (!s || !s.seen) return;
      const k = q.cat + " · " + q.topic;
      topicMap[k] = topicMap[k] || { seen: 0, score: 0 };
      topicMap[k].seen += s.seen; topicMap[k].score += s.scoreSum;
    });
    const weakTopics = Object.entries(topicMap).filter(([, v]) => v.seen >= 3)
      .map(([k, v]) => ({ k, acc: Math.round(v.score / (v.seen * 5) * 100), seen: v.seen }))
      .sort((a, b) => a.acc - b.acc).slice(0, 5);
    const frequentWrong = Q.map(q => ({ q, s: state.stats[q.id] }))
      .filter(x => x.s && x.s.wrong >= 2).sort((a, b) => b.s.wrong - a.s.wrong).slice(0, 8);
    $app.innerHTML = `
      <span class="chip">Dashboard progres</span><h1>Progres ${esc(profile().nama)}</h1>
      <div class="grid">
        <div class="card"><div class="num">${t.seen}</div><div class="lbl">Soal dikerjakan</div></div>
        <div class="card"><div class="num">${t.acc}%</div><div class="lbl">Capaian skor rata-rata</div></div>
        <div class="card"><div class="num">${Math.floor(state.studySeconds / 60)} mnt</div><div class="lbl">Waktu latihan &amp; simulasi</div></div>
        <div class="card"><div class="num">${streak()} hari</div><div class="lbl">Runtutan belajar</div></div>
      </div>
      <div class="card"><h3 style="margin-top:0">Capaian per kategori</h3>
        ${perCat.map(x => `<div class="rowline"><span><strong>${x.cat}</strong> <span class="small muted">${x.seen} soal</span></span><strong>${x.seen ? x.acc + "%" : "belum"}</strong></div>
          <div class="bar"><i style="width:${x.acc}%"></i></div>`).join("")}
        <p class="small muted">Patokan kasar: capaian 60% setara TWK 90, TIU 105, TKP 135 (TKP belum aman). Untuk TKP kejar capaian di atas 74% agar melewati 166.</p>
      </div>
      <h2>Topik terlemah</h2>
      <div class="card">${weakTopics.length ? weakTopics.map(x =>
        `<div class="rowline" style="padding:6px 0;border-bottom:1px solid var(--line)"><span>${esc(x.k)}</span><span class="chip ${x.acc < 60 ? "bad" : "warn"}">${x.acc}% · ${x.seen} soal</span></div>`).join("")
        : `<p class="muted">Belum cukup data. Kerjakan latihan beberapa sesi, topik terlemahmu muncul di sini.</p>`}</div>
      <h2>Soal yang sering salah</h2>
      <div class="card">${frequentWrong.length ? frequentWrong.map(({ q, s }) =>
        `<p style="margin:8px 0"><span class="chip bad">${s.wrong}× salah</span> <strong>[${q.cat}]</strong> ${esc(q.q.slice(0, 110))}${q.q.length > 110 ? "…" : ""}</p>`).join("")
        + `<div class="btn-row"><button class="btn" id="retryFrequent">Latih soal-soal ini</button></div>`
        : `<p class="muted">Belum ada soal yang salah dua kali atau lebih. Pertahankan.</p>`}</div>
      <h2>Riwayat sesi</h2>
      <div class="card" style="padding:6px 16px">${state.sessions.length ? `<table><tr><th>Tanggal</th><th>Sesi</th><th>Skor</th></tr>
        ${state.sessions.slice(0, 12).map(s => `<tr><td>${new Date(s.date).toLocaleDateString("id-ID", { day: "numeric", month: "short" })}</td>
          <td>${esc(s.title)}</td><td><strong>${s.total}</strong>/${s.max}</td></tr>`).join("")}</table>`
        : `<p class="muted">Belum ada sesi selesai.</p>`}</div>
      <h2>Data progres</h2>
      <div class="card"><p class="small muted">Progres tersimpan di perangkat ini. Ekspor berkala sebagai cadangan, terutama sebelum ganti HP atau membersihkan data browser.</p>
        <div class="btn-row">
          <button class="btn secondary" id="exportBtn">Ekspor progres</button>
          <button class="btn ghost" id="importBtn">Impor progres</button>
          <button class="btn ghost" id="resetBtn">Reset progres</button>
        </div>
        <input type="file" id="importFile" accept="application/json" hidden>
      </div>
      <p class="small muted" style="text-align:center">Liam CPNS ${APP_VERSION} · xliamvr · Olympus Forge</p>`;
    const rf = document.getElementById("retryFrequent");
    if (rf) rf.onclick = () => startSession("ulangan", shuffle(frequentWrong.map(x => x.q)), null, "Ulangan soal sering salah");
    document.getElementById("exportBtn").onclick = () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob); a.download = "liam-cpns-progres.json"; a.click();
      URL.revokeObjectURL(a.href);
    };
    const file = document.getElementById("importFile");
    document.getElementById("importBtn").onclick = () => file.click();
    file.onchange = () => {
      const f = file.files[0]; if (!f) return;
      f.text().then(txt => {
        const parsed = JSON.parse(txt);
        if (!parsed.settings || !parsed.stats) throw new Error("format");
        state = Object.assign(defaultState(), parsed); save(); toast("Progres berhasil diimpor."); renderProgres();
      }).catch(() => toast("File tidak valid."));
    };
    document.getElementById("resetBtn").onclick = () => {
      if (!confirm("Reset semua progres belajar? Tindakan ini tidak bisa dibatalkan.")) return;
      state = defaultState(); session = null; save(); saveSession(); toast("Progres direset."); renderProgres();
    };
  }

  /* ---------- ingesti berkas sumber milik owner ---------- */
  const CDN = {
    pdf: "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js",
    docx: "https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.6.0/mammoth.browser.min.js",
    xlsx: "https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js",
    zip: "https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js",
    ocr: "https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js"
  };
  const loadedLibs = {};
  function loadLib(key) {
    if (!loadedLibs[key]) loadedLibs[key] = new Promise((res, rej) => {
      const el = document.createElement("script");
      el.src = CDN[key]; el.onload = res;
      el.onerror = () => rej(new Error("Gagal memuat pustaka " + key + " (perlu internet untuk format ini)."));
      document.head.appendChild(el);
    });
    return loadedLibs[key];
  }
  const extOf = name => (name.split(".").pop() || "").toLowerCase();

  async function extractHasil(file, meta) {
    const ext = extOf(file.name);
    const m = { ...meta, berkas: meta.berkas || file.name, label: meta.label || file.name };
    if (["txt", "md", "markdown", "text"].includes(ext))
      return ING.parseText(await file.text(), m);
    if (["csv", "tsv"].includes(ext))
      return ING.parseCsv(await file.text(), m);
    if (ext === "json")
      return ING.parseJson(await file.text(), m);
    if (["html", "htm"].includes(ext)) {
      const doc = new DOMParser().parseFromString(await file.text(), "text/html");
      return ING.parseText(doc.body ? doc.body.innerText : "", m);
    }
    if (ext === "pdf") {
      await loadLib("pdf");
      window.pdfjsLib.GlobalWorkerOptions.workerSrc =
        "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
      const pdf = await window.pdfjsLib.getDocument({ data: await file.arrayBuffer() }).promise;
      let text = "";
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const tc = await page.getTextContent();
        text += tc.items.map(it => it.str).join("\n") + "\n";
      }
      return ING.parseText(text, m);
    }
    if (ext === "docx") {
      await loadLib("docx");
      const out = await window.mammoth.extractRawText({ arrayBuffer: await file.arrayBuffer() });
      return ING.parseText(out.value, m);
    }
    if (["xlsx", "xls"].includes(ext)) {
      await loadLib("xlsx");
      const wb = window.XLSX.read(await file.arrayBuffer());
      const agg = { soal: [], karantina: [], materi: [] };
      for (const name of wb.SheetNames) {
        const csv = window.XLSX.utils.sheet_to_csv(wb.Sheets[name]);
        const r = /pertanyaan|soal/i.test(csv.split("\n")[0]) ? ING.parseCsv(csv, m) : ING.parseText(csv.replace(/,/g, " "), m);
        agg.soal.push(...r.soal); agg.karantina.push(...r.karantina); agg.materi.push(...r.materi);
      }
      return agg;
    }
    if (ext === "zip") {
      await loadLib("zip");
      const zip = await window.JSZip.loadAsync(await file.arrayBuffer());
      const agg = { soal: [], karantina: [], materi: [] };
      const entries = Object.values(zip.files).filter(f => !f.dir).slice(0, 60);
      for (const entry of entries) {
        const blob = await entry.async("blob");
        const inner = new File([blob], entry.name.split("/").pop());
        try {
          const r = await extractHasil(inner, { ...meta, berkas: file.name + "/" + entry.name, label: meta.label || file.name });
          agg.soal.push(...r.soal); agg.karantina.push(...r.karantina); agg.materi.push(...r.materi);
        } catch (e) { /* berkas tak dikenal di dalam arsip dilewati */ }
      }
      return agg;
    }
    if (["png", "jpg", "jpeg", "webp"].includes(ext)) {
      toast("OCR gambar berjalan, ini bisa memakan waktu…");
      await loadLib("ocr");
      const out = await window.Tesseract.recognize(file, "ind+eng");
      return ING.parseText(out.data.text, m);
    }
    throw new Error("Format ." + ext + " belum didukung. Kirim ke Hephaestus untuk diproses dari sisi teknis.");
  }

  async function processFiles(files, meta, statusEl) {
    const laporanBaru = [];
    for (const file of files) {
      statusEl.textContent = "Memproses " + file.name + " …";
      try {
        const hasil = await extractHasil(file, meta);
        const gabung = ING.mergeBank(Q.map(q => ({ pertanyaan: q.q })), hasil.soal);
        for (const q of gabung.masuk)
          (q.pemilik === "bersama" ? sharedImport.soal : importStore.soal).push(q);
        saveShared();
        const materiKeys = new Set(importStore.materi.map(x => ING.norm(x.judul + x.isi.slice(0, 200))));
        for (const mt of hasil.materi || [])
          if (!materiKeys.has(ING.norm(mt.judul + mt.isi.slice(0, 200)))) importStore.materi.push(mt);
        const lap = ING.laporan(file.name, hasil, gabung);
        importStore.laporan.unshift(lap);
        laporanBaru.push(lap);
        rebuildBank();
      } catch (e) {
        const lap = { berkas: file.name, tanggal: new Date().toISOString(), masuk: 0, perKategori: {},
          duplikat: 0, karantina: 0, materi: 0, catatanKualitas: ["GAGAL: " + e.message] };
        importStore.laporan.unshift(lap);
        laporanBaru.push(lap);
      }
    }
    importStore.laporan = importStore.laporan.slice(0, 30);
    saveImport(); rebuildBank();
    return laporanBaru;
  }

  function renderIngesti() {
    const perKat = {};
    Q.forEach(q => { perKat[q.cat] = (perKat[q.cat] || 0) + 1; });
    const sumberImpor = {};
    [...sharedImport.soal, ...importStore.soal].forEach(q => { const b = q.sumber.berkas; sumberImpor[b] = (sumberImpor[b] || 0) + 1; });
    $app.innerHTML = `
      <span class="chip">Modul ingesti</span><h1>Tambah materi dari berkasmu</h1>
      <p class="muted">Unggah berkas materi milikmu sendiri — soal, kunci, pembahasan, dan materinya diekstrak, distandardisasi, dicek duplikatnya, lalu masuk bank soal <strong>dengan sumbernya selalu tampil</strong> di tiap soal. Atau kirim berkasnya ke Hephaestus di chat: diproses dari sisi teknis, di-push ke repo, dan web ini mengambilnya otomatis.</p>
      <div class="grid">
        <div class="card"><div class="num">${Q.length}</div><div class="lbl">Total bank soal (${Object.entries(perKat).map(([k, v]) => k + " " + v).join(" · ")})</div></div>
        <div class="card"><div class="num">${importStore.soal.length + sharedImport.soal.length + repoBank.soal.length}</div><div class="lbl">Soal hasil ingesti berkasmu</div></div>
      </div>
      <div class="card">
        <h3 style="margin-top:0">Unggah berkas</h3>
        <p class="small muted">Format: TXT, MD, CSV, JSON, HTML, PDF, DOCX, XLSX, ZIP, dan gambar (OCR). PDF/DOCX/XLSX/ZIP/OCR butuh internet saat pertama kali dipakai.</p>
        <label class="field">Kategori bawaan (bila berkas tidak menyebutnya)
          <select id="ingKat">
            <option value="">Otomatis dari isi berkas</option>
            <option value="TWK">TWK</option><option value="TIU">TIU</option>
            <option value="TKP">TKP</option><option value="SKB">SKB</option>
          </select></label>
        <label class="field">Label sumber (asal materi, tampil di tiap soal)
          <input id="ingLabel" type="text" placeholder="cth. Modul bimbel milikku / arsip pribadi"></label>
        <label class="field">Tautan referensi resmi (opsional)
          <input id="ingTautan" type="url" placeholder="https://…"></label>
        <input type="file" id="ingFiles" multiple
          accept=".txt,.md,.csv,.tsv,.json,.html,.htm,.pdf,.docx,.xlsx,.xls,.zip,.png,.jpg,.jpeg,.webp" hidden>
        <div class="btn-row"><button class="btn" id="ingPick"><svg><use href="#i-upload"/></svg> Pilih berkas &amp; proses</button></div>
        <p class="small muted" id="ingStatus"></p>
        <details><summary class="small">Contoh format teks yang paling rapi terbaca</summary>
        <pre class="small" style="white-space:pre-wrap">TWK
1. Pertanyaan soal di sini?
A. Pilihan pertama
B. Pilihan kedua
C. Pilihan ketiga
D. Pilihan keempat
E. Pilihan kelima
Kunci: B
Pembahasan: Alasan jawaban benar.</pre>
        <p class="small muted">CSV juga bisa: kolom kategori, pertanyaan, opsi_a…opsi_e, kunci, pembahasan, sumber. Soal tanpa kunci atau opsi tidak lengkap masuk karantina dan dilaporkan, tidak ikut latihan.</p></details>
      </div>
      ${importStore.laporan.length ? `<h2>Laporan ingesti terakhir</h2>` + importStore.laporan.slice(0, 5).map(l => `
        <div class="card" style="margin:10px 0">
          <strong>${esc(l.berkas)}</strong>
          <div class="small muted">${new Date(l.tanggal).toLocaleString("id-ID")}</div>
          <p class="small" style="margin:8px 0">Masuk <strong>${l.masuk} soal</strong>${Object.keys(l.perKategori).length ? " (" + Object.entries(l.perKategori).map(([k, v]) => k + " " + v).join(", ") + ")" : ""}
          · duplikat dilewati ${l.duplikat} · karantina ${l.karantina} · materi ${l.materi}</p>
          ${l.catatanKualitas.length ? `<details><summary class="small">Catatan kualitas (${l.catatanKualitas.length})</summary>
            <ul class="small">${l.catatanKualitas.map(c => `<li>${esc(c)}</li>`).join("")}</ul></details>` : `<p class="small muted">Tidak ada catatan kualitas.</p>`}
        </div>`).join("") : ""}
      ${Object.keys(sumberImpor).length ? `<h2>Soal impor di perangkat ini</h2><div class="card">` +
        Object.entries(sumberImpor).map(([berkas, n]) => `
          <div class="rowline" style="padding:6px 0;border-bottom:1px solid var(--line)">
            <span>${esc(berkas)} <span class="small muted">· ${n} soal</span></span>
            <button class="btn ghost" data-hapus-sumber="${esc(berkas)}">Hapus</button></div>`).join("") + `
        <div class="btn-row"><button class="btn secondary" id="ingExport">Ekspor bank impor (JSON standar)</button></div>
        <p class="small muted">Ekspor ini bisa kamu kirim ke Hephaestus untuk dimasukkan permanen ke repo, supaya soal yang sama muncul di semua perangkatmu.</p></div>` : ""}
      <p class="small muted" style="text-align:center">Liam CPNS ${APP_VERSION} · xliamvr · Olympus Forge</p>`;

    const fileInput = document.getElementById("ingFiles");
    document.getElementById("ingPick").onclick = () => fileInput.click();
    fileInput.onchange = async () => {
      const files = [...fileInput.files];
      if (!files.length) return;
      const meta = {
        kategori: document.getElementById("ingKat").value || undefined,
        label: document.getElementById("ingLabel").value.trim() || undefined,
        tautan: document.getElementById("ingTautan").value.trim() || undefined,
        asal: "Berkas milik " + profile().nama,
        pemilik: profile().id
      };
      const status = document.getElementById("ingStatus");
      const laps = await processFiles(files, meta, status);
      const total = laps.reduce((a, l) => a + l.masuk, 0);
      toast(total ? total + " soal baru masuk bank dengan sumbernya." : "Tidak ada soal baru yang masuk. Lihat laporan di bawah.");
      renderIngesti();
    };
    $app.querySelectorAll("[data-hapus-sumber]").forEach(b => b.onclick = () => {
      const berkas = b.dataset.hapusSumber;
      if (!confirm("Hapus semua soal impor dari " + berkas + " di perangkat ini?")) return;
      importStore.soal = importStore.soal.filter(q => q.sumber.berkas !== berkas);
      sharedImport.soal = sharedImport.soal.filter(q => q.sumber.berkas !== berkas);
      saveShared();
      importStore.materi = importStore.materi.filter(m => (m.sumber || {}).berkas !== berkas);
      saveImport(); rebuildBank(); renderIngesti();
    });
    const exp = document.getElementById("ingExport");
    if (exp) exp.onclick = () => {
      const blob = new Blob([JSON.stringify({ soal: [...sharedImport.soal, ...importStore.soal], materi: importStore.materi }, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob); a.download = "liam-cpns-bank-impor.json"; a.click();
      URL.revokeObjectURL(a.href);
    };
  }

  /* ---------- profil pengguna ---------- */
  function updateProfileBtn() {
    const b = document.getElementById("profileBtn");
    if (b) b.textContent = "Pengguna: " + profile().nama;
  }
  function switchProfile(id) {
    if (id === profiles.active) return go("home");
    save(); saveImport(); saveSession();
    profiles.active = id; saveProfiles(); refreshKeys();
    state = load(); importStore = loadImport(); session = null;
    rebuildBank(); updateProfileBtn(); loadImportAsync();
    toast("Profil aktif: " + profile().nama + ". Data terpisah dari pengguna lain.");
    go("home");
  }
  function renderProfil() {
    const aktif = profile();
    $app.innerHTML = `
      <span class="chip">Pengguna</span><h1>Siapa yang belajar?</h1>
      <p class="muted">Tiap pengguna punya progres, soal impor, materi, dan jadwal sendiri-sendiri. SKD (TWK/TIU/TKP) sama untuk semua formasi; SKB dipisah per formasi.</p>
      ${profiles.list.map(p => `
        <div class="card" style="margin:10px 0">
          <div class="rowline"><span><strong>${esc(p.nama)}</strong>
            <div class="small muted">${esc(p.formasi)} · ${esc(p.instansi)}</div></span>
            ${p.id === aktif.id ? `<span class="chip good">Aktif</span>`
              : `<button class="btn secondary" data-switch="${esc(p.id)}">Pakai profil ini</button>`}
          </div>
        </div>`).join("")}
      <h2>Lengkapi profil ${esc(aktif.nama)}</h2>
      <div class="card">
        <label class="field">Nama <input id="pfNama" type="text" value="${esc(aktif.nama)}"></label>
        <label class="field">Instansi <input id="pfInstansi" type="text" value="${esc(aktif.instansi)}" placeholder="cth. Kementerian Hukum"></label>
        <label class="field">Formasi / jabatan <input id="pfFormasi" type="text" value="${esc(aktif.formasi)}" placeholder="cth. Pengadministrasi Perkantoran"></label>
        <div class="btn-row"><button class="btn" id="pfSave">Simpan profil</button></div>
        <p class="small muted">Formasi menentukan materi dan soal SKB profil ini. Materi SKB bisa dikirim lewat tab Ingesti atau ke Liam untuk diproses.</p>
      </div>
      <h2>Tambah pengguna</h2>
      <div class="card">
        <label class="field">Nama temanmu <input id="pfBaru" type="text" placeholder="Nama"></label>
        <div class="btn-row"><button class="btn secondary" id="pfAdd">Tambah pengguna</button></div>
      </div>
      <p class="small muted" style="text-align:center">Liam CPNS ${APP_VERSION} · xliamvr · Olympus Forge</p>`;
    $app.querySelectorAll("[data-switch]").forEach(b => b.onclick = () => switchProfile(b.dataset.switch));
    document.getElementById("pfSave").onclick = () => {
      aktif.nama = document.getElementById("pfNama").value.trim() || aktif.nama;
      aktif.instansi = document.getElementById("pfInstansi").value.trim() || "Belum ditentukan";
      aktif.formasi = document.getElementById("pfFormasi").value.trim() || "Belum ditentukan";
      saveProfiles(); updateProfileBtn(); toast("Profil " + aktif.nama + " disimpan."); renderProfil();
    };
    document.getElementById("pfAdd").onclick = () => {
      const nama = document.getElementById("pfBaru").value.trim();
      if (!nama) return toast("Isi namanya dulu.");
      const id = ING.norm(nama).replace(/ /g, "-") + "-" + ING.hash(nama + Date.now()).slice(0, 4);
      profiles.list.push({ id, nama, instansi: "Belum ditentukan", formasi: "Belum ditentukan", skbBawaan: false });
      saveProfiles(); toast("Pengguna " + nama + " ditambahkan."); renderProfil();
    };
  }

  /* ---------- init ---------- */
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
  const profileBtn = document.getElementById("profileBtn");
  if (profileBtn) profileBtn.onclick = () => go("profil");
  updateProfileBtn();
  rebuildBank();
  /* penyimpanan persisten: progres, sesi, tema, halaman terakhir tidak hilang saat refresh/tutup */
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  const simpanSemua = () => { save(); saveSession(); saveProfiles(); };
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") simpanSemua(); });
  window.addEventListener("pagehide", simpanSemua);
  window.addEventListener("beforeunload", simpanSemua);
  const sesiTersimpan = loadSession();
  if (sesiTersimpan && sesiTersimpan.items && sesiTersimpan.items.length &&
      sesiTersimpan.items.every(it => byId[it.qid])) {
    session = sesiTersimpan;
    renderSession();
    toast("Sesi terakhir dilanjutkan persis di soal " + (session.idx + 1) + ".");
  } else {
    let viewTersimpan = "home";
    try { viewTersimpan = localStorage.getItem("liamCpnsView:" + profiles.active) || "home"; } catch (e) {}
    go(["home","materi","latihan","cat","progres","jadwal","ingesti","profil"].includes(viewTersimpan) ? viewTersimpan : "home");
  }
  loadImportAsync(); loadSharedAsync();
  /* bank tambahan dari repo: hasil ingesti yang di-push Hephaestus */
  if (location.protocol.startsWith("http")) {
    fetch("data/bank-tambahan.json", { cache: "no-cache" })
      .then(r => (r.ok ? r.json() : null))
      .then(data => {
        if (!data) return;
        const hasil = ING.parseJson(data, { berkas: "data/bank-tambahan.json", label: "Bank tambahan repo" });
        repoBank = { soal: hasil.soal, materi: hasil.materi };
        rebuildBank();
        if (view === "home" || view === "ingesti") go(view);
      })
      .catch(() => {});
  }
})();
