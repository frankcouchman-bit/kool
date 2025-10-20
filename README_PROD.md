# SEOScribe Frontend — Production Wiring

This folder is pre-configured to talk to your Worker:
- API: https://seoscribe.frank-couchman.workers.dev
- Safe UI disabled for production.

## Build & Preview
```bash
npm install
npm run build
npm run preview
```

## Deploy (Netlify)
- Publish directory: `dist`
- Environment:
  - `VITE_API_BASE=https://seoscribe.frank-couchman.workers.dev`
  - `VITE_SAFE_UI=false`

## Notes
- If preview shows a white screen, open DevTools → Console. With these patches, errors are surfaced.
- For GitHub Pages, set `VITE_BASE=/repo-name/` at build time.
