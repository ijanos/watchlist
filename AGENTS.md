Static site generator based on Astro.js that converts src/data/watchlist.json to a website with movie listings and statistics. Deployed to Cloudflare Pages.

## Tech stack

Astro, Tailwind CSS v4, TypeScript (strict), Biome (linter/formatter) + ESLint (JavaScript, TypeScript, and Astro files), Alpine.js for the main table and poster grid, Observable Plot for charts, Tabulator for the Explorer table.

## Project structure

```
src/
  components/   # Astro components (stats charts, Poster, Table, Nav, Footer)
  data/         # watchlist.json (source data) + movies.ts (typed, validated, indexed)
                # calendar.ts, statistics.ts, watchStatistics.ts, yearly.ts (date and statistics helpers)
                # movieLinks.ts (external movie links)
  integrations/ # Astro poster downloader
  layouts/      # Layout.astro base layout
  pages/        # Pages for index, stats, posters, explorer, and 404
                # JSON endpoints at /watchlist.json, /explorer.json, and /assets/explorer.[hash].json
  styles/       # global.css (Tailwind imports + component classes)
res/            # Utility scripts (update.ts for adding movies)
posters/        # Downloaded movie poster images
```

## Local setup

Before running Astro or adding movies, create the Git-ignored `res/omdbkey.js` if missing. It must export the OMDb API key as its default export, e.g. `export default 'YOUR_OMDB_KEY';`. Never commit credentials.

During Astro configuration, the poster downloader checks `posters/` and downloads missing images. Missing posters require network access and a valid key. A failed download stops startup or the build.

## Scripts

- `npm run dev` — dev server
- `npm run build` — ESLint → Biome check on `src/` → Astro check → Astro build
- `npm run lint` — Biome check on `src/` and `res/`
- `npm run lint:fix` — apply Biome fixes to `src/` and `res/`
- `npm run format` — format `src/` only
- `npm run addMovie <imdbid>` — fetch movie details from OMDb, append the movie, and sort `watchlist.json` by release date (newest first). Replace the generated watched date containing `CHECKME` with a valid `YYYY-MM-DD` date or omit the field if unknown before building.
- `npm run deploy` — build + deploy to Cloudflare Pages

## Rules

- Run `npm run lint` after every change. For application changes, also run `npm run build`. Fix all errors before considering the task done.
- Do not edit `src/data/watchlist.json` or run `npm run addMovie` unless explicitly asked to update the watchlist.
- Deploy only when explicitly requested.
- Reuse existing helpers in `src/data/` before adding new data processing logic.
- Follow `biome.jsonc` and existing code conventions. Avoid unrelated formatting changes.
- Biome allows Node.js module imports only in `src/integrations/poster-downloader.ts` and `res/**` within the linted directories.
