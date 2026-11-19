# Nirva Designs — website

Astro website for Nirva Designs (Sydney building design studio). The code lives on GitHub and runs on Cloudflare's free plan. Projects and journal posts are edited in a built-in content editor (Keystatic), so no coding is needed to add them.

| What | Where |
|---|---|
| Business details (phone, address, credentials, stats) | `src/data/site.ts` |
| Service page copy and FAQs | `src/data/services.ts` |
| Testimonials and process steps | `src/data/testimonials.ts` |
| Projects | `src/content/projects/*.mdoc` (edit at `/keystatic`) |
| Journal posts | `src/content/posts/*.mdoc` (edit at `/keystatic`) |
| Colours and typography | `src/styles/global.css` |
| Logo | `src/components/Logo.astro`, `scripts/mark.mjs` |

## Run locally

```bash
npm install
npm run dev          # http://localhost:4321
```

Open **http://localhost:4321/keystatic** to add or edit projects and journal posts.

## Adding a project

1. Go to `/keystatic` → **Projects** → **Create**.
2. Fill in the name, sector, suburb, year and summary, upload the main image, and add gallery photos with alt text.
3. Write the project story (brief → response → outcome).
4. Tick **Feature on home page** if it should appear on the home page.
5. Save. In production, this commits to GitHub and the site redeploys automatically (~1–2 minutes).

Tips for SEO and AI search: use the real suburb, write a specific 1–2 sentence summary, and describe each photo in the alt text.

## Deploying (GitHub + Cloudflare, free)

**Step-by-step walkthrough with screenshots of each setting: see [DEPLOY.md](DEPLOY.md).**
Quick summary:

1. Create a GitHub repository and push this folder to it.
2. In the Cloudflare dashboard, go to **Workers & Pages → Create → Import a repository** and select the repo.
   - Build command: `npm run build`
   - Deploy command: `npx wrangler deploy`
3. Add your domain under **Settings → Domains & Routes**.
4. Add these as variables or secrets (see `.env.example`):
   - `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL`: enquiry emails ([resend.com](https://resend.com), free tier; verify your domain first)
   - `HUBSPOT_PORTAL_ID`, `HUBSPOT_FORM_GUID` (optional): send every lead into HubSpot's free CRM
   - `TURNSTILE_SECRET_KEY` (optional): spam protection. Put the matching site key in `src/data/site.ts`.
   - `PUBLIC_KEYSTATIC_GITHUB_REPO` = `your-username/your-repo`: enables the online content editor. The first visit to `/keystatic` walks you through connecting a GitHub app. It also needs the `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET` and `KEYSTATIC_SECRET` values that it generates.

## Before launch checklist

- [ ] Fill in every `TODO` in `src/data/site.ts`: phone, address, ABN, credentials (e.g. Design Practitioner registration), social links
- [ ] Replace the placeholder images (they say "PLACEHOLDER") with real photography in `src/assets/`
- [ ] Replace the 5 sample projects and 3 sample posts with real ones. Delete the samples in `/keystatic`.
- [ ] Replace the sample testimonials in `src/data/testimonials.ts` with genuine ones
- [ ] Swap in the original vector logo if available (the current mark is traced from the PNG)
- [ ] Set the final domain in `astro.config.mjs` and `src/data/site.ts`
- [ ] Set up the enquiry email (Resend) and send a test enquiry
- [ ] Google Search Console: verify the domain and submit `/sitemap-index.xml`
- [ ] Google Business Profile: same name, address and phone as the site; add its URL to `site.sameAs`
- [ ] Analytics (GA4 or Cloudflare Web Analytics). Use `/thank-you` as the conversion goal.
- [ ] Have the privacy policy (`src/pages/privacy.astro`) reviewed

## SEO and AI search features built in

- Keyword-targeted pages for each service: `/custom-home-design`, `/duplex-townhouse-design`, `/childcare-centre-design`, `/interior-design`
- Wording: never use "architect" — it is a protected title in NSW (Architects Act 2003) and Nirva Designs is a building design practice
- Schema.org structured data: ProfessionalService / LocalBusiness, Service, FAQPage, CreativeWork (projects), BlogPosting, BreadcrumbList
- `/llms.txt`: a plain-text summary of the business, services, projects and FAQs for AI assistants, rebuilt automatically
- `/robots.txt` explicitly allows AI crawlers (GPTBot, ClaudeBot, PerplexityBot and others)
- Automatic XML sitemap, canonical URLs, Open Graph images for every project and post
- Pages are pre-rendered static HTML with optimised responsive images (WebP), so they load fast
- Stats and headings are real text, not animations, so search engines read the actual numbers
