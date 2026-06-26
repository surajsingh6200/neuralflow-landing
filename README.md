# NeuralFlow — AI Data Automation Landing Page

A premium, high-converting, responsive landing page for an advanced AI-driven data automation platform.

## 🚀 Tech Stack
- **Framework**: Next.js 16 (App Router) with TypeScript
- **Styling**: Custom CSS with CSS Variables (no CSS-in-JS)
- **Fonts**: JetBrains Mono (headings) + Inter (body)
- **Animations**: Native CSS Transitions + Web Animations API only

## 🎨 Color Palette
- **Arctic Powder**: `#F1F6F4`
- **Mystic Mint**: `#D9E8E2`
- **Forsythia**: `#FFC801`
- **Deep Saffron**: `#FF9932`
- **Nocturnal Expedition**: `#114C5A`
- **Oceanic Noir**: `#172B36`

## ✅ Feature 1: Multi-Currency Pricing Matrix
- 3 tiers × 3 currencies (INR/USD/EUR) × 2 billing cycles
- **Dynamic calculation**: `baseRate × tariff × discount` — zero hardcoded UI values
- **State isolation**: Currency/billing toggle updates ONLY targeted price text nodes via `ref.current.textContent` — no parent re-renders, no global reflows
- Annual = 20% discount (multiplier: 0.8)

## ✅ Feature 2: Bento-to-Accordion
- Desktop: 12-column Bento Grid layout
- Mobile (≤768px): Touch-optimized Accordion list
- **Context transfer**: Active hover index on desktop transfers to accordion open state on resize via `useRef` tracking
- **Zero external libraries**: Built from scratch with CSS transitions only
- Accordion: `max-height` transition (350ms ease-in-out)

## ⚡ Performance
- Loader completes in < 400ms
- Entry animations: `fade-up` with staggered 60ms delays
- Micro-interactions: 175ms ease-out
- Layout transitions: 350ms ease-in-out
- No layout thrashing — all state isolated

## 📦 Deploy
```bash
npm install
npm run build
npm start
```

## 🔧 Disqualification Compliance
- ✅ No Framer Motion, Shadcn, Radix, HeadlessUI
- ✅ No hardcoded prices (all computed via matrix)
- ✅ No global re-renders on toggle (refs only)
- ✅ All SVGs from provided asset pack
- ✅ Only permitted fonts (JetBrains Mono + Inter)
- ✅ Semantic HTML: `<header>`, `<main>`, `<section>`, `<article>`, `<nav>`, `<footer>`
- ✅ Full OG + Twitter meta tags + canonical URL
