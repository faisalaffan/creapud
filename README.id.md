<p align="center">
  <img src="assets/03_APP_ICON.png" alt="Logo Creapud" width="120" />
</p>

<h1 align="center">Creapud</h1>

<p align="center">
  <strong>Platform penemuan makanan kreatif yang menampilkan dessert kelas dunia</strong>
</p>

<p align="center">
  <a href="#fitur">Fitur</a> •
  <a href="#tech-stack">Tech Stack</a> •
  <a href="#memulai">Memulai</a> •
  <a href="#struktur-proyek">Struktur Proyek</a>
</p>

<p align="center">
  <b>🌐 Bahasa:</b> <a href="README.md">English</a> | Bahasa Indonesia
</p>

---

<p align="center">
  <img src="assets/02_BANNER.png" alt="Banner Creapud" width="100%" />
</p>

## Fitur

- **Katalog Dessert** — Jelajahi dessert pilihan dari seluruh dunia dengan deskripsi detail, asal, dan rating
- **Filter Kategori** — Filter dessert berdasarkan kategori (Cakes, Pastries, dll.)
- **Favorit** — Simpan dan kelola dessert favorit kamu
- **Detail Dessert** — Lihat informasi lengkap untuk setiap dessert
- **Desain Responsif** — Dioptimalkan untuk mobile, tablet, dan desktop
- **Transisi Halaman** — Animasi transisi yang halus antar halaman

## Tech Stack

| Layer | Teknologi |
|-------|-----------|
| Framework | [Nuxt 3](https://nuxt.com) |
| UI | [Vue 3](https://vuejs.org) (Composition API) |
| Styling | [Tailwind CSS 4](https://tailwindcss.com) |
| Bahasa | TypeScript |
| Package Manager | pnpm |

## Memulai

### Prasyarat

- **Node.js** >= 18
- **pnpm** >= 10

### Instalasi

```bash
# Clone repository
git clone git@github.com:faisalaffan/creapud.git
cd creapud

# Install dependencies
pnpm install

# Jalankan development server
pnpm dev
```

Aplikasi akan tersedia di `http://localhost:3000`.

### Build untuk Produksi

```bash
pnpm build
pnpm preview
```

## Struktur Proyek

```
creapud/
├── assets/          # Aset statis (CSS, gambar)
├── components/      # Komponen Vue (AppHeader, AppFooter, DessertCard, dll.)
├── composables/     # Vue composables
├── data/            # Data statis (katalog dessert)
├── layouts/         # Nuxt layouts
├── pages/           # Halaman route (index, menu, about, contact, favorites)
├── server/          # Kode server-side
├── types/           # Definisi tipe TypeScript
├── nuxt.config.ts   # Konfigurasi Nuxt
└── package.json
```

## Sistem Desain

<p align="center">
  <img src="assets/01_DESIGN_SYSTEM.png" alt="Sistem Desain Creapud" width="100%" />
</p>

## Lisensi

Proyek ini dibuat untuk tujuan edukasi dan portofolio.
