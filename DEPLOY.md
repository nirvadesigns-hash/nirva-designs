# Putting the site online (free)

The site runs on **Cloudflare**, with the code stored on **GitHub**. Both are free.
Once connected, every change is published automatically: save in the content
editor → the site rebuilds → the new version is live in a minute or two.

You'll need two free accounts in your own name:

| Account | What it does | Sign up |
|---|---|---|
| GitHub | Stores the website code | https://github.com/signup |
| Cloudflare | Runs the website | https://dash.cloudflare.com/sign-up |

Use the same email for both. Turn on two-factor authentication when offered.

---

## Step 1 — Put the code on GitHub ✅ done

The code lives at **https://github.com/nirvadesigns-hash/nirva-designs**, on the
`main` branch. Nothing more to do here.

To publish later changes, from the project folder:

```
git push
```

If the computer ever asks to sign in again and you are away from it, run
`git config credential.gitHubAuthModes device` first — Git then prints a short
code to type at https://github.com/login/device on your phone instead of opening
a window on the PC.

## Step 2 — Connect Cloudflare

1. Sign in at https://dash.cloudflare.com
2. In the left menu choose **Compute (Workers)** → **Workers & Pages**.
3. Click **Create** → **Import a repository**.
4. Connect your GitHub account when asked, and allow access to `nirva-designs`.
5. Select the `nirva-designs` repository.
6. Check the build settings:
   - **Build command:** `npm run build`
   - **Deploy command:** `npx wrangler deploy`
7. Click **Create and deploy**. The first build takes a few minutes.

When it finishes you get an address like `https://nirva-designs.<something>.workers.dev`.
That is your review link — it works on any device, anywhere.

## Step 3 — Lock the preview with a password

While the site still has placeholder content, keep it private.

1. In your project, go to **Settings** → **Variables and Secrets**.
2. Add a variable:
   - **Name:** `SITE_PASSWORD`
   - **Value:** a password you choose, e.g. `nirva-preview-2026`
   - **Type:** Secret
3. Save. It takes effect within seconds — no rebuild needed.

Now the site asks for a password. Leave the username blank or type anything;
only the password matters. Search engines are blocked at the same time.

**At launch:** delete the `SITE_PASSWORD` variable. The site becomes public and
open to search engines again within seconds. No code change, no rebuild.

## Step 4 — Enquiry emails

Form submissions need somewhere to go.

1. Create a free account at https://resend.com and verify your sending domain.
2. In Cloudflare → **Settings** → **Variables and Secrets**, add as **Secret**:
   - `RESEND_API_KEY` — from Resend
   - `ENQUIRY_TO_EMAIL` — where enquiries should arrive
   - `ENQUIRY_FROM_EMAIL` — e.g. `Website <enquiries@nirvadesigns.com.au>`
3. Redeploy, then send yourself a test enquiry.

Optional: add `HUBSPOT_PORTAL_ID` and `HUBSPOT_FORM_GUID` to push every enquiry
into HubSpot's free CRM, and `TURNSTILE_SECRET_KEY` for spam protection.

## Step 5 — Your own domain (when ready)

1. In Cloudflare, add `nirvadesigns.com.au` as a site and follow the steps to
   point your domain's nameservers at Cloudflare.
2. In the project: **Settings** → **Domains & Routes** → **Add** → your domain.
3. Update the domain in `astro.config.mjs` and `src/data/site.ts`, then redeploy.

## Step 6 — Editing content online

Once deployed, add `PUBLIC_KEYSTATIC_GITHUB_REPO` (value: `YOUR-USERNAME/nirva-designs`)
as a variable, and follow the prompts the first time you open `/keystatic` on the
live site. It will guide you through connecting a GitHub app and give you the three
`KEYSTATIC_*` values to add. After that you can add projects and journal posts from
any browser, and the site republishes itself.

---

## Troubleshooting

**Build failed.** Open the deployment in Cloudflare and read the log; the error is
usually in the last 20 lines. Share it with Claude.

**Password box keeps reappearing.** The password is case-sensitive, and the
username field is ignored — leave it blank or type anything. If it still will not
let you in, open **Settings** → **Variables and Secrets** and check the name is
spelled `SITE_PASSWORD` exactly.

**Changes aren't showing.** Check **Deployments** — a build may still be running or
may have failed.
