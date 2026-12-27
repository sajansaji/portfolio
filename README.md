# Sajan Saji — Portfolio (`feature/animation`)

Personal portfolio website for **Sajan Saji**, Embedded Software Engineer specializing in embedded Linux, computer vision, and edge AI.

This branch (`feature/animation`) adds lightweight, GPU-accelerated scroll parallax, a top reading progress bar, and staggered reveal animations — built with zero extra animation dependencies and full `prefers-reduced-motion` support.

## Tech Stack

- **Framework**: Next.js 15 (App Router, Turbopack)
- **Language**: TypeScript & React 19
- **Styling**: Tailwind CSS 3 & Radix UI / shadcn/ui
- **Icons**: Lucide React
- **Theming**: `next-themes` (Dark & Light modes)
- **Deployment**: Cloudflare Pages (via GitHub Actions & `pnpm`)

## Prerequisites

- **Node.js** 20+
- **npm** (or **pnpm** 9+, which matches the lockfile and CI workflow)

## Getting Started

### 1. Clone and switch to this branch

```bash
git clone https://github.com/sajansaji/portfolio.git
cd portfolio
git checkout feature/animation
```

### 2. Install dependencies

Using **npm**:

```bash
npm install
```

Or using **pnpm** (recommended to match `pnpm-lock.yaml` and CI):

```bash
pnpm install
```

### 3. Start the development server

Using **npm**:

```bash
npm run dev
```

Or using **pnpm**:

```bash
pnpm dev
```

Open [http://localhost:9002](http://localhost:9002) in your browser. (Port `9002` is configured in `package.json`.)

## Available Scripts

| Command | Equivalent (`pnpm`) | Description |
| --- | --- | --- |
| `npm run dev` | `pnpm dev` | Start the Next.js dev server with Turbopack on port `9002` |
| `npm run build` | `pnpm build` | Create an optimized production build |
| `npm run start` | `pnpm start` | Serve the production build locally (default port `3000`) |
| `npm run lint` | `pnpm lint` | Run Next.js ESLint checks |
| `npm run typecheck` | `pnpm typecheck` | Run TypeScript type checking (`tsc --noEmit`) |

## What's New on `feature/animation`

- **Scroll progress bar** ([`scroll-progress.tsx`](src/components/motion/scroll-progress.tsx)): Hairline gold progress indicator pinned to the top edge using `requestAnimationFrame` + GPU `scaleX`.
- **Staggered scroll reveals** ([`scroll-reveal.tsx`](src/components/motion/scroll-reveal.tsx)): `IntersectionObserver`-driven reveal wrapper (`up`, `scale`, `fade`) for section headings and card rows.
- **Card image parallax** ([`parallax-image-frame.tsx`](src/components/motion/parallax-image-frame.tsx)): Subtle vertical depth shift for thumbnails inside card headers as they travel through the viewport.
- **Hero parallax & scroll cue** ([`hero.tsx`](src/components/landing/hero.tsx)): Multi-depth ambient gold glow orbs, staggered entrance, graceful fade/separation on scroll, and a floating scroll indicator.
- **Accessibility**: Animations automatically disable when `prefers-reduced-motion: reduce` is set.

## Project Structure

```text
public/
  Sajan_Saji_Resume.pdf     # Downloadable resume PDF
  images/                   # Local project thumbnails & Credly badge
src/
  app/
    layout.tsx              # Root layout, fonts, metadata, theme & toaster
    page.tsx                # Landing page composition
    globals.css             # Theme tokens & motion keyframes
    icon.svg                # Vector favicon
    favicon.ico             # Multi-size legacy favicon
    apple-icon.png          # Touch icon (180x180)
  components/
    landing/                # Header, Hero, About, Projects, Certifications, Footer
    motion/                 # ScrollProgress, ScrollReveal, ParallaxImageFrame
    ui/                     # Radix/shadcn UI primitives
  lib/
    placeholder-images.json # Project image registry & alt descriptions
```

## Notes

- **Production build & deploy**: Pushing to `main` triggers `.github/workflows/cloudflare.yml`, which installs with `pnpm install --frozen-lockfile`, builds with `@cloudflare/next-on-pages`, and deploys to Cloudflare Pages.
- **Local preview of production build**:
  ```bash
  npm run build
  npm run start
  ```
- **TypeScript note**: `src/components/theme-provider.tsx` and `src/components/ui/calendar.tsx` contain pre-existing type issues; `next.config.ts` skips type/lint checks during production builds.
