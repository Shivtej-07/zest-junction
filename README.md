# zest-junction

Modern animated website for **Zest Junction Indian Restaurant** (Moskevská 415/1, 101 00 Praha 10-Vršovice, Czechia).

Built with **React**, **Vite**, **Tailwind CSS**, and **Framer Motion** — featuring English & Czech language toggle, full-bleed atmospheric photography, interactive Vegetarian Main Courses menu, real Google Maps reviews, services & payments overview, and WhatsApp table reservations.

## Run Locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production files in dist/
```

## Customise

- Update restaurant info, bilingual EN/CZ text, menu items, prices, reviews, and links in `src/data/content.js`.
- Update colors and typography tokens in `tailwind.config.js` and `src/index.css`.
- Replace dish and background imagery in `public/images/`.

## Deploy

Upload the `dist/` folder or connect this repository directly to Vercel, Netlify, or any static host (build command: `npm run build`, output directory: `dist`).
