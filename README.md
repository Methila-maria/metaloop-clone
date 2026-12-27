# Metaloop Website Clone

Premium, responsive React recreation of [metaloop.com](https://www.metaloop.com/) built with Vite, TypeScript, Tailwind CSS v4, Framer Motion, and Lucide React.

## Tech Stack
- **React 19** + **TypeScript** + **Vite**
- **Tailwind CSS v4** (`@tailwindcss/vite`) — design tokens in `src/index.css`
- **Framer Motion** — scroll reveals, parallax hero, sticky pillar transitions, modals
- **Lucide React** — UI icons

## Quick Start
```bash
npm install
npm run dev      # Start local dev server
npm run build    # Type-check (tsc -b) and build production bundle to dist/
npm run preview  # Serve dist/ locally
```

## Design Tokens (`src/index.css`)
- Primary dark background (`dblue`): `#151124`
- Alternate dark slate (`dbmarl`): `#2C293A`
- Brand accent (`mgreen`): `#52F597` (`lgreen`: `#9EF9C5`)
- Footer body links (`bcoral`): `#5B5866`
- Case study link (`linkblue`): `#3759F0`
- Fonts: `Inter` (loaded via Google Fonts in `index.html`) + custom flat-geometric SVG vector wordmarks in `src/components/BrandMark.tsx`

## Project Structure
- `index.html` — Page metadata, Google Fonts (`Inter`, `Unbounded`)
- `src/index.css` — Tailwind v4 theme tokens, marquee keyframes, base styles
- `src/data/siteData.ts` — Copy, navigation menus, `EN`/`DE`/`ES` strings, pillars, case studies, ecosystem nodes, footer links, portal mock rows
- `src/components/BrandMark.tsx` — Custom geometric SVG wordmarks (`MetaloopLogo`, `UnlimitedPotentialGraphic`, `FooterWordmark`, `EuFlagEmblem`)
- `src/components/Header.tsx` — Fixed navbar, hover/click dropdowns, language switcher, normal-flow contact bar (`+49 30 2192 5897`), mobile accordion drawer, mobile phone FAB
- `src/components/HeroSection.tsx` — Parallax foundry hero + overlapping `UNLIMITED POTENTIAL` SVG + mobile stacked layout
- `src/components/WorldMapIntro.tsx` — 3-paragraph intro over dark Europe-centered world map
- `src/components/PortalSplitSection.tsx` — Copper bales split feature section
- `src/components/PillarsSection.tsx` — Scroll-linked sticky showcase for Selling, Buying, Logistics, and Financing (with interactive Purchase Live Ledger tabs & Filter)
- `src/components/ControlVisibilitySection.tsx` — Interactive macOS-framed Metaloop Portal browser mockup
- `src/components/TrustAwardsSection.tsx` — `4×2` hairline awards grid + infinite `#2C293A` partner marquee
- `src/components/AwardLogos.tsx` / `PartnerLogos.tsx` — Vector monochrome institutional & press lockups
- `src/components/CaseStudiesSection.tsx` — Peeking horizontal carousel (6 case studies)
- `src/components/NewsletterSection.tsx` — Dual iPhone `ZINK` / `UPDATE` mockups + validated signup form
- `src/components/SustainabilitySection.tsx` — Full-bleed glass globe sustainability banner
- `src/components/EcosystemSection.tsx` — Interactive orbital SVG marketplace diagram
- `src/components/BottomCtaSection.tsx` — Closing CTA band
- `src/components/Footer.tsx` — Giant `METALOOP` wordmark band + 4-column white footer + EU Horizon 2020 attribution + copyright bar
- `src/components/Modals.tsx` — `QuoteModal`, `LoginModal`, `CaseStudyModal`, `LegalModal` (cookie settings)
- `public/images/` — 12 local industrial & nature photographs referenced as `/images/*.jpg`

## Notes
- Forms (quote request, SSO login, newsletter, cookie settings) operate client-side as interactive demos with no external backend.
- `EN` / `DE` / `ES` translates the header, CTAs, hero, and intro section; lower sections remain in English.
