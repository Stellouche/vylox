# VYLOX

**Engineered for motion.** VYLOX is an independent frontend portfolio project for a fictional performance sportswear collection. No products are sold, and checkout creates no order or payment.

The design pairs athletic photography with condensed italic headlines, cobalt accents and sharp edges. The goal is to carry that campaign identity through a complete shopping journey on desktop and mobile.

## Shopping experience

- Browse four Motion Series pieces, combine audience and activity filters, sort by price, or search using terms such as `womens leggings` and `blue tee`.
- Open a product in a two-column quick view or a full-screen mobile view. Select a color, size and quantity. Each product has one illustrative photograph shared by its fictional variants.
- Save favorites and manage the bag. Matching variants merge up to 99 units per size and color. The subtotal updates as quantities change.
- Navigate dialogs with the keyboard, dismiss them with Escape, and pause or resume the campaign ticker. The site respects reduced-motion preferences.

## Development

Built with Next.js App Router, React, strict TypeScript, Tailwind CSS, Motion for React and Lucide React. The catalogue lives in [app/catalog.ts](app/catalog.ts). Shopping state lives in [components/useShop.ts](components/useShop.ts).

Use Node.js 24 LTS and npm. The installed Next.js version requires Node.js 20.9 or later. No environment variables or external services are required for local development.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Check TypeScript without emitting application code |
| `npm run build` | Create the production build |
| `npm start` | Serve an existing production build |
| `npm audit` | Check locked packages against npm advisories |

## Privacy and demo behavior

The browser stores favorite product IDs and bag selections in local storage under `vylox.shopping.v1`. Clearing site data removes them. If storage is unavailable, selections last only for the current page session.

Checkout displays a demo message. It requests no contact, shipping or payment details. The newsletter validates the email in the browser, clears the input on submission and displays a demo confirmation. The application never saves or sends the address. Hosting providers may process ordinary request data such as IP addresses.

## Social sharing

The [1200 × 630 preview](app/opengraph-image.png) uses typography and brand colors. Open Graph and Twitter cards share it. The build uses `SITE_URL` first, then the Vercel production or deployment hostname, and falls back to localhost for local builds.

Once the final public domain is confirmed, set `SITE_URL` to its full HTTPS origin in the Vercel production environment, redeploy and verify both image URLs in the rendered metadata. No canonical URL is configured.

## Credits and rights

[Image credits](IMAGE_CREDITS.md) lists the nine Pexels photographs, their creators, source pages and usage restrictions. The photographs illustrate apparel categories. No athlete, photographer or clothing brand is affiliated with or endorses this project.

[Barlow Condensed](https://github.com/jpt/barlow) and [Inter](https://github.com/rsms/inter) are self-hosted through Fontsource and Next.js under the SIL Open Font License 1.1.

No open-source license is granted for the application code here. Third-party photographs, fonts and software remain subject to their own terms. Public redistribution of the individual photographic assets and trademark availability for the VYLOX name have not been independently cleared.
