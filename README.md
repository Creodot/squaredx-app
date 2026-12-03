# squaredx.co.uk

Marketing site for Squared X, built with Next.js (App Router), React and Tailwind CSS v4.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Pages

| Route | Source |
| --- | --- |
| `/` | `src/app/page.tsx` (seven blocks from the brief) |
| `/how-we-measure-it` | `src/app/how-we-measure-it/page.tsx` (includes the depth curve) |
| `/about` | `src/app/about/page.tsx` (**draft copy**: the brief has none for this page) |
| `/contact` | `src/app/contact/page.tsx` |

The interactive planning view (objective selector: Revenue / Margin / Clear stock) is
`src/components/PlanningRow.tsx`. Every figure in it is illustrative.

## Before launch

- **Unconfirmed figures** are rendered in amber with visible brackets by the `<Tbc>` component
  (`[£200M]`, the client description, `[X]` markets, `[5x]`). Replace each one only with a signed-off
  figure, or remove the sentence. Do not fill them with plausible numbers.
- **Databricks partner mark**: `DatabricksMark` in `src/app/page.tsx` is a placeholder. Swap in the
  official partner badge.
- **Planning view**: rebuild against the real promo-app screens (row layout, agent message format)
  once the repo is available, so the site matches what ships.
- **About page**: copy is a draft that restates the brief. Needs sign-off.
- Booking links go to the HubSpot meeting page carried over from the current site (`src/lib/site.ts`).

## SEO

Per-page metadata and canonicals, Open Graph and Twitter cards, a generated share image
(`src/app/opengraph-image.tsx`), `sitemap.xml`, `robots.txt`, web manifest, SVG favicon and
Organization / WebSite JSON-LD in the root layout.
