# Homepage image audit

Edge, 950 CSS px viewport height. Desktop tested at 1× and tablet and phone at 2×. Each cell gives the rendered CSS box → decoded bitmap pixels from the selected currentSrc. The original hero box is shown at rest, excluding the briefly animated zoom. All images use object-fit cover.

## Previous Burst assets

Original dimensions come from the earlier full downloads. The local crops were encoded at WebP quality 89. Next.js encoded again at 75.

| File (original → local) | 1920 | 1440 | 768 | 390 |
|---|---|---|---|---|
| dumbbell-row.webp (7952×5304 → 2400×1596) | 1459×1075 → 1920×1277 | 1094×806 → 1920×1277 | 584×590 → 1920×1277 | 390×561 → 828×551 |
| black-training-tee.webp (5472×3648 → 1200²) | 400×400 → 640×640 | 295×295 → 384×384 | 155×155 → 384×384 | 168×168 → 384×384 |
| black-sports-bra.webp (5472×3648 → 1200²) | 400×400 → 640×640 | 295×295 → 384×384 | 155×155 → 384×384 | 168×168 → 384×384 |
| black-yoga-leggings.webp (6711×4474 → 1200²) | 400×400 → 640×640 | 295×295 → 384×384 | 155×155 → 384×384 | 168×168 → 384×384 |
| blue-windbreaker.webp (6871×4582 → 1200²) | 400×400 → 640×640 | 295×295 → 384×384 | 155×155 → 384×384 | 168×168 → 384×384 |
| air-bike-training.webp (7748×5168 → 1200×1363) | 549×624 → 640×727 | 410×465 → 640×727 | 215×244 → 640×727 | 351×260 → 750×852 |
| outdoor-running.webp (2086×1391 → 1200×1364) | 549×624 → 640×727 | 410×465 → 640×727 | 215×244 → 640×727 | 351×260 → 750×852 |
| stone-hoodie.webp (3840×5760 → 1200×1366) | 549×624 → 640×729 | 410×465 → 640×729 | 215×244 → 640×729 | 351×260 → 750×854 |
| overhead-press.webp (7311×4877 → 1900×1263) | 1248×801 → 1900×1263 | 936×600 → 1080×718 | 499×320 → 1080×718 | 390×320 → 828×550 |

| Group | sizes | Position, desktop / phone |
|---|---|---|
| Hero | `100vw` | 48% 50% / 47% 0% |
| Products | `(max-width:767px) 45vw, 22vw` | 50% 0% / 50% 0% |
| Activities | `(max-width:639px) 90vw, 30vw` | 50% 0% / 50% 0% |
| Campaign | `(max-width:767px) 100vw, 65vw` | 50% 0% / 14% 0% |

## Final Pexels assets

[Original and local dimensions](IMAGE_CREDITS.md). The new local masters are lossless WebP crops from the full JPEG downloads. Next.js delivers responsive copies at quality 90. No sharpening or enlargement was applied.

| File  | 1920 | 1440 | 768 | 390 |
|---|---|---|---|---|
| gym-ponytail.webp | 1267×1075 → 1920×1246 | 950×806 → 1440×934 | 507×590 → 1920×1246 | 390×475 → 1920×1246 |
| studio-training-tee.webp | 400×400 → 640×640 | 295×295 → 384×384 | 155×155 → 384×384 | 168×168 → 384×384 |
| studio-racerback.webp | 400×400 → 640×640 | 295×295 → 384×384 | 155×155 → 384×384 | 168×168 → 384×384 |
| studio-leggings.webp | 400×400 → 640×640 | 295×295 → 384×384 | 155×155 → 384×384 | 168×168 → 384×384 |
| slate-shell.webp | 400×400 → 640×640 | 295×295 → 384×384 | 155×155 → 384×384 | 168×168 → 384×384 |
| strength-grip.webp | 549×624 → 640×727 | 410×465 → 640×727 | 215×244 → 640×727 | 351×260 → 750×852 |
| city-stride.webp | 549×624 → 640×727 | 410×465 → 640×727 | 215×244 → 640×727 | 351×260 → 750×852 |
| platform-hood.webp | 549×624 → 640×727 | 410×465 → 640×727 | 215×244 → 640×727 | 351×260 → 750×852 |
| industrial-pullup.webp | 1248×801 → 1440×937 | 936×600 → 960×625 | 499×320 → 1080×703 | 390×320 → 1080×703 |

| Group | sizes | Position, desktop / phone |
|---|---|---|
| Hero | `(max-width: 767px) 880px, (max-width: 1053px) 930px, 87vw` | 50% 25% / 52% 0% |
| Products | `(max-width:767px) 47vw, 23vw` | 50% 0% / 50% 0% |
| Activities | `(max-width:639px) 93vw, 31vw` | 50% 26% / 50% 8% for Training, 50% 26% for the other two |
| Campaign | `(max-width: 500px) 500px, (max-width: 767px) 100vw, 65vw` | 50% 0% / 4% 0% |

## Findings

The original phone hero needed 1,122 px in height at 2× but received 551. Width alone underestimated the area needed to cover the tall frame. The old campaign was also short on phone height (550 vs 640). Both now meet the sampled targets. The original hero and banner masters limited detail on high-density large displays.

The four previous products had adequate grid resolution. Small portions of the original scenes were already baked into the square files, so changing CSS alone could not recover the framing. All three activity images had sufficient delivered pixels at the tested sizes, but the old running original fell below the requested source height and the wide phone cards lost the lower third of top-aligned portraits. The new framing preserves the Training grip, the runner’s upper body and the hood. The running photograph uses in-camera motion blur.

The new jacket uses a street location and the other products use neutral studio settings. They come from different photographers. The grid retains the original square cards, with a consistent cool treatment. The jacket swatch now leads with slate.
