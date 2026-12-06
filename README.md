# 3CS homepage (Next.js)

The homepage for the Centre for Climate Change and Sustainability at Ashoka University, built with Next.js 16 (App Router) as a **fully static export**. It is the same design as the plain-HTML version in `../homepage`. That version is kept as the reference.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000, with live reload
npm run build      # writes the static site to out/
npm run preview    # serves out/ locally to check the production build
```

Requires Node 20 or newer.

## Deploy on Vercel (free / Hobby tier)

1. Push this folder to a GitHub repository.
2. On vercel.com, choose **Add New → Project**, import the repository and keep the defaults. Vercel detects Next.js. Leave the root directory as this folder.
3. Click **Deploy**. Every later push to `main` redeploys automatically, and pull requests get preview links.

Or from the terminal: `npx vercel` (preview), then `npx vercel --prod`.

### Why it stays inside the free tier
- **No server code.** `output: "export"` in `next.config.mjs` builds plain HTML, CSS and JS, so Vercel serves it from its CDN. There are no serverless or edge functions, so function limits are never used.
- **No image optimisation.** `images.unoptimized: true`, and the photos are already sized and compressed in `public/assets`. Vercel's Image Optimization quota is never used.
- **Fonts are self-hosted.** `next/font` downloads EB Garamond and Caveat at build time, so visitors never call Google Fonts.
- **Small pages.** The paper texture is a 9KB WebP, and the page JavaScript is one small client component.
- **Caching.** `vercel.json` gives `/assets/*` a one-week cache header, which keeps bandwidth low.

The Hobby plan is for personal, non-commercial projects. If 3CS or Ashoka hosts it officially, Vercel's terms may require the Pro plan, or the `out/` folder can be uploaded to any static host instead: Netlify, Cloudflare Pages, GitHub Pages, or Ashoka's own server.

## Project layout

```
app/
  layout.jsx        fonts (next/font), <title>, description, Open Graph tags
  page.jsx          puts the sections together, in order
  globals.css       the whole design system (tokens, layout, animations, phone styles)
components/
  SiteHeader.jsx    logo, desktop nav, phone menu
  Hero.jsx          opening screen + self-drawing river
  Journey.jsx       the six research verticals (pinned, moves sideways, one continuous line)
  FocusAreas.jsx  Stories.jsx  Events.jsx  Vision.jsx  People.jsx
  GetInvolved.jsx  Ending.jsx  SiteFooter.jsx  BrochureFab.jsx
  ClientEffects.jsx the only client component: scroll journey, line drawing, phone menu, reveals
public/assets/      photos, logo, paper texture
```

All the section components are server components that render static markup. `ClientEffects.jsx` attaches the behaviour in the browser after load. If you change the journey line in `Journey.jsx`, re-measure the `DRAWN` values in `ClientEffects.jsx`, or a chapter may look half-drawn.

## Editing content
The text and links live directly in the components, such as `People.jsx` for the team and `Events.jsx` for the event. Before launch:
- Point the "Read More" and "Explore" links at the new inner pages once they exist. They currently go to the live 3cs.ashoka.edu.in pages.
- Confirm the BEE Symposium date, and whether 3CS has its own LinkedIn and Instagram accounts. The current links come from the live site and belong to the Office of Sustainability and LiveGreen.
- Add a 1200×630 `public/og.jpg` and reference it in `metadata.openGraph.images` (set `metadataBase` to the live domain) for link previews.
