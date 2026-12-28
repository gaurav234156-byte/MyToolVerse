# MyToolVerse production deployment and verification

## Environment variables

Configure these in Vercel → Project → Settings → Environment Variables. Redeploy after changing them.

- `NEXT_PUBLIC_SITE_URL`: canonical origin, e.g. `https://mytoolverse.vercel.app` (no trailing slash).
- `NEXT_PUBLIC_GA_ID`: optional GA4 Measurement ID (`G-...`).
- `NEXT_PUBLIC_ADSENSE_CLIENT_ID`: optional approved AdSense publisher ID (`ca-pub-...`). Leave unset until the site/account is ready.
- `NEXT_PUBLIC_ADSENSE_HOME_SLOT`: optional AdSense ad-unit slot ID for the homepage.
- `NEXT_PUBLIC_ADSENSE_TOOL_SLOT`: optional AdSense ad-unit slot ID for tool pages.
- `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`: required to deliver contact form submissions using Resend. Verify the sender domain in Resend before production use. Do not expose the API key with a `NEXT_PUBLIC_` prefix.

The contact form intentionally returns a visible configuration error until all three server-side mail variables are set. It never claims a message was sent when no mail provider accepted it.

## Deploy to Vercel

1. Extract this ZIP and commit the project to the Git repository connected to your Vercel project, or upload/push the updated files to that repository.
2. Confirm the project root is the directory containing `package.json`.
3. In Vercel, keep Framework Preset as Next.js. Build command: `npm run build`; install command: `npm install`.
4. Add the environment variables above under Project Settings → Environment Variables. Add public variables to Production (and Preview if desired); add Resend secrets only to server environments.
5. Deploy a Preview first. Test the preview URL before promoting to Production.
6. After production deployment, check `/`, `/sitemap.xml`, `/robots.txt`, a known live tool URL, a coming-soon tool URL, and `/contact`.
7. Submit `https://YOUR_DOMAIN/sitemap.xml` in Google Search Console. Keep `NEXT_PUBLIC_SITE_URL` aligned with the preferred canonical domain.

## Production test checklist

- [ ] `npm ci` or `npm install` completes cleanly.
- [ ] `npm run build` completes successfully.
- [ ] `npm run lint` completes (resolve any existing project lint issues separately).
- [ ] Duplicate slugs resolve using both category and slug; test `/tools/text-tools/text-to-speech` and `/tools/audio-tools/text-to-speech` if both remain in the catalog.
- [ ] A nonexistent category/slug returns the Next.js 404 page.
- [ ] Every tool marked Live has a real engine and completes a valid test case.
- [ ] Coming-soon tools display the coming-soon UI and have `noindex` metadata.
- [ ] `/sitemap.xml` contains only live tool pages and valid category pages.
- [ ] Canonical URLs use `NEXT_PUBLIC_SITE_URL` and contain no duplicate hostnames or trailing slash issues.
- [ ] Contact form rejects invalid inputs, reports delivery failure when unconfigured, and reports success only after Resend accepts the message.
- [ ] Contact form delivers to the configured inbox; check spam and sender-domain verification.
- [ ] GA4 receives a test page view when `NEXT_PUBLIC_GA_ID` is configured and consent/privacy requirements applicable to your audience are met.
- [ ] AdSense loader and ad units appear only when publisher and slot IDs are configured; verify actual serving in AdSense after approval.
- [ ] Test PDF/image tools with small, large, invalid and unsupported files.
- [ ] Test calculators with zero, negative, decimal, empty and boundary inputs.
- [ ] Test mobile layout and keyboard accessibility.
- [ ] Run Lighthouse/PageSpeed Insights on the production URL.
- [ ] Check Vercel deployment logs for runtime errors.

## Notes

- Google Analytics and AdSense are opt-in through environment variables. Add an appropriate privacy/cookie disclosure and consent mechanism where required by applicable law and Google policies, especially for visitors in the EEA/UK/Switzerland.
- AdSense requires account approval and valid ad-unit slot IDs. This code does not guarantee approval or revenue.
- Browser-side file processing can still use significant device memory. Test with realistic file sizes and explain limitations to users.
