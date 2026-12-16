# Coconut Country Holidays

English and German Kerala Travel Journal, Find My Kerala, PDF guides and enquiry management. This is the portable application source. Generated pages and platform-specific build helpers are omitted.

## Build and test

Use Node.js 24. No package installation is needed for generation or tests.

- `npm run build` generates both languages, shared route code and the German desk.
- `npm test` rebuilds and runs the SQLite-backed tests using a simulated mail provider.
- Serve the generated public directory locally for layout review. The live APIs require the worker.

## Hosting

The hosted version runs on Sites. A separate deployment needs a bundler supporting Vite raw imports and import.meta.glob, the worker entry in worker/index.ts, static assets under public and the DB binding with the SQL migrations in order. Never expose the dashboard behind untrusted client identity headers. Use a platform that strips user-supplied identity headers and supplies verified identity before forwarding requests. Configure GUIDE_FROM and RESEND_API_KEY through the hosting provider only. Without a verified sender, email requests remain queued for manual delivery. No customer data or deployment secrets belong in Git.

## Search configuration

The build generates robots.txt, sitemap.xml, bilingual alternates, canonical URLs and structured data. Set SITE_ORIGIN to the verified production HTTPS origin before building for another domain. Redirect legacy URLs only when the replacement host is ready. Test both languages and submit the production sitemap in Search Console.
