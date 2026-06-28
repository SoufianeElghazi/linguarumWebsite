# Linguarum — Next.js App

Premium language certification site with Three.js floating language glyphs, an abstract language-lattice globe, falling stars, full i18n (EN/FR/AR), dark/light mode, and smooth hover effects throughout.

## Stack
- **Next.js 14.2.35** — App Router + TypeScript (patched against the Dec 2025 RSC CVEs)
- **Tailwind CSS** — utility classes + CSS custom properties for theming
- **Three.js** — abstract wireframe lattice + 3D floating language-glyph medallions, depth-staged for a parallax/DOF effect
- **Canvas API** — custom falling stars with zigzag physics & trails
- **@fontsource** — Fraunces, Inter, Noto Naskh Arabic, Noto Sans Arabic, all self-hosted (no Google Fonts CDN call at runtime)
- **Self-hosted SVG illustrations** — hero background, "Why Us" illustration, instructor monogram seals, course-card watermarks. No external image CDN dependency.

---

## Setup on Mac

### Prerequisites
```bash
# Install Node.js (if not already)
brew install node

# Or use nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
nvm install 20
nvm use 20
```

### Install & Run
```bash
# In this folder
npm install

# Start dev server
npm run dev
```

Open **http://localhost:3000** in your browser.

---

## Build for Production
```bash
npm run build
npm start
```

---

## Project Structure

```
linguarum/
├── app/
│   ├── layout.tsx          # Root layout + SEO metadata
│   ├── page.tsx            # Main page (composes all sections)
│   └── globals.css         # Design tokens, animations, base styles
├── components/
│   ├── Nav.tsx             # Sticky nav with lang switcher + theme toggle
│   ├── Hero.tsx            # Full-screen hero + parallax bg
│   ├── FallingStars.tsx    # Canvas stars falling top→bottom in zigzag
│   ├── ThreeScene.tsx      # Three.js: wireframe language-lattice globe + depth-staged glyph medallions (A, أ, ß, あ…)
│   ├── TrustStrip.tsx      # Auto-scrolling trust badges
│   ├── Courses.tsx         # 3-column course cards, brand-gradient banners with icon watermarks + hover stamps
│   ├── WhyUs.tsx           # Split layout with self-hosted SVG illustration + parallax
│   ├── Instructors.tsx     # 4-column instructor cards with generated monogram seals
│   ├── Testimonial.tsx     # Full-width cobalt quote section
│   ├── FinalCTA.tsx        # CTA with decorative rings
│   ├── Footer.tsx          # 4-col footer grid
│   └── ScrollRevealInit.tsx
├── lib/
│   ├── i18n.ts             # All translations (EN, FR, AR)
│   ├── i18nContext.tsx     # React context for language switching
│   ├── themeContext.tsx    # React context for dark/light theme
│   └── useScrollReveal.ts  # IntersectionObserver scroll reveal hook
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── postcss.config.js
```

---

## Features

| Feature | Detail |
|---|---|
| **SEO** | `<Metadata>` in layout.tsx — title, description, keywords, OpenGraph, Twitter card, robots |
| **i18n** | EN / FR / AR with RTL support, stored in localStorage |
| **Dark / Light** | CSS custom properties, localStorage persistence |
| **Stars** | Canvas 2D — 55 stars, zigzag physics, gold glow trails, sparkle cross |
| **Three.js** | Abstract wireframe globe (language-lattice) + 16–26 floating glyph medallions (A é ß أ α あ 中 я…) staged across 3 depth bands for a real depth-of-field read, mouse parallax, opacity pulse |
| **Hover** | Every card, link, button, stat block, instructor seal has smooth transitions |
| **Images** | 100% self-hosted SVG — hero background, Why Us illustration, instructor monogram seals, course-card icon watermarks. Zero external image CDN calls. |
| **Fonts** | Self-hosted via @fontsource — zero Google Fonts CDN calls |
| **Parallax** | Hero bg + Why Us split image respond to scroll |
| **Reveal** | IntersectionObserver fade-up on every section |

---

## Customization

### Change colors
Edit CSS custom properties in `app/globals.css` under `:root` and `[data-theme="dark"]`.

### Add a language
1. Add translations to `lib/i18n.ts`
2. Add to `langMeta` in the same file
3. Add button to the lang menu in `components/Nav.tsx`

### Replace the self-hosted illustrations
SVGs live in `public/images/`. Each has a `-light.svg` variant for light mode, swapped via the `useTheme()` hook in the relevant component (`Hero.tsx`, `WhyUs.tsx`). Replace the SVG files directly, or swap in a raster photo by pointing the `src` at a new file in `public/images/` — avoid external CDN URLs, since they break under ad-blockers, corporate proxies, and offline/regional network restrictions.
