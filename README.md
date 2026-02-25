# Minimalist Developer Portfolio

A clean, accessible developer portfolio built with **Next.js (App Router)**, **Tailwind CSS**, **Lucide React**, and **Framer Motion**.

## Tech stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Animations:** Framer Motion

## Design

- **Theme:** Dark mode
- **Font:** Inter (via `next/font/google`)
- **Colors:** Background `#0a0a0a`, Surface `#171717`, Accent `#3b82f6`

## Structure

- **Navigation** — Sticky header with blur on scroll, mobile hamburger menu
- **Hero** — Headline, sub-headline, CTA button
- **About** — Bio, profile image placeholder, skills marquee
- **Projects** — Responsive grid of cards (title, description, tech tags, GitHub link)
- **Contact** — Form, social icons, footer copyright

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Customization

- Edit project data in `src/components/Projects.tsx`
- Update social links and email in `src/components/Contact.tsx`
- Replace the About profile placeholder with a real image (e.g. use Next.js `Image` with your asset)
- Adjust colors and fonts in `tailwind.config.js` and `src/app/layout.tsx`

## Accessibility

- Semantic HTML and ARIA where needed
- Focus rings on interactive elements (`.focus-ring`)
- Screen-reader labels and `aria-*` on buttons/links
- Smooth scroll and keyboard-friendly navigation
