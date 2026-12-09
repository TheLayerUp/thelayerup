# TheLayerUp website guide

The one-stop guide to the TheLayerUp store: what it is, how it's built, how to run it on your
computer, how the live site is set up, and how to look after it. Other docs go deeper on each topic;
links are at the end of each section.

_Last reviewed: 5 December 2026._

> **The GitHub repository is public.** Never commit passwords, API keys, personal emails or database
> URLs. Secrets live only in Vercel (production) and in your local `.env` / `.env.local`, which are
> git-ignored.

---

## Contents

1. [At a glance](#1-at-a-glance)
2. [Production status and open items](#2-production-status-and-open-items)
3. [How it fits together](#3-how-it-fits-together)
4. [What the site does](#4-what-the-site-does)
5. [Local development](#5-local-development)
6. [Production](#6-production)
7. [Integrations](#7-integrations)
8. [Managing the catalogue](#8-managing-the-catalogue)
9. [Day-to-day operations](#9-day-to-day-operations)
10. [Security](#10-security)
11. [Troubleshooting](#11-troubleshooting)
12. [Change history (December 2026)](#12-change-history-december-2026)
13. [Further reading](#13-further-reading)

---

## 1. At a glance

| | |
|---|---|
| **Live site** | https://www.thelayerup.in (`thelayerup.in` redirects here) |
| **Admin panel** | https://www.thelayerup.in/admin (grid icon in the navbar when signed in as admin) |
| **Health check** | https://www.thelayerup.in/api/health → `{"status":"ok"}` |
| **Code** | GitHub `TheLayerUp/thelayerup`, branch `main` (public) |
| **Hosting** | Vercel, project `thelayerup`; functions in Singapore (`sin1`) |
| **Database** | Neon Postgres, Singapore (`ap-southeast-1`), via Vercel's Neon integration |
| **Payments** | Razorpay (UPI, cards, net banking, wallets) once live keys are configured. Orders via Instagram meanwhile. |
| **Shipping** | Shiprocket (pincode checks, courier booking, labels, tracking) |
| **Email** | Resend (not yet configured in production, see [section 2](#2-production-status-and-open-items)) |
| **Stack** | Next.js 16.5 (App Router, Cache Components) · React 19 · TypeScript · Tailwind CSS 4 · Prisma 6 · Auth.js 5 · Zod |
| **Languages** | English, Hindi, Tamil (switcher in the footer) |

Business settings (contact details, COD rules, referral rewards) live in
`src/config/site.ts`:

| Setting | Current value |
|---|---|
| Shipping | Shiprocket quote based on the delivery pincode and packed order |
| Cash on delivery | Off |
| Returns window | 48 hours after delivery, for damage, defects, wrong or missing items |
| Order numbers | `TLU-XXXXXX` |
| Referrals | Off |

---

## 2. Production status and open items

State of the live site on 5 December 2026. **Fix the first two before taking real orders.**

| # | Item | Status | What to do |
|---|---|---|---|
| 1 | **Razorpay is in TEST mode** | 🔴 Live site uses `rzp_test_` keys, so online payments collect **no real money** | Complete Razorpay KYC, then follow [Switching Razorpay to live](#switching-razorpay-to-live) |
| 2 | **Emails are not sent** | 🔴 `RESEND_API_KEY` is not set in Vercel, so there are no order confirmations, shipping emails or password-reset links. Guests can't claim their orders with "Forgot password" | Follow [Resend setup](#resend-email) |
| 3 | Catalogue | 🟡 59 products, **all hidden drafts** (5 reel products + 54 from the price chart). The shop shows nothing until they're made live | For each product: add photos, check price/stock, tick **Live**. See [section 8](#8-managing-the-catalogue) |
| 4 | Reel products vs chart products | 🟡 Possible duplicates: Swirl Lamp ↔ Twist Lamp / Twisted Basket Lamp; Gopuram Glow ↔ Gopuram Frame / Temple Frame | Decide which are the same and archive or merge |
| 5 | Wavy Clock, Custom Name Sign | 🟡 Not in the price chart; still ₹0 | Set prices in the admin |
| 6 | Shiprocket | 🟢 Connected in production (pickup "Home", 600097). Wallet was funded on 5 Dec | Book one real order end to end to confirm labels and tracking |
| 7 | Coupons | 🟡 None exist in production | Create them in **Admin → Coupons** if you want launch offers |
| 8 | Google sign-in | ⚪ Off (no `GOOGLE_CLIENT_*`) | Optional, see [section 7](#google-sign-in-optional) |
| 9 | Push notifications | ⚪ Off (no VAPID keys) | Optional, see [section 7](#web-push-optional) |
| 10 | Licensed characters | 🟡 Many chart products are fan merchandise (Marvel, DC, One Piece, Naruto, Ghibli…) | Your call which to list publicly; see [section 10](#10-security) |
| 11 | Homepage social proof | ⚪ Removed (the "100+ customers" figure wasn't real) | Add real customer photos or reviews when you have them |
| 12 | Policy pages | 🟡 `/policies/terms`, `privacy`, `refunds`, `shipping` are templates | Review them; Razorpay KYC checks them |

---

## 3. How it fits together

```mermaid
flowchart LR
  IG[Instagram reels / DMs] --> Site
  subgraph Vercel["Vercel (sin1)"]
    Site[Next.js app<br/>storefront + admin + API]
    Cron[Daily cron<br/>/api/cron/cleanup]
  end
  Site <--> DB[(Neon Postgres<br/>Singapore)]
  Site <--> RZ[Razorpay<br/>checkout + webhook]
  Site <--> SR[Shiprocket<br/>rates · AWB · labels · tracking]
  Site --> RS[Resend<br/>emails]
  GH[GitHub main] -- push --> Vercel
  GH -- CI --> GH
```

- **Pages and API** are one Next.js app (`src/app`): storefront routes under `(storefront)`, sign-in
  pages under `(auth)`, the admin under `admin`, and API routes under `api` (auth, Razorpay webhook,
  search, health, cron).
- **Server code** is in `src/server`: actions (form and button handlers), queries (cached reads),
  services (orders, referrals), payments, shipping, email, auth.
- **Prices are always worked out on the server** from the database. The browser only sends product
  IDs and quantities.
- **Orders keep a snapshot** of the address, product names and prices at purchase time, so later edits
  never change old orders.
- **Caching:** product data is cached with `"use cache"` and refreshed when the admin saves a product
  or an order changes stock.

More: [architecture.md](architecture.md), [data-model.md](data-model.md), [adr/](adr/README.md).

---

## 4. What the site does

### For shoppers
- **Homepage** with Instagram reel "windows": short silent loops that open the full reel with sound in
  an on-site player, with a button to the product.
- **Shop** (`/products`): search box, category chips (Lamps, Planters, Desk & Tech, Keychains, Wall
  Art, Gifts, Figures & Toys, Masks), material filter, sort, in-stock toggle.
- **Product pages:** photo and video gallery, optional 3D model viewer, price, pincode delivery check
  (live Shiprocket estimate), reviews from verified buyers, related products.
- **Guest checkout:** no account needed. Shoppers enter email, address and phone, then pay by
  Razorpay or choose COD. Signed-in customers can use saved addresses.
- **Order tracking** at `/track` with order number + email, including live courier scans once shipped.
- **Accounts:** email/password sign-in, order history, wishlist, saved addresses, return requests,
  reviews, referral code, push notifications (when configured).
- **Custom print requests** (`/custom-order`) with an instant STL price estimate; **bulk orders**
  (`/bulk-orders`); contact form; blog; policy pages.
- **Languages:** English, Hindi, Tamil (footer switcher). Product names have optional Hindi
  translations.
- **Floating "Chat with us"** button for WhatsApp, Instagram, phone and email.

### For the store (admin)
- **Dashboard:** orders to fulfil, new custom requests, low stock, revenue chart.
- **Orders:** status changes (Printing → Shipped → Delivered, Cancelled, Refunded), each emailing the
  customer; COD confirmation; **Shiprocket panel** to book a courier, get an AWB and print the label.
- **Products:** create and edit, photos and videos, 3D model, live/hidden, featured, archive.
- **Coupons, Requests, Returns, Reviews, Analytics.**

### Guest accounts, explained
A guest's order is filed under a **passwordless customer record** for their email. If they later want
an account, they use **Forgot password** with the same email; that proves they own the inbox and
unlocks all their past orders. Registering again with that email is blocked and points them to
Forgot password. **This needs working email (Resend) in production.**

Full feature list: [features.md](features.md).

---

## 5. Local development

### Prerequisites
- **Node.js 22** (the version `package.json` pins for Vercel too).
- No Docker or Postgres install: the local database is **PGlite** (Postgres 18 compiled to
  WebAssembly), stored in `./.pglite`.
- For end-to-end tests: Google Chrome, or Playwright's bundled Chromium (see
  [Running end-to-end tests](#running-end-to-end-tests)).

### Environment files

| File | Purpose | Committed? |
|---|---|---|
| `.env.example` | Template with every variable, documented | yes |
| `.env` | Your local settings (database URL, `AUTH_SECRET`, Razorpay test keys, seed admin) | **no** |
| `.env.local` | Local overrides; currently holds the Shiprocket API login | **no** |

Next.js loads `.env.local` over `.env`. Scripts run with `tsx` (seed, product scripts) read only `.env`
through `dotenv`.

### First-time setup
```bash
npm install                       # also runs prisma generate
cp .env.example .env              # then set AUTH_SECRET:  npx auth secret
npm run db:local                  # terminal 1 — Postgres on 127.0.0.1:5433, data in ./.pglite
npm run db:migrate                # terminal 2
npm run db:seed                   # categories, 12 sample products, 2 coupons, admin user
npm run dev                       # http://localhost:3000
```
Sign in with `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD` from `.env`, then open `/admin`.

### Every day
```bash
npm run db:local     # terminal 1 (leave running)
npm run dev          # terminal 2
```
On a phone on the same Wi-Fi, open `http://<your-computer-ip>:3000`; `next.config.ts` allows LAN
origins in dev.

### Payments locally
- **No Razorpay keys in `.env`:** *test-payment mode*. The checkout shows a "Test payment mode" banner
  and orders are marked paid without charging. This mode can never run in production.
- **Razorpay test keys:** the real Razorpay test checkout (use Netbanking → "Success").

### Emails locally
Without `RESEND_API_KEY`, every email is written to `.dev-outbox/outbox.jsonl` and logged.
Password-reset links appear in the server log.

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Dev server (Turbopack) |
| `npm run build` / `npm start` | Production build / server (needs production-grade env, see [troubleshooting](#11-troubleshooting)) |
| `npm run check` | Lint + type check + formatting + unit tests. **Run before every commit** |
| `npm test` | Unit tests (Vitest) |
| `npm run test:e2e` | End-to-end browser tests (Playwright) |
| `npm run lint` · `typecheck` · `format` | Individually |
| `npm run db:local` | Start the local database |
| `npm run db:migrate` | Apply migrations |
| `npm run db:seed` | Seed categories, coupons, admin (and sample products on local DBs) |
| `npm run db:studio` | Prisma Studio, a browser UI for the database |
| `npm run products:chart` | Create the price-chart products as hidden drafts ([section 8](#8-managing-the-catalogue)) |
| `npm run products:reels` | Create the homepage-reel products as hidden drafts |
| `npm run reels:compress` | Turn raw reels in `media-src/reels/` into web clips, posters and product photos (needs `ffmpeg`) |
| `npm run art:generate` | Regenerate placeholder product art |

### Running end-to-end tests
The tests run against a dev server and a **local** database; `e2e/global-setup.ts` refuses any
non-local database.

```bash
npm run db:local && npm run dev      # in other terminals
npm run test:e2e                     # 22 tests: storefront, checkout (incl. guest on a phone), auth, admin, growth
```
- The config uses installed **Google Chrome** (`channel: "chrome"`). Without Chrome, install it or run
  `npx playwright install chromium` and drop the `channel` setting in a local copy of the config.
- Tests create users and orders in your local database. To keep your dev data clean, point them at a
  throwaway database: start a second `pglite-server` on another port, migrate and seed it, run a dev
  server against it, and set `E2E_BASE_URL`.
- Sign-up is limited to 5 per hour per IP. The suite resets rate limits at the start, and the guest test
  resets them again before it registers.

### Where code goes
| Adding… | Put it in |
|---|---|
| A page | `src/app/(storefront)/<route>/page.tsx` or `src/app/admin/…` |
| A form/button handler | `src/server/actions/<area>.ts` (validate with Zod → check session → write → revalidate) |
| A cached read | `src/server/queries/*.ts` with `"use cache"` + `cacheTag` |
| Business rules | `src/server/services/*`; pure logic in `src/lib/*` with a `*.test.ts` |
| UI text | `src/i18n/dict.ts`, in **all three** languages (`en`, `hi`, `ta`) |
| A setting | `src/config/*` |
| A new env var | `.env.example`, `src/server/env.ts` if required, `docs/configuration.md` |

**Next.js 16 note:** this version differs from older Next.js. Read the docs bundled in
`node_modules/next/dist/docs/` before changing framework-level code (see `AGENTS.md`).

More: [development.md](development.md), [testing.md](testing.md).

---

## 6. Production

### Hosting map
| Piece | Where | Notes |
|---|---|---|
| App | Vercel project `thelayerup` | Builds every push to `main`; Node 22 (from `package.json` `engines`) |
| Region | `sin1` (Singapore) | Set in `vercel.json`; must match the database region |
| Domain | `www.thelayerup.in` (primary), `thelayerup.in` → 308 redirect | `NEXT_PUBLIC_APP_URL` is `https://thelayerup.in` |
| Database | Neon (Singapore), connected through Vercel's Neon integration | Integration sets the `POSTGRES_*` / `PG*` / `DATABASE_URL*` variables |
| Cron | `/api/cron/cleanup`, daily 21:30 UTC (03:00 IST) | Deletes stale unpaid orders, expired rate limits and reset tokens |
| CI | GitHub Actions (`.github/workflows/ci.yml`) | Lint, types, unit tests, build, then Playwright E2E on a fresh database |

### Production environment variables
Set in Vercel → *Settings → Environment Variables* (names only; values never go in git):

| Variable | Set? | Notes |
|---|---|---|
| `POSTGRES_PRISMA_URL`, `DATABASE_URL_UNPOOLED` (+ other `POSTGRES_*`/`PG*`) | ✅ | From the Neon integration |
| `AUTH_SECRET` | ✅ | Rotating it signs everyone out |
| `NEXT_PUBLIC_APP_URL` | ✅ | `https://thelayerup.in` |
| `NEXT_PUBLIC_RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET` | ✅ | **Test keys**, see [section 2](#2-production-status-and-open-items) |
| `CRON_SECRET` | ✅ | |
| `EMAIL_FROM`, `STORE_NOTIFY_EMAIL` | ✅ | |
| `RESEND_API_KEY` | ❌ | **Missing: no emails are sent** |
| `SHIPROCKET_EMAIL`, `SHIPROCKET_PASSWORD`, `SHIPROCKET_PICKUP_PINCODE`, `SHIPROCKET_PICKUP_LOCATION` | ✅ | Updated 5 Dec 2026 |
| `GOOGLE_CLIENT_ID` / `_SECRET` | ❌ | Optional |
| `NEXT_PUBLIC_VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT` | ❌ | Optional (push notifications) |

The server **refuses to start** in production if the database URLs, `AUTH_SECRET`, an https
`NEXT_PUBLIC_APP_URL` or the Razorpay keys are missing. Vercel runtime logs then show
`Invalid production environment:` and name the variable. It also logs warnings for a missing
Resend key, store email or cron secret, and for Razorpay test mode.

**Changing an env var does not affect the running site until you redeploy** (Vercel → Deployments →
⋯ → Redeploy).

### Deploying
1. Commit and push to `main` (or merge a pull request).
2. Vercel runs `vercel-build` = `prisma migrate deploy && next build`. **Migrations run automatically
   before the new version goes live.**
3. Check: the commit shows a green "Vercel" status on GitHub; `/api/health` returns `ok`.

**Rollback:** Vercel → *Deployments* → the previous good deployment → **Promote to Production**
(instant). For a bad migration, restore from Neon (point-in-time restore or a branch) first.

### Running a script against the production database
Some jobs (product scripts, promoting an admin) run from your computer against production. Do this
carefully: it changes live data.

```bash
npm i -g vercel                                   # or use: npx vercel@latest …
vercel login                                      # or pass --token <token> to each command
vercel env pull /tmp/prod.env --environment=production --yes
set -a; . /tmp/prod.env; set +a                   # load it into this shell only
npm run products:chart                            # example
rm /tmp/prod.env                                  # delete the file afterwards
```
- Never pull production env into `.env` or `.env.local`; you'd point local dev at the live database.
- Prefer the admin panel for anything it can do.

### Admin users
The live site's admin account is the owner's account (set 5 Dec 2026). To add another admin, have them
register on the site, then run in the Neon SQL editor:
```sql
UPDATE "User" SET role = 'ADMIN' WHERE email = 'person@example.com';
```
They must sign out and back in. Removing the role takes effect immediately.

More: [deployment.md](deployment.md), [configuration.md](configuration.md).

---

## 7. Integrations

### Razorpay (payments)
- Vercel Production needs a Live key to start online checkout. With test keys and cash on delivery
  disabled, checkout directs customers to Instagram DMs and keeps their cart. Vercel Preview can
  exercise Razorpay with test keys.
- Checkout creates a pending order and a Razorpay order. The customer pays in the Razorpay popup,
  then the site verifies the signature and marks the order paid. A **webhook** at
  `https://www.thelayerup.in/api/razorpay/webhook` (events `payment.captured`, `order.paid`) confirms it
  again if the shopper closes the browser early. Confirmation is idempotent: whichever arrives second
  does nothing.
- Refunds are made in the Razorpay dashboard; then set the order to **Refunded** in the admin.

#### Switching Razorpay to live
1. Finish KYC and activate the Razorpay account. Review the store's contact and policy pages
   before submitting it. Enable automatic payment capture in Razorpay.
2. Razorpay dashboard in **Live mode** → *API Keys* → generate `rzp_live_…` key and secret.
3. Live mode → *Webhooks* → add `https://www.thelayerup.in/api/razorpay/webhook`, events
   `payment.captured` and `order.paid`, with a new secret. Test and live modes have separate webhooks.
4. In Vercel (Production) replace `NEXT_PUBLIC_RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`,
   `RAZORPAY_WEBHOOK_SECRET`, then **redeploy**.
5. Place a small real order. Check that Razorpay shows it as captured, the webhook delivery returns
   HTTP 200, and **Admin → Orders** shows it as paid. Refund it in Razorpay and update the order in admin.

More: [payments.md](payments.md).

### Shiprocket (shipping)
- **Rates:** enter a pincode in the cart for an estimate. Checkout uses the cheapest available
  Shiprocket courier for the packed order and rounds the rate up to a whole rupee. It refreshes
  the rate before payment and asks the shopper to review any changed total. If Shiprocket cannot
  quote the parcel, payment stays disabled. Courier booking uses the saved quote's courier and parcel.
- **Live:** pincode delivery estimate on product pages; **Book courier & get AWB** and **Print
  shipping label** on each admin order page; courier scans on `/track`.
- **Setup:** pickup location **"Home"**, pincode **600097**. Default box 20×15×10 cm
  (`SHIPROCKET_BOX_CM`). Parcel weight = sum of product `weightGrams` × quantity + 80 g packaging (250 g
  for products with no weight set).
- **Wallet:** courier bookings are paid from the Shiprocket wallet; keep it topped up.
- **Login:** the site logs in with an email and password. Shiprocket recommends a **dedicated API user**
  (Shiprocket → Settings → API → Configure → Create an API User), so changing your own password
  doesn't break the site. If you change the password, update `SHIPROCKET_PASSWORD` in Vercel and
  `.env.local`, then redeploy.
- Code: `src/server/shipping/shiprocket.ts` (contract-tested in `shiprocket.test.ts`).

### Resend (email)
Needed for order confirmations, status emails, password resets (and guest account claiming), and
store notifications.
1. In Resend, add `thelayerup.in` under **Domains**. Add the sending DNS records Resend provides at
   your DNS host, then click **Verify DNS Records** and wait for **Verified**.
2. Create a **Sending access** API key for `thelayerup.in`. In Vercel Production, set `RESEND_API_KEY`
   to that key and check that `EMAIL_FROM` is `TheLayerUp <orders@thelayerup.in>`.
3. Redeploy. Test **Forgot password** with an account you control, then check the order confirmation
   email when you test live checkout.

### Google sign-in (optional)
Google Cloud Console → OAuth client (web) → redirect URI
`https://thelayerup.in/api/auth/callback/google` → set `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`
in Vercel → redeploy. Email/password accounts are deliberately not auto-linked to Google
([ADR 0009](adr/0009-no-oauth-account-linking.md)).

### Web push (optional)
`npx web-push generate-vapid-keys` → set `NEXT_PUBLIC_VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`,
`VAPID_SUBJECT=mailto:hello@thelayerup.in` → redeploy. Customers can then opt in to order-update
notifications.

---

## 8. Managing the catalogue

### Making a product live (admin)
1. **Admin → Products** → click the product. Hidden drafts show an **Archived** badge in the list;
   that's how the list labels anything not live.
2. Fill in **Price (₹)**, **Stock**, **Weight (g)** (used for Shiprocket), and check the description.
3. **Photos & videos:** one link per line. Paths under `/public` or `https` links on allowed hosts
   (`src/config/images.ts`). A line ending in `.mp4`/`.webm` is a video. The first photo is the
   cover.
4. Tick **Live** (and **Featured on homepage** if wanted) → **Save changes**.
5. Check it in a private window.

### Price-chart products
`prisma/data/price-chart-products.ts` holds 54 retail products from *TheLayerUp Price Chart*
(30 Nov 2026) at the chart's selling price, with shipping weight, material and customer-facing copy.
`npm run products:chart` creates any that don't exist yet as hidden drafts (stock 10, no photos) and
adds the **Figures & Toys** and **Masks** categories. It never changes existing products, so it's safe
to re-run. Left out on purpose: wholesale/bulk rows, unsliced estimates and one-off custom jobs.

When the chart changes, edit prices **in the admin**. For brand-new chart items, add them to the data
file and re-run the script.

### Homepage reels
1. Put the original reel in `media-src/reels/` (git-ignored).
2. Add it to `CLIPS` in `scripts/compress-reels.mjs` (start time and length of the best moment).
3. `npm run reels:compress` → writes `public/media/reels/<slug>.mp4/.webp` (hero loop), `<slug>-full.mp4`
   (full reel with sound) and `public/images/products/<slug>.webp` (product photo).
4. Add an entry to `src/config/showcase.ts`, and to `prisma/data/reel-products.ts` if it's a product.
5. Commit and push; run `npm run products:reels` against production to create the product draft.

Reel videos are committed to git (about 27 MB today). For many more reels, consider hosting them on
Cloudinary instead.

---

## 9. Day-to-day operations

**Daily routine:**
1. Open **Admin**: check *To fulfil* and new custom requests.
2. **COD orders:** call or WhatsApp the customer to confirm before printing.
3. Set **Printing** when you start.
4. Packed: open the order → **Book courier & get AWB** → **Print shipping label** → hand to the courier.
   Then set **Shipped** (the customer is emailed with tracking, once Resend is set up).
5. **Delivered** once it arrives: COD orders are marked paid and the customer can review.

**Cancellations and refunds:** refund in Razorpay → set **Refunded** (or **Cancelled** before shipping).
Stock is returned automatically.

**Instagram orders:** send customers the product link. They can buy as guests in about a minute, on
their phone, with UPI or COD.

Full runbook, statuses and incident table: [operations.md](operations.md).

---

## 10. Security

- **Admin account:** use a long, unique password. Anyone with it can see every order and address and
  change prices. Change it if it has ever been shared in chat or email.
- **Secrets:** only in Vercel and your local env files. If one leaks: rotate it at the provider, update
  Vercel, redeploy.
- **Tokens:** delete Vercel access tokens after one-off jobs (vercel.com/account/tokens), and turn on
  two-factor sign-in for Vercel, GitHub, Razorpay and Shiprocket.
- **Built-in protections:** server-side pricing, signed Razorpay confirmation, rate limits on sign-in,
  sign-up, reset, checkout and tracking (stored in Postgres), honeypot fields on public forms,
  security headers (HSTS, frame protection), JWT sessions with the admin role re-checked against the
  database on every admin request.
- **Licensed characters:** many products are fan merchandise of trademarked characters. Selling them
  on a public storefront is more visible than through DMs; decide deliberately what to list.

More: [security.md](security.md), [../SECURITY.md](../SECURITY.md).

---

## 11. Troubleshooting

### Local

| Symptom | Cause | Fix |
|---|---|---|
| `npm run db:local` → *PGlite failed to initialize properly* | Postgres's **empty system folders** are missing from `.pglite` (copying/syncing tools often skip empty folders) | Back up `.pglite`, then recreate the folders from a fresh database: `node -e 'const {PGlite}=require("@electric-sql/pglite");(async()=>{const d=new PGlite("/tmp/pgl-fresh");await d.query("select 1");await d.close()})()'` and `(cd /tmp/pgl-fresh && find . -type d) \| while read d; do mkdir -p ".pglite/$d"; done`. Fixed this way on 5 Dec 2026 with all data intact. Last resort: delete `.pglite`, then migrate + seed |
| Prisma: *prepared statement "s0" already exists* | DB URL missing `pgbouncer=true` (PGlite shares one connection) | Keep `&pgbouncer=true` on `POSTGRES_PRISMA_URL` |
| `prisma migrate` connects but tables never appear | `DATABASE_URL_UNPOOLED` has `pgbouncer=true` with some tools | Use the URL without `pgbouncer=true` for migrations |
| "Too many attempts" while testing | Rate limits (all local traffic is one IP) | `npm run db:studio` → delete rows in `RateLimit` |
| `npm start` → 500, log says *Invalid production environment* | Production mode refuses dev secrets and test settings | Expected locally; use `npm run dev`, or a full production-style env |
| Dev server exits right after start with an advisory message | Next.js advisory notice on vulnerable versions (seen on 16.4.3) | Fixed by upgrading to 16.5.0; if it reappears, upgrade Next.js |
| Playwright: *chrome not found* | Config expects installed Google Chrome | Install Chrome, or use bundled Chromium (see [section 5](#running-end-to-end-tests)) |
| Turbopack: *Could not find the Next.js package* | Project copy with `node_modules` symlinked from outside its folder | Use a real or hard-linked `node_modules` inside the project folder |

### Production

| Symptom | Cause | Fix |
|---|---|---|
| Site 500 on every page | Missing/invalid env var after a change, or DB unreachable | Vercel runtime logs → `Invalid production environment` / Prisma errors; fix, then redeploy or promote the previous deployment |
| No emails arrive | `RESEND_API_KEY` not set (current state), domain unverified, spam | [Resend setup](#resend-email) |
| Shiprocket box says "Not connected" | One of the 3 required `SHIPROCKET_*` vars missing | Set them, redeploy |
| Shiprocket booking fails | Wrong password, empty wallet, unverified pickup, unserviceable pincode | Check Shiprocket dashboard; update `SHIPROCKET_PASSWORD` + redeploy if login fails |
| Customer paid but order shows *Awaiting payment* | Browser closed early **and** webhook failing | Razorpay → Webhooks → delivery logs; fix URL/secret; resend event |
| Admin page shows 404 | Not signed in as an admin, or role changed but not re-signed in | Sign out and back in; check `role` in the database |
| Shop is empty | All products are hidden drafts | Make products live in the admin |
| Env var change has no effect | Running deployment still has old values | Redeploy |

---

## 12. Change history (December 2026)

| Date | Commit | Change |
|---|---|---|
| 3 Dec | `a585ba2` | Version 1: storefront polish, Tamil, launch fixes |
| 5 Dec | `dc80ff6` | **Guest checkout** for Instagram shoppers; homepage reels with on-site player; reel videos in product galleries |
| 5 Dec | `a5990fc` | **Next.js 16.5.0** (security fixes for Cache Components / `use cache`, image optimisation and more) + valibot, follow-redirects |
| 5 Dec | `8853f7b` | Navbar: search and language buttons removed, profile last; language switcher moved to the footer |
| 5 Dec | `ef3f33a` | 54 price-chart products + Figures & Toys and Masks categories (`npm run products:chart`) |
| 5 Dec | (data/config) | Production: categories and 59 draft products created; owner account made admin; Shiprocket credentials set and site redeployed; GitHub remote moved to `TheLayerUp/thelayerup` |
| 5 Dec | (local) | Local PGlite database repaired (missing empty folders recreated); backup kept outside the repo |

Every commit above passed GitHub CI (lint, types, unit tests, build, Playwright E2E). The guest-checkout
and Next.js upgrade commits were also verified locally with a production build and the full Playwright
suite (22 tests, desktop + mobile).

---

## 13. Further reading

| Doc | Covers |
|---|---|
| [features.md](features.md) | Every page and admin tool |
| [architecture.md](architecture.md) | Folder structure, layers, caching, request flows |
| [data-model.md](data-model.md) | Schema, money rules, order lifecycle |
| [payments.md](payments.md) | Razorpay flow and guarantees |
| [configuration.md](configuration.md) | Every environment variable and setting |
| [development.md](development.md) | Setup, scripts, conventions |
| [testing.md](testing.md) | Unit, E2E, manual release checklist |
| [deployment.md](deployment.md) | Vercel + Neon + Resend + Razorpay setup, releases, rollback |
| [operations.md](operations.md) | Order handling, refunds, incidents |
| [security.md](security.md) | Threats and controls |
| [roadmap.md](roadmap.md) | Status and what's next |
| [adr/](adr/README.md) | Why things are built the way they are |
