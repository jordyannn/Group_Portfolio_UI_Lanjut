# Project Plan — Studio 05 Group Portfolio

## 1. Goal
Membangun desain & prototipe interaktif **Website Portofolio Kelompok** (5 anggota: **Jordan, Marta, Nadya, Shafira, Denis**) dengan pendekatan **All Light Mode Minimalist Editorial**, memadukan:
1. **Landing Page** — Spotlight Carousel horizontal berukuran besar di tengah halaman dengan kartu monokrom editorial.
2. **Personal Portfolio** — Halaman profil individu dengan panggung **hologram full-height** di latar belakang figur (ber-glow ice-cyan lembut di atas kanvas terang), **Nama & Role di bawah hologram**, panel informasi ringkas, serta **Member Switcher** untuk berpindah antar personel tanpa kembali ke halaman utama.

---

## 2. Daftar Anggota
| No | Nama | Role | Status |
|---|---|---|---|
| 01 | Jordan | Role — To Be Assigned | Placeholder siap diedit |
| 02 | Marta | Role — To Be Assigned | Placeholder siap diedit |
| 03 | Nadya | Role — To Be Assigned | Placeholder siap diedit |
| 04 | Shafira | Role — To Be Assigned | Placeholder siap diedit |
| 05 | Denis | Role — To Be Assigned | Placeholder siap diedit |

---

## 3. Arsitektur Screen & Alur Interaksi

### View 1: `01 / Landing Page — Group Portfolio` (`1440×900`)
- **Top Navigation:** Brand `Studio 05®` (kiri), navigasi `Team` / `Portfolios` / `Contact` (tengah), indikator indeks tabular `01 / 05` (kanan).
- **Editorial Header:** Eyebrow `Our Team (05)` + Headline utama + deskripsi ringkas kelompok di sisi kanan.
- **Spotlight Carousel (Centerpiece):**
  - 1 kartu aktif berukuran besar di tengah (`360px` lebar, skala `1.0`, opacity `100%`) dengan tombol `View Portfolio →`.
  - Kartu kiri & kanan terlihat mengintip (*peeking*, skala `0.86`, opacity `45%`).
  - Kontrol: Panah Prev/Next, progress indicator dots, klik kartu samping untuk menggeser, serta dukungan tombol keyboard `←` / `→`.

### View 2: `02–06 / Personal Portfolio` (`1440×900` × 5 Personel)
- **Sub-bar:** Tombol `← All Members` (kembali ke Landing Page) + **Member Switcher** (`Jordan | Marta | Nadya | Shafira | Denis`).
- **Left-Center (Hologram Stage):**
  - Kolom cahaya vertikal (*optical ice-cyan beam*) + *scanline* halus di atas kanvas terang.
  - Figur/portrait monokrom menyatu di dalam proyeksi cahaya.
  - Pedestal lingkaran konsentris berlapis di bagian bawah.
  - **Nama (Italic Serif)** & **Role (Sans-serif)** tepat di bawah pedestal.
- **Right Panel (Editorial Info):**
  - `Profile`: Bio singkat (maksimal 1 paragraf).
  - `Focus Areas`: 3 baris keahlian dengan label disiplin di sisi kanan.
  - `Selected Works`: 2–3 proyek terpilih dengan tahun & kategori.
  - `Footer`: Tombol `Contact [Nama]` + lokasi.

---

## 4. Deliverables & Lokasi File
Seluruh file berada di `C:\Project Coding\figcraft\UI_lanjut_Tugas_kelompok\`:
- `index.html` — Struktur semantic HTML untuk Landing Page & Personal Portfolio.
- `styles.css` — Token desain, layout grid, Spotlight Carousel, dan efek Light-Mode Hologram.
- `app.js` — Data 5 anggota, logika carousel, transisi antar view, dan keyboard navigation.
- `PLAN.md` — Dokumen rencana proyek ini.
- `STYLE.md` — Panduan sistem desain & aturan visual (*anti-slop*).

---

## 5. Langkah Lanjutan ke Figma
1. Pastikan **FigCraft MCP Server** terdaftar di konfigurasi MCP IDE/Antigravity dan **Figma Plugin** terhubung ke relay (port `3055`).
2. Gunakan `import_html` pada `index.html` atau bangun 6 frame (`1440×900`) dengan `create_frame` mengacu pada token di `STYLE.md`.
3. Hubungkan interaksi Figma Prototype (`Smart Animate`, `300ms Ease Out`) antara Landing Page Carousel dan 5 Personal Portfolio.
