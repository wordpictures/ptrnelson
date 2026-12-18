# ptrnelson
## Run locally

Requires Node 20+.

```sh
npm install
npm run dev        # dev server with hot reload (http://localhost:5173)
npm run typecheck  # route type generation + TypeScript
npm run build      # prerenders every route to static HTML in dist/client
```

`npm run preview` serves the production build from `dist/client` on http://localhost:4173.

The site is built with React 19 and React Router 7 in framework mode with `ssr: false` and prerendering, so each route ships as real HTML (`/`, `/about`, and the four `/case-studies/...` pages). Unknown URLs fall back to `__spa-fallback.html` and redirect home. `vercel.json`, `netlify.toml` and `public/_redirects` deploy `dist/client` as a static site.

Content lives in `app/content` (copy, case-study blocks, media keys). Self-hosted media lives in `public/media` and is produced by `npm run media` (`scripts/fetch-media.mjs`), which reads `scripts/media-sources.json`, writes resized WebP files, and regenerates `app/content/media-manifest.json`. `docs/unused-copy.md` archives copy from the Framer site that isn't rendered.
