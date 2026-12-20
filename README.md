# AveFold profile card — Ashish Dabhi

A minimal, two-sided interactive 3D personal profile card built with React, TypeScript, Tailwind CSS, Framer Motion, and React Icons. Inspired directly by the reference light and dark card layouts with subtle portfolio palette accents (`#07080B`, `#F5F1EE`, `#F97316`), kept separate from the original portfolio repository.

## Card Layout

- **Front Side:** Full-bleed vertical portrait with GPU-clipped rounded corners (`38px` inner / `46px` outer), progressive bottom frosted blur matching each theme, symmetrical verified badge, concise 2-line bio, quick details (`India`, `AI Eng`), and `Portfolio` pill CTA (`https://ashishdabhi.in`).
- **Back Side:** Top rounded portrait frame with clean surface below, orange verified badge accent, concise bio, borderless email (`ashishdabhi2003@gmail.com`) and phone (`+91 93282 32215`) lines with inline `Copied` feedback, and `GitHub` (`https://github.com/ashishdabhi019`) + `LinkedIn` (`https://linkedin.com/in/ashish-dabhi-6549b8289`) buttons.
- **3D Flip & Theme System:** Smooth Framer Motion Y-axis spring rotation on card click or flip control, subtle mouse tilt, global `Escape` flip-back, `inert` management for inactive face accessibility, and `prefers-reduced-motion` support.

## Portrait Assets

- `public/assets/profilepic_white.jpg` — Original photograph preserved unmodified.
- `public/assets/profilepic_polo.jpg` — Charcoal polo portrait edit preserving original facial identity.
- `public/assets/profilepic_polo_light.jpg` — Off-white cotton piqué polo 2:3 studio portrait used in light mode.
- `public/assets/profilepic_polo_dark.jpg` — Medium heather grey cotton piqué polo 2:3 studio portrait used in dark mode.

## Run & Build

```bash
npm install
npm run dev
npm run lint
npm run build
```
