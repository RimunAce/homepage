# Product

<!-- impeccable:product-schema 1 -->

## Platform

Web. The public address is [respire.my](https://respire.my/). The earlier site remains at [other.respire.my](https://other.respire.my/).

## Users and purpose

Respire (RimunAce) shares professional work, personal projects and diary entries here. Friends should be able to find an update or get in touch without exploring the whole portfolio. Preserve the owner’s wording and use the supplied screenshots and project descriptions. Do not invent outcomes, endorsements or statistics.

## Identity

- Respire, Developer and Forester. Kasane is the name in the masthead.
- Degree in Tropical Forestry (Technology & Industries). The owner supplied this wording and has not specified the institution or degree level. UMS is a project collaborator. Fieldwork and field photography are still ahead.
- “Live, Love, Accept. Enjoyer of many, hater of none(?).”
- GitHub [@RimunAce](https://github.com/RimunAce), Discord `respire`, email `hi@respire.my`.
- The clock shows local time in Malaysia (`Asia/Kuala_Lumpur`). Select it to compare Malaysia with the visitor’s device time zone and preview lighting. The automatic schedule uses fixed Malaysian hours: morning starts at 06:00, afternoon at 11:00, evening at 17:00 and night at 20:00. Selecting “Malaysia time” or reloading restores automatic lighting. The clock refreshes on the minute and when the tab becomes visible.

## Content and behaviour

- **Opening:** Drag the plush horizontally, use the turn buttons, or focus a control and press the left or right arrow key. Home restores the original view. Vertical touch gestures scroll the page. Turn Teto around and choose “Read tag” to enlarge the signature. Close or Escape returns to the same pose. The still remains visible while the model loads and if WebGL 2 or the GLB is unavailable.
- **Terrain:** Hover to read approximate elevation. Click or tap to pin a point, then select it again to clear. The arrow keys move the marker, Shift increases the step, and Escape clears it. Select Mt Kinabalu for a closer relief, Western Sabah to return, or Contours to show 250 m intervals. Lighting changes preserve the marker. The UMS and Penampang links lead to GreenMiles and AQUAMS.
- **Selected work:** `app/lib/work.ts` supplies the homepage and the three `/work/[slug]` pages. AQUAMS and the compliance system have local screenshots in `public/images/work/`. GreenMiles links to its public site. Each case study has a local `public/images/work/{slug}.jpg` for sharing. Retain the original `#aquams`, `#compliance-system` and `#greenmiles` links.
- **Personal projects and diary:** The owner edits the `projects` and `updates` tables in Appwrite. Projects sort by ascending `sortKey`. The `Archived` disclosure shows former domains as text because those sites have gone offline. Updates sort by descending `sortKey`. Each section has its own empty and error messages. The homepage has a five-minute revalidation interval.
- **Activity:** `app/lib/releases.ts` requests public GitHub releases for the active Appwrite projects in its list. It checks hourly with a 3.5 second timeout and keeps verified, dated release links as fallbacks. “Currently building” is the active project with the newest release, currently discord.blood. The index opens on that project. “Recently shipped” shows the two most recent releases from different projects in Malaysian time. Update the saved tags and dates when adding a repository or refreshing the fallback.
- **Malaysian headlines:** The Appwrite function `news-rotator` reads NST, Malay Mail, Malaysiakini, FMT, HMetro and Utusan about once an hour, then replaces the `news` table with up to 12 headlines. `/api/news` reads that table. The browser checks it every five minutes. If that fails it labels saved results or reports that headlines are unavailable. Visitors can advance manually. Reduced motion disables automatic rotation.
- **Webring:** The [PAKB directory](https://github.com/xjunko/webrings) supplies the sites after `respy` in ring order. Each name and charm opens the same site. The directory refreshes hourly and has a local copy for outages. New members appear in the list automatically. If one of the three illustrated neighbours leaves, the directory stands alone so nobody sees a charm for a missing site.
- **Contact:** Email and GitHub are links. Email and Discord have separate copy buttons and selectable text if clipboard access fails.

Gallery, AniList and the Music Player have been retired. Their old paths temporarily redirect to `/` so existing bookmarks still work. Some project thumbnails still live in Appwrite’s `gallery` bucket. Keep those files and the owner’s original rows intact.

## Contributions

Respire worked with government teams in Sabah to explore AI forecasts for school air quality in AQUAMS. The monitoring specialists built the equipment. The Environmental Protection Department work concerns reporting, analysis and archiving of environmental compliance records. At Universiti Malaysia Sabah, Respire contributed to GreenMiles with EcoCampus, including travel emissions calculations, safer route suggestions and the day and night system. Keep these team contributions distinct from the personal projects in Appwrite.

## Work preview sources

- **Relief:** [Mapzen Terrain Tiles on AWS](https://registry.opendata.aws/terrain-tiles/) accessed 19 December 2026. [Attribution](https://github.com/tilezen/joerd/blob/master/docs/attribution.md): global GMTED2010 and SRTM terrain data courtesy of the U.S. Geological Survey, global ETOPO1 data from the U.S. National Oceanic and Atmospheric Administration. Western Sabah uses Terrarium zoom 11, x 1683 to 1687, y 988 to 991. Mount Kinabalu uses zoom 13, x 6746 to 6750, y 3955 to 3958. Both views exaggerate vertical relief. The markers identify the campus and the area of the air example. They do not identify individual schools. The heading uses contours derived from the same Kinabalu tiles.
- **Air quality:** Adapted from the [Copernicus Atmosphere Monitoring Service global model](https://ads.atmosphere.copernicus.eu/datasets/cams-global-atmospheric-composition-forecasts) via [Open-Meteo](https://open-meteo.com/en/docs/air-quality-api), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). [Hourly series](https://air-quality-api.open-meteo.com/v1/air-quality?latitude=5.90&longitude=116.10&hourly=pm2_5&start_date=2026-11-25&end_date=2026-11-25&timezone=Asia%2FKuala_Lumpur), 25 November 2026 at 5.90° N, 116.10° E. Values are PM2.5 in µg/m³. The graph illustrates hourly model estimates. The AQUAMS screenshot separately shows its own index and running average.
- **Campus:** [© OpenStreetMap contributors, ODbL](https://www.openstreetmap.org/copyright), via GreenMiles’ public [October 2026 path graph](https://greenmilesums.respire.my/data/ums-graph.json) and [places](https://greenmilesums.respire.my/data/ums-pois.geojson). `campus.webp` and the three simplified SVG lines are saved illustrations. Daytime walking edges use flag bit 1, with distance in metres. The routes follow the shortest distance on the largest connected walking network, from node 205 near the UMS Clock Tower to 3344 (Boat House), 6164 (Masjid UMS) or 6792 (EcoCampus Lake). Distances exclude the gaps from those nodes to the landmarks. Use the public GreenMiles app for directions.

## Model credit

[Kasane Teto plush](https://sketchfab.com/3d-models/kasane-teto-plush-736f0bddd7b349c3a471e85ef7a6771f) by [MyAT](https://sketchfab.com/06romka0), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The site serves the original `public/kasane_teto_plush.glb` locally. Three.js supplies lighting, camera framing and a separate curved jacket tag using `public/images/signature.webp`. A few hair vertices extend above the visible tuft, so the viewer uses an explicit camera position. If the framing changes, refresh `public/images/teto.webp` and the social preview `public/images/respire.jpg` together. Keep the source, author, licence and modification credit in the footer.

## Search and sharing

`app/lib/site-identity.ts` supplies the public origin, description and homepage `ProfilePage` JSON-LD. The main entity is Respire (`Person`), linked to the website and GitHub. Keep the profile on `/` only. Each case study has its own title, description, canonical URL and JPEG. Check the initial HTML for the Open Graph and Twitter tags so crawlers can read them without JavaScript. The homepage uses the evening render in `public/images/respire.jpg` at 1200 × 630. Check the sitemap and `public/llms.txt` when case studies change.

## Development

Next.js 16, React 19, TypeScript, CSS Modules, Tailwind and Three.js. Use Bun to install dependencies and run `dev`, `lint` and `build`. See `.env.example` for `NEXT_PUBLIC_APPWRITE_ENDPOINT`, `NEXT_PUBLIC_APPWRITE_PROJECT_ID` and `NEXT_PUBLIC_APPWRITE_DATABASE_ID`. Check `next.config.js` when adding a new thumbnail host.

`/api/health` checks one public row from each of `projects` and `updates` in homepage order. It returns 503 if either table is empty or unreadable. Keep the separate homepage title check for availability. Project thumbnails load directly because Appwrite Sites denied writes to the Next.js image cache. Appwrite Sites injects web analytics on production domains; avoid adding a second tracker.

Keep projects, diary and footer in the initial static HTML. Streaming the project rows after the browser followed `#webring` left Chrome a full project list above the section. Check direct visits to `/#webring` as well as the header link.

Use native links for case study returns to homepage fragments. In a Next.js 16.2.9 production build, the router appended the destination fragment to the cached `/#work`, producing `/#work#aquams`. Test the return from a visit that starts on `/#work` and check the resulting URL and scroll position.

`app/lib/daylight.ts` defines the schedule and 3D light presets. `LightingProvider` keeps the clock and preview separate. Colour filters on the wordmark and stills pair opposite hue rotations around the tint so the red hair stays red at night. Check the stills with WebGL disabled as well as the live render.

`python scripts/relief.py [tile-cache]` uses NumPy, SciPy and Pillow. With an existing writable cache directory it reuses local tiles and fetches only missing ones. It writes the four shaded WebPs, a contour layer and a projected height PNG for each view under `public/images/work`. Keep the projection identical across layers. `Terrain.tsx` reads the visible slope from the 1000 × 610 PNG: 0 outside, 1 sea, codes 2 to 52 in 2 m steps from zero, then 20 m steps above 100 m. These samples are illustrative and approximate. The browser requests local assets only.

The footer starts with `public/images/keyring.webp`. On hover-capable devices with motion enabled, Three.js loads near the footer and draws on input, lighting changes or resize. The still stays clickable on touch-only devices, with reduced motion or if WebGL 2 fails. When changing `app/lib/keyring.ts` or `app/lib/charm-art.ts`, render a fresh 1600 × 1120 transparent still at rest under the afternoon light and check the link outlines in `app/components/webring.module.css` against both poses. The camera uses an 800 × 560 frame.
