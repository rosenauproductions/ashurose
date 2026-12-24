# Claude, start here

Open this folder: `/Users/christopherrosenau/Documents/GitHub/ashurrose` (extra **r** in the folder name). GitHub repo is `rosenauproductions/ashurose`. Live site: https://www.ashurose.com.

This is the **AshurRose marketing site**, not the FamilyFlow app. Brand: **AshurRose** (software solutions company). Domain is **ashurose.com** (one r). Do not title the public site Rosenau Productions or “studio.”

DNS stays at **GoDaddy**. Microsoft 365 email is on this domain. **Do not switch nameservers to Vercel.** Public emails: info@, support@, admin@. The owner’s own mailbox never goes on the site, or in this repo, which anyone can read.

FamilyFlow is the homepage product (chores + rewards first; wall calendar supports). Hinterviewer only on `/products` → hinterviewer.com. **Start free trial** goes to the app, where signing up and paying happen.

The FamilyFlow **app** already lives at https://familyflow.ashurose.com — repo `/Users/christopherrosenau/Documents/GitHub/family-wall-calendar`. Push to `main` deploys this marketing site on Vercel. Do not force-push.

---

@AGENTS.md

# AshurRose — Claude handover

Public marketing site for **AshurRose**, a software solutions company. The homepage sells **FamilyFlow** (chores and rewards for kids, on the screens a family already has). **Hinterviewer** is a second product, listed only on `/products`.

Owner: Christopher Rosenau / Rosenau Productions (legal/ops only — not the public brand title).

This repo is **not** the FamilyFlow product app. Do not mix them up.

## Where it is

| What | Where |
|------|--------|
| Local git repo | `/Users/christopherrosenau/Documents/GitHub/ashurrose` (folder spelling: **ashurrose**, extra r) |
| GitHub | https://github.com/rosenauproductions/ashurose (repo name: **ashurose**, one r) |
| Production | https://www.ashurose.com · https://ashurose.com |
| Vercel project | `ashurose` on team **RosenauProductions** (`team_M281dwym4rgiMTX09vVUtovg`, Pro: the free plan is for non-commercial sites only) |
| FamilyFlow app | https://familyflow.ashurose.com — local `/Users/christopherrosenau/Documents/GitHub/family-wall-calendar` — GitHub `rosenauproductions/family-wall-calendar` |

Open **this** folder in Claude Code. No `.env` is required for the marketing site.

## Stack

- Next.js **16** App Router + React 19 + TypeScript + Tailwind CSS v4
- Font: **Libre Franklin** (`next/font/google`)
- Static marketing pages only — no database, no Auth.js, no API routes

Read Next.js docs under `node_modules/next/dist/docs/` before using Next APIs — this major is not the Next.js from older training data.

`AGENTS.md` is the Next.js-generated agent block. Leave it; `next dev` will recreate it if removed.

## Brand and copy rules

- Public name: **AshurRose**. Domain: **ashurose.com** (one r).
- Tagline posture: software solutions company. Footer copy: “A software solutions company.”
- **Do not** call it a studio. **Do not** use “Rosenau Productions” as the site title or header.
- FamilyFlow story order: **chores + rewards for kids first**; wall calendar and Google Calendar are supporting, not the lead.
- Homepage is FamilyFlow only. Hinterviewer belongs on `/products` and links out to https://hinterviewer.com/ — do not put Hinterviewer on `/`.
- **Start free trial** (`app/components/trial-cta.tsx`) goes to the app’s sign-in page. The links to the app and the length of the trial are in `app/links.ts`. The app decides the real trial, prices and plan contents (`src/lib/billing/plans.ts` there): change both together.
- Only promise what a new family can do today. There are no apps to download yet (App Store, Google Play or TV), so say “in the web browser” and “Add to Home Screen”.
- Public mailboxes on the site: **info@**, **support@**, **admin@**. The owner’s own mailbox stays off the site.

### Palette (live tokens in `app/globals.css`)

| Token | Hex | Use |
|-------|-----|-----|
| `--background` | `#F7FAFC` | Page mist background |
| `--foreground` | `#1C2430` | Body text |
| `--muted` | `#5C6778` | Secondary text |
| `--sky` | `#4A8BB8` | Accents / kickers |
| `--cta` | `#2B7BBF` | Buttons and emphasis |
| `--sky-deep` | `#3A6F96` | Dark sky bands |
| `--mist` | `#B7D4EA` | Soft sky wash (CSS name; not the page background) |
| `--frost` | `#EEF5FA` | Pale panels |
| `--card` | `#FFFFFF` | Cards |

Keep Libre Franklin. Keep the cool mist/sky look — do not warm the palette back toward a studio/gold site.

## DNS, email, and certificates (do not break M365)

Registrar and DNS: **GoDaddy**. Nameservers (verified): `ns03.domaincontrol.com` / `ns04.domaincontrol.com`.

**Do not switch nameservers to Vercel.** Microsoft 365 mail depends on GoDaddy DNS.

Verified records (Sep 2026):

| Record | Value |
|--------|--------|
| Apex `A` `@` | `64.29.17.1` (GoDaddy allows only one A on `@`) |
| `www` `CNAME` | `ashurose.com` (optional hygiene: `cname.vercel-dns.com` — apex A must stay) |
| `MX` | `ashurose-com.mail.protection.outlook.com` |
| `familyflow` | Vercel DNS (`*.vercel-dns-017.com`) → FamilyFlow app |

Mailboxes: info@, support@, admin@, plus the owner’s own (not public).

If Firefox shows `SEC_ERROR_UNKNOWN_ISSUER`, that was **DNSFilter / NetAlerts** intercepting TLS — not a bad Vercel certificate. Check another network or disable the filter before “fixing” certs.

Vercel project `family-wall-calendar` owns `familyflow.ashurose.com`. This marketing project owns the apex / www site. Do not attach the product app domain to this repo.

## Routes and copy

| Route | File | Role |
|-------|------|------|
| `/` | `app/page.tsx` | FamilyFlow sales homepage |
| `/familyflow` | `next.config.ts` | Old link, goes to `/` |
| `/products` | `app/products/page.tsx` | FamilyFlow + Hinterviewer |
| `/updates` | `app/updates/page.tsx` | What’s new, read from the app’s `/api/updates` |
| `/invited` | `app/invited/page.tsx` | For families invited to use FamilyFlow free. Shared by link only, kept out of search |
| Chrome | `app/components/site-chrome.tsx` | Header/footer, logo |
| Sign-up buttons | `app/components/trial-cta.tsx` | Start free trial, See plans |
| Links to the app | `app/links.ts` | Sign in, sign up, privacy, terms; trial length |
| Search and sharing | `app/layout.tsx`, `app/robots.ts`, `app/sitemap.ts` | Titles and descriptions, `https://www.ashurose.com` |
| Share picture | `app/opengraph-image.jpg` | 1200×630, what shows when someone shares a link |

Nav: Home · Features · Pricing · Products · Contact · Sign in. Phones show Pricing, Products and Sign in.

## Images — real vs temp

**Brand (keep)**

- `public/ashurrose-logo.png` — wordmark used in header/footer
- `public/icon.png`, `app/icon.png`, `app/apple-icon.png`, `app/favicon.ico`, `public/favicon.ico` — AR monogram tab icon (mist crop so it reads at small sizes)

**FamilyFlow pictures**

- `public/shots/*.webp` — taken from the app with the demo family, the Parkers. Used on `/`, `/products` and `/invited`.
- Only ever use the demo family here. This repo and everything in `public/` can be seen by anyone, used on a page or not, so no pictures from a family's own account.

**Leftover Next.js starter (unused)**

- `public/file.svg`, `globe.svg`, `window.svg`, `next.svg`, `vercel.svg`

## Run locally

```bash
cd /Users/christopherrosenau/Documents/GitHub/ashurrose
npm install
npm run dev
```

Then http://localhost:3000. No env file.

## Deploy

Push `main` to GitHub. Vercel auto-deploys this project.

```bash
git push origin main
```

Do not force-push `main`. Owner historically wants commit + push for this site when the work is meant to go live.

## Related: FamilyFlow app

Product code, kiosk wall, chores, Google Calendar, weather, and household data live in:

- Local: `/Users/christopherrosenau/Documents/GitHub/family-wall-calendar`
- GitHub: https://github.com/rosenauproductions/family-wall-calendar
- Live: https://familyflow.ashurose.com
- Handover: that repo’s `CLAUDE.md`

Marketing copy here; product behavior there. Screenshot updates for this site usually come from capturing the live wall / settings UI.

## Open next steps

1. Optional DNS hygiene: point `www` CNAME at `cname.vercel-dns.com` instead of `ashurose.com`. Leave apex `A` at `64.29.17.1`. Do not touch nameservers.
2. Remove unused starter SVGs if cleaning assets.
3. GitHub repo description still says “studio” and homepage is `ashurose.vercel.app` — stale; update on GitHub if touching repo metadata.
4. FamilyFlow **subdomain is done** (app is live). Do not rebuild that on this marketing project.
