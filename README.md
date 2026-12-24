# Dasu Invisible Grill – Vijayawada

Static, responsive marketing website for **Dasu Invisible Grill – Vijayawada**, built with Next.js (App Router, `output: "export"`), TypeScript, Tailwind CSS v4, Motion, and Lucide React.

## Tech Stack

- **Framework:** Next.js 15 (App Router, static HTML export to `out/`)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4
- **Animations:** Motion (`motion/react`) with reduced-motion support
- **Icons:** Lucide React
- **Hosting Compatible:** Vercel, Cloudflare Pages, or any static host

## Pre-Launch Checklist

Before going live with the production domain, confirm and update:

1. **Official Brand Logo (Integrated):** Uses the provided logo at `public/images/logo.webp` (plus `public/images/logo.png` for schema metadata and `src/app/icon.png` for the browser favicon).
2. **Production Domain & Canonical URLs:** Update `siteUrl` and set `canonicalConfirmed: true` in `src/data/site-config.ts`. This automatically enables canonical tags, `sitemap.xml`, and `robots.txt` for the confirmed domain.
3. **WhatsApp Integration (Confirmed):** Contact and WhatsApp enquiries are wired to `+91 7842174626` (`https://wa.me/917842174626`).
4. **Proposed Service Categories:** Review `proposedSubServices` in `src/data/services.ts` and keep only the service types confirmed by the business owner.
5. **Project Gallery Photography:** Replace the representative architectural reference images in `public/images/` and `src/data/gallery.ts` with genuine completed installation photographs once supplied, and update the transparency note in `src/app/gallery/page.tsx` and `src/components/GallerySection.tsx`.

## Commands

```bash
npm install
npm run dev
npm run typecheck
npm run lint
npm run build
```

The static build outputs to `out/`.

## Credits

Website Designed & Developed by Beyond Webco.
