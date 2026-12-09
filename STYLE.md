# Style Guide — Studio 04 (Minimalist Editorial & Light-Mode Hologram)

Panduan desain ini disusun dengan prinsip **Anti-Slop Minimalist**: bebas dari dekorasi AI generik, bebas dari gradasi ungu/indigo klise, bebas dari *vanity metrics*, dan fokus pada tipografi, ruang kosong (*negative space*), serta kejelasan struktur.

---

## 1. Color Tokens (All Light Mode)

### Surface & Border
| Token | Hex / Value | Penggunaan |
|---|---|---|
| `--bg-canvas` | `#F7F7F5` | Latar belakang utama (*warm gallery paper*) |
| `--bg-surface` | `#FFFFFF` | Kartu carousel, tombol kontrol, kartu proyek |
| `--bg-subtle` | `#EFEFEC` | Latar belakang pill *Member Switcher* |
| `--border-hairline` | `#E4E4E0` | Garis pemisah tipis `1px` |
| `--border-strong` | `#D0D0CA` | Border kartu aktif & hover state |

### Typography Ink
| Token | Hex | Penggunaan |
|---|---|---|
| `--ink-primary` | `#111111` | Headline, nama personel, teks utama, tombol CTA |
| `--ink-secondary` | `#4A4A4E` | Label tombol kembali & teks sekunder |
| `--ink-muted` | `#76767C` | Role, deskripsi pengantar, metadata proyek |
| `--ink-subtle` | `#A1A1A7` | Elemen pendukung berprioritas rendah |

### Optical Ice-Cyan Hologram (Light Mode)
Alih-alih gradasi ungu gelap, hologram di atas kanvas terang menggunakan proyeksi optik biru-es lembut:
| Token | Value | Penggunaan |
|---|---|---|
| `--holo-beam-top` | `rgba(135, 206, 250, 0.04)` | Puncak kolom cahaya (memudar halus ke atas) |
| `--holo-beam-mid` | `rgba(135, 206, 250, 0.24)` | Bagian tengah kolom cahaya |
| `--holo-beam-bot` | `rgba(175, 224, 255, 0.42)` | Dasar kolom cahaya dekat pedestal |
| `--holo-edge` | `rgba(88, 166, 228, 0.48)` | Garis cincin luar pedestal hologram |
| `--holo-glow` | `rgba(120, 195, 248, 0.34)` | Pendar cahaya radial di atas pedestal |

---

## 2. Typography

### Font Pairing (Maksimal 2 Keluarga Font)
1. **UI & Headings:** `Plus Jakarta Sans` — Geometris modern, bersih, dengan *letter-spacing* rapat pada judul besar.
2. **Member Names:** `Instrument Serif` (*Italic*) — Memberikan kontras editorial klasik pada nama personel (selaras dengan referensi foto monokrom).

### Type Scale
| Elemen | Font | Size | Weight / Style | Tracking / Leading |
|---|---|---|---|---|
| **H1 (Landing Headline)** | `Plus Jakarta Sans` | `34px – 52px` (`clamp`) | `700` Bold | `-0.035em` / `1.06` |
| **Holo Name** | `Instrument Serif` | `46px` | `400` Italic | `0` / `1.0` |
| **Card Name** | `Instrument Serif` | `32px` | `400` Italic | `0` / `1.05` |
| **Body / Bio** | `Plus Jakarta Sans` | `15px` | `400` Regular | `0` / `1.65` (`max 58ch`) |
| **Header Copy** | `Plus Jakarta Sans` | `14px` | `400` Regular | `0` / `1.6` |
| **Nav / Role / Labels** | `Plus Jakarta Sans` | `12px – 13px` | `500 – 600` | `0` |
| **Index Counter (`01 / 05`)** | `Plus Jakarta Sans` | `12px` | `500` (`tabular-nums`) | `0.04em` |

---

## 3. Layout & Spacing Rules
- **Viewport Target:** Desktop `1440×900` dengan padding horizontal `48px` (turun ke `24px` pada layar `≤ 1024px`).
- **Topbar:** Tinggi tetap `68px`, `sticky`, latar `rgba(247, 247, 245, 0.86)` dengan `backdrop-filter: blur(12px)`.
- **Spotlight Carousel Card:**
  - Lebar `360px`, margin horizontal `18px`, radius luar `20px`, padding `14px 14px 20px`.
  - Rasio portrait `4 : 4.4`, radius dalam `12px`, latar monokrom gelap `#1B1B1D → #0E0E10`.
  - Kartu non-aktif: `scale(0.86)`, `opacity: 0.45`, CTA disembunyikan agar fokus hanya pada 1 kartu tengah.
- **Hologram Stage (Personal Portfolio):**
  - Grid 2 kolom (`1.05fr 0.95fr`), gap `56px`.
  - Panggung hologram tinggi `540px`, lebar beam `310px`, pedestal elips `350×62px` (outer) dan `250×42px` (inner).
  - Nama & role ditempatkan tepat di bawah pedestal (`margin-top: 18px`).

---

## 4. Aturan Anti-Slop (Yang Dilarang Keras)
1. **Dilarang memakai label *screaming uppercase*** (seperti `OVERVIEW`, `FEATURES`, `SKILLS`) — gunakan *sentence case* yang tenang (`Profile`, `Focus Areas`, `Selected Works`).
2. **Dilarang memakai *vanity stats* atau *fake progress bars*** (misal: `99%`, `10x`, bar persentase keahlian tanpa dasar).
3. **Dilarang memakai emoji sebagai ikon** — gunakan ikon vektor garis tipis seragam (`stroke-width: 1.6`).
4. **Satu aksi utama per kartu/layar** — hindari penumpukan badge, chip, atau tombol sekunder yang tidak perlu.
5. **Motion yang terukur** — transisi `cubic-bezier(0.22, 1, 0.36, 1)` (`300ms–550ms`), hanya untuk perpindahan carousel dan pergantian figur hologram.
