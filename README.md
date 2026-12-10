# PassGuard
A browser-only educational password analyzer using zxcvbn and Web Crypto. No backend, analytics, or password persistence. Use fictional passwords on public demos. Estimates are not guarantees; no breached-password lookup is included.

## Run locally
Install Node.js, then `npm install` and `npm run dev`. Open the URL Vite prints. Run `npm test` for generator tests, `npm run build` for the production build.

## Deploy
Push source to GitHub and import the repository into Vercel using the Vite preset. Build command: npm run build. Output: dist. Do not commit node_modules.

## Architecture
index.html: UI; style.css: layout; src.js: UI and zxcvbn integration; engine.js: unbiased rejection sampling with Web Crypto and basic observations; engine.test.js: unit tests. No runtime CDN dependency: Vite bundles the estimator.
