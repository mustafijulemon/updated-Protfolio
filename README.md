# Professional Portfolio — React + Vite + Tailwind (Vercel-ready)

A professional, responsive portfolio for Mustafijul Islam Emon, built with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS v4** and **Framer Motion**. It brings together software development, competitive programming, debate, student leadership, media coverage and contact information. Includes dark/light themes and Vercel deployment configuration.

---

## ✨ Features

- **Hero** — editorial-style introduction, portrait, rotating professional and leadership roles, key achievement metrics and CV/social links
- **About** — bio, focus cards and education
- **Skills** — programming, web, backend, database, and tooling skills
- **Work** — filterable project grid (all / web / tooling / design / mobile) with live-demo & source links
- **Achievements** — CGPA, ICPC and BIUPC results, academic distinction, national debate and student leadership
- **Experience** — on-site Software Developer Intern at GoInnovior Limited, remote Content Writer at Oriqon Group, Debating Club of BUBT presidency and other leadership/competition experience
- **Debate galleries** — national televised appearances, competition organizing, and distinct mentor/adjudicator/champion roles
- **Workshops & sessions** — a public speaking workshop and other student learning events
- **Press coverage** — selected newspaper features and media mentions
- **Experience** — professional internships, competitive programming, debate, and student leadership timeline
- **Contact** — validated form (mailto fallback or Formspree), copy-to-clipboard email, social links
- **Dark + light theme** — system preference aware, saved to `localStorage`, no flash on first paint
- **A11y & SEO** — semantic landmarks, focus-visible rings, `prefers-reduced-motion` support, Open Graph tags, JSON-LD `Person` schema, `robots.txt`
- **Performance** — code-split routing-free SPA, lazy images, hashed assets with long-lived cache headers

---

## 🚀 Quick start

```bash
npm install
npm run dev      # http://localhost:5173
```

| Script            | What it does                                  |
| ----------------- | --------------------------------------------- |
| `npm run dev`     | Dev server with HMR                          |
| `npm run build`   | Type-check + production build into `dist/`    |
| `npm run preview` | Serve the production build locally            |
| `npm run typecheck` | TypeScript check only                      |

---

## ✏️ Customising it (5 minutes)

Almost everything lives in **one file**: `src/data/siteConfig.ts`.

| What                | Where                                                        |
| ------------------- | ------------------------------------------------------------ |
| Name, role, tagline | `siteConfig` → `name`, `role`, `roles`, `tagline`, `bio`     |
| Email / phone / city | `siteConfig` → `email`, `phone`, `location`                 |
| Social links        | `siteConfig` → `socials`                                         |
| Availability line   | `siteConfig` → `availability`                                |
| Profile photo       | Put `profile.jpg` in `public/` → set `siteConfig.avatarUrl` = `"/profile.jpg"` |
| CV link             | `siteConfig.resumeUrl`                                         |
| Hero stats          | `stats` array                                                 |
| About copy          | `about` array                                                 |
| Skills              | `skillGroups` array                                           |
| Projects            | `projects` array                                              |
| Achievement cards   | `achievements` array; put photos in `public/achievements/` and set each `image` to `/achievements/filename.jpg` |
| Leadership          | `experiences` array                                           |
| Education           | `education` array                                             |
| Section links       | `navLinks` array                                              |

Colours and radii live in `src/index.css` inside the `@theme` block (`--color-brand-*`, `--color-accent-*`, `--font-display`). Change them there and the whole site updates.

---

## ▲ Deploying to Vercel

### Option 1 — GitHub (recommended, auto-deploys on every push)

```bash
git init
git add .
git commit -m "Portfolio: initial commit"
git branch -M main
git remote add origin https://github.com/<you>/<repo>.git
git push -u origin main
```

Then in Vercel: **Add New → Project → Import** the repo → Vercel auto-detects **Vite**
(`Build Command: npm run build`, `Output: dist`) → **Deploy**.

### Option 2 — Vercel CLI

```bash
npm i -g vercel
vercel        # preview deploy
vercel --prod # production deploy
```

### Option 3 — No Git at all

Install the Vercel CLI, run `vercel` in this folder, and drag the CLI output link into your
browser. `vercel.json` already contains the build settings and cache headers.

### After the first deploy

1. **Custom domain** — Vercel → Project → Settings → Domains → add `yourdomain.com`.
2. **Set your deployment URL** — add a sitemap and canonical URL after choosing the final domain.
3. **Update social preview** — edit `public/og-image.svg` (name, roles, colours).
4. **Update the favicon** — replace `public/favicon.svg` (the monogram is generated from your initials).

---

## 📬 Making the contact form deliver real messages

Out of the box the form validates the input and opens the visitor's email client with
everything pre-filled — zero setup, no backend.

To collect submissions in a database instead:

1. Create a form at [formspree.io](https://formspree.io) and copy the endpoint
   (looks like `https://formspree.io/f/abcdwxyz`).
2. Paste it into `siteConfig.formEndpoint` in `src/data/siteConfig.ts`.

The component posts the form to that endpoint automatically and shows a success state.

---

## 📁 Project structure

```
portfolio/
├─ public/                 favicon, social preview, robots.txt, debate/, debate-events/, workshops/, press/
├─ src/
│  ├─ components/          Navbar, Hero, About, Skills, Projects, Experience, Contact, Footer…
│  ├─ data/siteConfig.ts   ← all content in one place
│  ├─ hooks/               useTheme, useActiveSection
│  └─ index.css            theme tokens, base styles, component classes
├─ index.html              meta tags, OG tags, JSON-LD, pre-paint theme script
├─ vercel.json             build config + cache/security headers
└─ vite.config.ts
```

---

## 🧩 Tech notes

- Tailwind CSS v4 uses the CSS-first `@theme` API — no `tailwind.config.js` needed.
- Dark mode is class-based (`@custom-variant dark`), toggled on `<html>`.
- `index.html` sets the theme **before React mounts**, so there is no white flash on load.
- Animations use Framer Motion and honour `prefers-reduced-motion`.

---

MIT — use it, tweak it, ship it.
