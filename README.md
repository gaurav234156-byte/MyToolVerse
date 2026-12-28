# MyToolVerse

MyToolVerse is an all-in-one online tools website built with Next.js 15, React 19, TypeScript and Tailwind CSS. It keeps file processing in the browser for tools designed to run locally.

## Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production build

```bash
npm run build
npm run start
```

## Environment configuration

Copy `.env.example` to `.env.local` for local development. See `DEPLOYMENT.md` for Vercel setup and production verification. Optional integrations are disabled unless configured.

- `NEXT_PUBLIC_SITE_URL`: preferred canonical origin.
- `NEXT_PUBLIC_GA_ID`: Google Analytics 4 Measurement ID.
- `NEXT_PUBLIC_ADSENSE_CLIENT_ID`, `NEXT_PUBLIC_ADSENSE_HOME_SLOT`, `NEXT_PUBLIC_ADSENSE_TOOL_SLOT`: AdSense publisher and ad-unit IDs. Configure only after account approval and ad-unit creation.
- `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`: server-only contact form delivery settings. Verify the sender domain with Resend.

The contact form returns a configuration/delivery error until the mail integration is active. It does not show a false success state.

## Project structure

```text
src/app/                         App Router pages and API routes
src/components/                  Layout, shared UI, analytics and ads
src/components/tools/engines/    Client-side tool engines
src/data/categories.ts           Category definitions
src/data/tools/                  Tool catalog entries
src/data/tools-index.ts          Tool lookup, search and related tools
.env.example                     Environment variable template
DEPLOYMENT.md                    Vercel deployment and QA checklist
```

## Tool engine rules

- `isLive: true` must only be used when the tool has a real working engine.
- Tools marked coming soon are excluded from the XML sitemap and receive `noindex` metadata.
- Tool lookup uses both category and slug so duplicate slugs in separate categories do not collide.
- When adding a tool, implement and test its engine before setting `isLive: true`.

## Notes

Analytics, advertising and email delivery require the relevant environment variables and third-party account setup. AdSense approval and earnings are not guaranteed. Review the privacy policy and applicable consent requirements before enabling analytics or personalized advertising for international visitors.
