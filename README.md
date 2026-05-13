<p align="center">
  <img src="assets/03_APP_ICON.png" alt="Creapud Logo" width="120" />
</p>

<h1 align="center">Creapud</h1>

<p align="center">
  <strong>A creative food discovery platform showcasing world-class desserts</strong>
</p>

<p align="center">
  <a href="#features">Features</a> •
  <a href="#tech-stack">Tech Stack</a> •
  <a href="#getting-started">Getting Started</a> •
  <a href="#project-structure">Project Structure</a>
</p>

<p align="center">
  <b>🌐 Language:</b> English | <a href="README.id.md">Bahasa Indonesia</a>
</p>

---

<p align="center">
  <img src="assets/02_BANNER.png" alt="Creapud Banner" width="100%" />
</p>

## Features

- **Dessert Catalog** — Browse curated desserts from around the world with detailed descriptions, origins, and ratings
- **Category Filtering** — Filter desserts by category (Cakes, Pastries, etc.)
- **Favorites** — Save and manage your favorite desserts
- **Dessert Detail** — View in-depth information for each dessert
- **Responsive Design** — Optimized for mobile, tablet, and desktop
- **Page Transitions** — Smooth animated transitions between pages

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | [Nuxt 3](https://nuxt.com) |
| UI | [Vue 3](https://vuejs.org) (Composition API) |
| Styling | [Tailwind CSS 4](https://tailwindcss.com) |
| Language | TypeScript |
| Package Manager | pnpm |

## Getting Started

### Prerequisites

- **Node.js** >= 18
- **pnpm** >= 10

### Installation

```bash
# Clone the repository
git clone git@github.com:faisalaffan/creapud.git
cd creapud

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

The app will be available at `http://localhost:3000`.

### Build for Production

```bash
pnpm build
pnpm preview
```

## Project Structure

```
creapud/
├── assets/          # Static assets (CSS, images)
├── components/      # Vue components (AppHeader, AppFooter, DessertCard, etc.)
├── composables/     # Vue composables
├── data/            # Static data (desserts catalog)
├── layouts/         # Nuxt layouts
├── pages/           # Route pages (index, menu, about, contact, favorites)
├── server/          # Server-side code
├── types/           # TypeScript type definitions
├── nuxt.config.ts   # Nuxt configuration
└── package.json
```

## Design System

<p align="center">
  <img src="assets/01_DESIGN_SYSTEM.png" alt="Creapud Design System" width="100%" />
</p>

## License

This project is for educational and portfolio purposes.
