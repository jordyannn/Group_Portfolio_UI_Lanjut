# Group 4 — Team Portfolio

Website portfolio kelompok untuk mata kuliah **Pengembangan UI Lanjut**. Website ini menampilkan profil tiap anggota tim, katalog proyek yang pernah dikerjakan, dan halaman kontak, dibangun dengan **Vue 3 + Vite**.

## Fitur

- **Home**: hero, kartu anggota tim, katalog proyek dengan filter kategori dan pencarian, serta section "Meet the Team".
- **Projects** (`/projects`): katalog seluruh proyek tim, bisa difilter per kategori (`Web App`, `Design System`, `Data & API`) dan dicari berdasarkan judul, ringkasan, kategori, atau teknologi.
- **Detail proyek** (`/projects/:id`): latar belakang, tujuan, fitur utama, tech stack, dan kontribusi tiap anggota.
- **Profil anggota** (`/team/:id`): bio, focus areas, tools, tautan GitHub/LinkedIn, daftar proyek yang ditangani, serta (opsional) pengalaman kerja dan sertifikasi.
- **Contact** (`/contact`): formulir kontak dengan validasi input dan tombol salin email tim.
- **Integrasi API**: data proyek diambil dari [DummyJSON](https://dummyjson.com) melalui HTTP GET, lengkap dengan simulasi status **Live / Loading / Error / Empty**.
- **Easter egg** (`/tower`): mini game *Tower Stack*.
- Animasi scroll dengan GSAP dan smooth scrolling dengan Lenis, tampilan responsif untuk HP dan laptop.

## Tech Stack

| Kategori | Teknologi |
|---|---|
| Framework | Vue 3 (Composition API, `<script setup>`) |
| Build tool | Vite 6 |
| Routing | Vue Router 4 |
| Animasi | GSAP, Lenis, Motion |
| Ikon | lucide-vue-next |
| Data | DummyJSON REST API + data statis di `src/services/api.js` |

## Cara Install & Menjalankan

Prasyarat: **Node.js 18+** (disarankan versi LTS) dan **Git**.

```bash
# 1. Clone repository
git clone https://github.com/jordyannn/Group_Portfolio_UI_Lanjut.git
cd Group_Portfolio_UI_Lanjut

# 2. Install dependency
npm install

# 3. Jalankan mode development
npm run dev
```

Buka `http://localhost:5173` di browser.

Perintah lain:

```bash
npm run build     # build untuk production ke folder dist/
npm run preview   # menjalankan hasil build secara lokal
```

## Struktur Folder

```
Group_Portfolio_UI_Lanjut/
├── public/
│   └── foto/<nama>/          # foto profil & thumbnail proyek tiap anggota
├── src/
│   ├── assets/styles/        # global.css & design tokens
│   ├── components/
│   │   ├── base/             # BaseButton, BaseCard
│   │   ├── features/         # CategoryFilter, SearchBar, ProjectGrid, StateSimBar
│   │   ├── layout/           # SiteNavbar, SiteFooter
│   │   ├── sections/         # Hero, Featured Projects, Team Preview, CTA
│   │   └── ui/               # kartu, heading, background, smooth scroll
│   ├── composables/          # useLenisGsap, useScrollReveal
│   ├── router/index.js       # definisi route
│   ├── services/api.js       # fetch DummyJSON + data proyek tiap anggota
│   ├── stores/usePortfolio.js# data profil anggota, kategori, state global
│   ├── views/                # Home, Projects, ProjectDetail, MemberDetail, Contact
│   ├── App.vue
│   └── main.js
├── index.html
├── package.json
└── vite.config.js
```

## Tim & Pembagian Tugas

| Anggota | Peran | Tanggung jawab utama |
|---|---|---|
| **Jordan** | Scrum Master & Deployment | Setup repo & aturan branching, review/merge PR, timeline & breakdown task, build dan deploy website |
| **Nadya Calystha Andini** | UI/UX + Design System / Frontend Lead | Warna, font, spacing, struktur layout, komponen dasar Vue, responsivitas, standar heuristik Nielsen |
| **Shaffira** | QA / Testing | Checklist pengujian fitur, cek tampilan lintas layar & browser, pencatatan bug sebelum deploy final |
| **Arvia Marthina Keliduan** | Dokumentasi & Laporan | Pengumpulan data profil anggota, README, laporan akhir & slide presentasi |
| **Denis Hendri Wawo** | Vue Logic & Interactive Features | Routing & navigasi, fitur filter/search/form, struktur data & integrasi API |

Selain peran utama, setiap anggota mengisi profil dan showcase proyeknya masing-masing.
