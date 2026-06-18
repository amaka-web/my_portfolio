# Chiamaka Faith Nwokolo — Portfolio

A light, editorial-style portfolio built with React 19 + TypeScript + Tailwind v4 + Framer Motion.

---

## ✦ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 19 + TypeScript |
| Build Tool | Vite 6 |
| Styling | Tailwind CSS v4 + CSS Variables |
| Animation | Framer Motion 11 |
| Routing | React Router v7 |
| Icons | Lucide React |
| PWA / Offline | vite-plugin-pwa + Workbox |
| AI Chat | Anthropic Claude API (claude-sonnet-4) |

---

## ✦ Features

- **Intro animation** — elegant splash screen (plays once per session)
- **Scroll progress bar** — thin accent line at the top
- **Typewriter hero** — rotating roles in the hero section
- **Skill marquee** — animated horizontal ticker
- **Offline support** — Home + About pages are cached for offline use (PWA)
- **Animated page transitions** — smooth fade/slide between routes
- **Project filter** — filter projects by category
- **AI Chat Widget** — floating chat powered by Claude API, answers questions about projects
- **Noise texture overlay** — subtle paper-like texture across the whole app
- **Mobile menu** — animated full-screen overlay

---

## ✦ Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure the AI Chat

The chat widget calls the Anthropic API from the browser. For production, **never expose your API key client-side**. Set up a proxy:

**Option A — Quick local test** (add to `src/components/ui/ChatWidget.tsx`):
```ts
headers: {
  "Content-Type": "application/json",
  "x-api-key": import.meta.env.VITE_ANTHROPIC_KEY,
  "anthropic-version": "2023-06-01",
  "anthropic-dangerous-direct-browser-access": "true",
},
```

Add to `.env.local`:
```
VITE_ANTHROPIC_KEY=sk-ant-...
```

**Option B — Production (recommended)**: Deploy a small API route (Next.js API route, Vercel Function, Cloudflare Worker) that proxies the Anthropic request server-side.

### 3. Run dev server

```bash
npm run dev
```

### 4. Build for production

```bash
npm run build
npm run preview
```

---

## ✦ Customising Your Info

All personal data lives in one file:

```
src/data/index.ts
```

Edit:
- `personal` — name, bio, email, socials, resume path
- `projects` — update URLs, descriptions, tech stacks
- `certificates` — update URLs, issuers, dates
- `skills` — add/remove technologies

### Update project URLs
In `src/data/index.ts`, find each project's `url` and `github` fields and replace the placeholder URLs.

### Update certificate links
In `src/data/index.ts`, find each certificate's `url` field and replace with your real verification links.

### Add your photo
Replace the SVG portrait in `src/pages/About.tsx` with an `<img>` tag pointing to your photo.

### Resume
Place your resume PDF at `public/resume.pdf`.

---

## ✦ PWA & Offline

Home (`/`) and About (`/about`) are cached via Workbox's `StaleWhileRevalidate` strategy. All JS/CSS/font assets use `CacheFirst` with a 30-day expiry.

After the first visit, these pages load instantly offline.

---

## ✦ Deployment

Deploy to **Vercel** (recommended):

```bash
npm i -g vercel
vercel --prod
```

Or **Netlify**:
```bash
npm run build
# Drag the `dist/` folder to Netlify drop
```

Add `public/_redirects` for Netlify SPA routing:
```
/*  /index.html  200
```

---

## ✦ Project Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── Nav.tsx          # Top navigation bar
│   │   └── Footer.tsx       # Footer
│   └── ui/
│       ├── ChatWidget.tsx   # AI chat powered by Claude
│       ├── FadeIn.tsx       # Scroll-triggered animation wrapper
│       ├── IntroAnimation.tsx # Splash screen
│       └── ScrollProgress.tsx # Progress bar
├── data/
│   └── index.ts             # All personal data, projects, certs
├── hooks/
│   ├── useInView.ts
│   ├── useScrollProgress.ts
│   └── useTypewriter.ts
├── pages/
│   ├── Home.tsx
│   ├── About.tsx
│   ├── Projects.tsx
│   ├── Certificates.tsx
│   └── Contact.tsx
├── App.tsx                  # Router + intro + chat
├── main.tsx
└── index.css                # Tailwind v4 + design tokens
```

---

Built with ♥ by Chiamaka Faith Nwokolo
