# Configuration

## Environment variables

Copy `.env.example` → `.env` for local development. In production set these in Vercel
(*Settings → Environment Variables*). "Boot check" = the server refuses to start in production
without it (`src/server/env.ts`).

| Variable | Required in prod | Boot check | Description |
|---|---|---|---|
| `POSTGRES_PRISMA_URL` | ✅ | ✅ | Postgres URL used by the app: the **pooled** URL with `pgbouncer=true`. Set automatically by Vercel's Neon integration. |
| `DATABASE_URL_UNPOOLED` | ✅ | ✅ | Direct (non-pooled) URL — used by `prisma migrate`. Set automatically by the integration. Locally the same as `POSTGRES_PRISMA_URL`. |
| `AUTH_SECRET` | ✅ | ✅ (≥ 32 chars, not the dev value) | Signs session cookies. `npx auth secret`. Rotating it signs everyone out. |
| `AUTH_TRUST_HOST` | when not on Vercel | — | `true` when self-hosting behind a proxy. |
| `NEXT_PUBLIC_APP_URL` | ✅ | ✅ (https) | Canonical URL: `https://thelayerup.in`. Used in emails, sitemap, metadata. |
| `NEXT_PUBLIC_APP_NAME` | — | — | Brand name override (default `TheLayerUp`). |
| `NEXT_PUBLIC_RAZORPAY_KEY_ID` | ✅ | ✅ | Public by design. Use `rzp_live_…` on Vercel Production to accept online orders and `rzp_test_…` for Preview testing. |
| `RAZORPAY_KEY_SECRET` | ✅ | ✅ | Razorpay API secret. |
| `RAZORPAY_WEBHOOK_SECRET` | ✅ | ✅ | Secret of the webhook you create in the Razorpay dashboard. |
| `RESEND_API_KEY` | strongly recommended | warns | Without it no emails are sent (order confirmations, password resets). |
| `EMAIL_FROM` | with Resend | — | e.g. `TheLayerUp <orders@thelayerup.in>`; domain must be verified in Resend. |
| `STORE_NOTIFY_EMAIL` | strongly recommended | warns | Receives new orders, custom requests, contact messages, and alerts for oversold or mismatched payments. |
| `CRON_SECRET` | ✅ | warns | Bearer token Vercel Cron sends to `/api/cron/cleanup`. `openssl rand -hex 32`. |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | optional | — | Enables "Continue with Google". Redirect URI: `https://thelayerup.in/api/auth/callback/google`. |
| `SHIPROCKET_EMAIL`, `SHIPROCKET_PASSWORD`, `SHIPROCKET_PICKUP_PINCODE` | optional | — | Shiprocket API user and pickup pincode. When all three are set: live pincode ETAs on product pages, *Book courier & get AWB* and label printing on the admin order page, and courier scans on `/track`. Optional: `SHIPROCKET_PICKUP_LOCATION` (default `Primary`), `SHIPROCKET_BOX_CM` (default `20x15x10`). |
| `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD` | for `db:seed` only | — | Creates/promotes the admin. ≥ 12 chars on non-local DBs. |
| `SEED_SAMPLE_PRODUCTS` | — | — | `true` to seed the 12 sample products into a non-local DB. |

## Business configuration — `src/config/site.ts`

| Key | Purpose |
|---|---|
| `name`, `tagline`, `description` | Brand copy used in metadata and emails |
| `url` | From `NEXT_PUBLIC_APP_URL` |
| `orderPrefix` | `TLU` → `TLU-7K3QX9` |
| `contact.email / phone / whatsapp / city` | Footer, contact page, error page, emails |
| `social.instagram` | Footer link |
| `shipping.freeAbove / flatRate` | `shippingFor()` applies the flat rate below the threshold. `freeAbove: null` applies the flat rate to every order. The current rate is ₹0. |
| `cod.enabled / fee / maxOrder` | Cash on delivery. Currently **off**; checkout hides the option and the server refuses COD |
| `features.blog / newsletter / referral / wishlist / push` | Switched-off features (all `false`). The code stays; set a flag to `true` to bring one back |

## Other configuration

| File | What it controls |
|---|---|
| `src/config/images.ts` | Hosts allowed for product images (also feeds `next.config.ts` `images.remotePatterns`). Add your Cloudinary host here. |
| `src/config/india.ts` | State list for the address form |
| `src/server/security/rate-limit.ts` → `RULES` | Rate-limit budgets |
| `src/app/globals.css` | Design tokens (colours for light/dark, fonts) |
| `next.config.ts` | Cache Components, security headers, image hosts |
| `vercel.json` | Function region (`sin1`, Singapore — must match the Neon region) and cron schedule |
| `prisma/data/catalog.ts` | Sample categories/products for seeding |
