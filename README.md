# Ashish Dabhi — Profile Card

An interactive, two-sided personal profile card built with React, TypeScript, Tailwind CSS, and Framer Motion, supporting both light and dark themes.

## Features

- **Front:** Full portrait frame with layered bottom blur, bio summary, quick details (`India`, `AI Eng.`), and `Portfolio` link.
- **Back:** Top studio portrait header, AI engineering bio, direct email (`ashishdabhi2003@gmail.com`) and phone (`+91 93282 32215`) links with clipboard copy confirmation, plus `GitHub` and `LinkedIn` links.
- **Interactions:** Smooth 3D Y-axis spring flip on click or button press, subtle desktop pointer tilt, `Escape` key return to front, `inert` handling for inactive card sides, and `prefers-reduced-motion` support.

## Assets

- `public/assets/profilepic_polo_light.jpg` — Studio portrait paired with the light theme.
- `public/assets/profilepic_polo_dark.jpg` — Studio portrait paired with the dark theme.

## Development

```bash
npm install
npm run dev
npm run lint
npm run build
```
