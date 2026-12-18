#!/usr/bin/env python3
"""Ingesti berkas sumber milik owner ke data/bank-tambahan.json.

Dipakai Hephaestus saat Liam mengirim berkas materi lewat chat:
ekstrak -> standardisasi (js/ingest.js, skema yang sama persis dengan web)
-> deduplikasi -> gabung ke bank tambahan -> laporan. Setelah itu push,
dan GitHub Pages + web otomatis memuat soal barunya.

Contoh:
  python3 tools/ingest.py berkas.pdf --label "Modul milik Liam" --kategori TWK
  python3 tools/ingest.py arsip.zip --label "Arsip pribadi" --tautan https://...
"""
import argparse
import json
import subprocess
import sys
import tempfile
import zipfile
from html.parser import HTMLParser
from pathlib import Path
from xml.etree import ElementTree as ET

ROOT = Path(__file__).resolve().parent.parent
BANK = ROOT / "data" / "bank-tambahan.json"
NS = {"m": "http://schemas.openxmlformats.org/spreadsheetml/2006/main",
      "w": "http://schemas.openxmlformats.org/wordprocessingml/2006/main"}


class TextHTML(HTMLParser):
    def __init__(self):
        super().__init__()
        self.parts = []

    def handle_data(self, data):
        if data.strip():
            self.parts.append(data.strip())


def extract_docx(path):
    with zipfile.ZipFile(path) as z:
        root = ET.fromstring(z.read("word/document.xml"))
    lines = []
    for p in root.iter("{%s}p" % NS["w"]):
        text = "".join(t.text or "" for t in p.iter("{%s}t" % NS["w"]))
        if text.strip():
            lines.append(text.strip())
    return "\n".join(lines)


def extract_xlsx(path):
    with zipfile.ZipFile(path) as z:
        names = z.namelist()
        shared = []
        if "xl/sharedStrings.xml" in names:
            root = ET.fromstring(z.read("xl/sharedStrings.xml"))
            for si in root.findall("m:si", NS):
                shared.append("".join(t.text or "" for t in si.iter("{%s}t" % NS["m"])))
        rows = []
        for name in sorted(n for n in names if n.startswith("xl/worksheets/sheet")):
            root = ET.fromstring(z.read(name))
            for row in root.iter("{%s}row" % NS["m"]):
                cells = []
                for c in row.findall("m:c", NS):
                    v = c.find("m:v", NS)
                    is_el = c.find("m:is", NS)
                    if c.get("t") == "s" and v is not None:
                        cells.append(shared[int(v.text)])
                    elif is_el is not None:
                        cells.append("".join(t.text or "" for t in is_el.iter("{%s}t" % NS["m"])))
                    elif v is not None:
                        cells.append(v.text or "")
                    else:
                        cells.append("")
                rows.append(";".join(cells))
    return "\n".join(rows)


def extract(path):
    """Kembalikan (jenis, teks): jenis = text|csv|json."""
    ext = path.suffix.lower().lstrip(".")
    if ext in ("txt", "md", "markdown", "text"):
        return "text", path.read_text(errors="replace")
    if ext in ("csv", "tsv"):
        return "csv", path.read_text(errors="replace")
    if ext == "json":
        return "json", path.read_text(errors="replace")
    if ext in ("html", "htm"):
        parser = TextHTML()
        parser.feed(path.read_text(errors="replace"))
        return "text", "\n".join(parser.parts)
    if ext == "docx":
        return "text", extract_docx(path)
    if ext in ("xlsx", "xls"):
        text = extract_xlsx(path)
        return ("csv" if "pertanyaan" in text.split("\n")[0].lower() else "text"), text
    if ext == "pdf":
        out = subprocess.run(["pdftotext", "-layout", str(path), "-"],
                             capture_output=True, text=True)
        if out.returncode != 0:
            raise RuntimeError("pdftotext gagal: " + out.stderr.strip()[:200])
        return "text", out.stdout
    if ext in ("png", "jpg", "jpeg", "webp"):
        out = subprocess.run(["tesseract", str(path), "stdout", "-l", "ind+eng"],
                             capture_output=True, text=True)
        if out.returncode != 0:
            raise RuntimeError("OCR tesseract tidak tersedia/gagal di mesin ini")
        return "text", out.stdout
    raise RuntimeError(f"format .{ext} belum didukung")


def standardize(kind, text, meta):
    script = """
const I = require(process.argv[1]);
const [kind, metaJson] = [process.argv[2], process.argv[3]];
let input = "";
process.stdin.on("data", d => input += d).on("end", () => {
  const meta = JSON.parse(metaJson);
  const r = kind === "csv" ? I.parseCsv(input, meta)
          : kind === "json" ? I.parseJson(input, meta)
          : I.parseText(input, meta);
  process.stdout.write(JSON.stringify(r));
});
"""
    out = subprocess.run(
        ["node", "-e", script, str(ROOT / "js" / "ingest.js"), kind, json.dumps(meta)],
        input=text, capture_output=True, text=True)
    if out.returncode != 0:
        raise RuntimeError("standardisasi gagal: " + out.stderr.strip()[:300])
    return json.loads(out.stdout)


def process(path, meta, agg, reports):
    if path.suffix.lower() == ".zip":
        with tempfile.TemporaryDirectory() as tmp:
            with zipfile.ZipFile(path) as z:
                z.extractall(tmp)
            for inner in sorted(Path(tmp).rglob("*")):
                if inner.is_file():
                    rel = inner.relative_to(tmp)
                    try:
                        process(inner, {**meta, "berkas": f"{path.name}/{rel}"}, agg, reports)
                    except Exception as e:  # berkas tak dikenal di arsip: laporkan, lanjut
                        reports.append({"berkas": f"{path.name}/{rel}", "masuk": 0,
                                        "catatanKualitas": [f"DILEWATI: {e}"]})
        return
    kind, text = extract(path)
    hasil = standardize(kind, text, {**meta, "berkas": meta.get("berkas") or path.name})
    agg["soal"].extend(hasil["soal"])
    agg["karantina"].extend(hasil["karantina"])
    agg["materi"].extend(hasil["materi"])
    reports.append({"berkas": path.name, "terbaca": len(hasil["soal"]),
                    "karantina": len(hasil["karantina"]), "materi": len(hasil["materi"])})


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("berkas", nargs="+", type=Path)
    ap.add_argument("--label", default=None, help="label sumber yang tampil di tiap soal")
    ap.add_argument("--kategori", default=None, choices=["TWK", "TIU", "TKP", "SKB"])
    ap.add_argument("--tautan", default=None, help="tautan referensi resmi bila ada")
    ap.add_argument("--asal", default="Berkas milik owner (Liam)")
    ap.add_argument("--pemilik", default="bersama", help="id profil pemilik soal (liam/fikri/bersama)")
    args = ap.parse_args()

    meta = {"label": args.label, "kategori": args.kategori,
            "tautan": args.tautan, "asal": args.asal, "pemilik": args.pemilik}
    meta = {k: v for k, v in meta.items() if v}

    agg = {"soal": [], "karantina": [], "materi": []}
    reports = []
    for path in args.berkas:
        process(path, meta, agg, reports)

    bank = json.loads(BANK.read_text()) if BANK.exists() else {"soal": [], "materi": []}
    script = """
const I = require(process.argv[1]);
let input = "";
process.stdin.on("data", d => input += d).on("end", () => {
  const { existing, incoming } = JSON.parse(input);
  process.stdout.write(JSON.stringify(I.mergeBank(existing, incoming)));
});
"""
    out = subprocess.run(["node", "-e", script, str(ROOT / "js" / "ingest.js")],
                         input=json.dumps({"existing": bank["soal"], "incoming": agg["soal"]}),
                         capture_output=True, text=True)
    gabung = json.loads(out.stdout)
    bank["soal"].extend(gabung["masuk"])
    known = {m["judul"] + m["isi"][:200] for m in bank["materi"]}
    for m in agg["materi"]:
        if m["judul"] + m["isi"][:200] not in known:
            bank["materi"].append(m)
    BANK.write_text(json.dumps(bank, ensure_ascii=False, indent=2) + "\n")

    per_kat = {}
    for q in gabung["masuk"]:
        per_kat[q["kategori"]] = per_kat.get(q["kategori"], 0) + 1
    print(json.dumps({
        "berkas": reports,
        "masuk": len(gabung["masuk"]),
        "perKategori": per_kat,
        "duplikat_dilewati": len(gabung["duplikat"]),
        "karantina": [{"id": q["id_soal"], "alasan": q["alasan"],
                       "pertanyaan": q["pertanyaan"][:100]} for q in agg["karantina"]],
        "materi_masuk": len(agg["materi"]),
        "catatanKualitas": [f'{q["id_soal"]} ({q["kategori"]}): {", ".join(q["kualitas"])}'
                             for q in gabung["masuk"] if q["kualitas"]],
        "total_bank_tambahan": len(bank["soal"]),
    }, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
