# TheLayerUp customer-usability review

_Last updated: 15 December 2026_

## Executive summary

TheLayerUp is now a public catalogue for made-to-order 3D prints and resin work. Prices are intentionally hidden, and the main call to action is WhatsApp or Instagram rather than online checkout.

That is a sensible launch model for the current business. The website should behave like a fast, trustworthy product catalogue that reduces repetitive DMs. It should answer four questions immediately:

1. What is this product?
2. What will I receive, and can it be customised?
3. When can it reach me?
4. How do I ask for the price or place the order?

The current implementation is technically capable, but the customer experience still has unnecessary surface area. The highest-value work is content clarity, one consistent navigation model, product-source details, a shorter custom-request flow, and a reliable WhatsApp handoff.

## Current state

### Working well

- Product prices are hidden when `site.features.pricing` is disabled. Product cards show an enquiry action instead of a zero price.
- The public shop separates regular 3D prints from Resin Art.
- Product pages provide WhatsApp and Instagram enquiry buttons.
- The product page includes material, colour, dimensions and weight when available.
- Shiprocket is used for pincode-based delivery estimates and shipping-rate logic where an order is being created.
- The site communicates a 3–5 day making period and then courier transit time.
- Guest checkout remains available in the code for a future paid-checkout launch.
- Custom printing and the name designer are presented under `/customize`.
- The live deployment has a MakerWorld/reel catalogue with the confirmed product images already attached.

### Current inconsistencies to resolve

- The production site has the combined About & Contact route, while the working tree still contains a separate Contact page and a navbar entry for Contact. Keep one canonical route and remove the duplicate link.
- The current local About page is a long story page and does not contain a clear `#contact` section. A redirect to `/about#contact` is ineffective unless that anchor exists.
- The footer still contains both “About Us” and “Contact Us” in the working tree. Use one “About & Contact” link.
- Product records contain MakerWorld source URLs in TypeScript import data, but the product database model does not store or display that source URL. Customers cannot see the model details or source attribution from the product page.
- Published MakerWorld items use an artificial stock value of 10 to make made-to-order products visible. This creates false “in stock” semantics and makes inventory filters misleading.
- Custom print requests accept a public file URL, but do not accept direct image uploads. Most Instagram customers send screenshots or photos instead of a hosted STL link.
- The About page contains detailed team and origin claims without portrait assets. Keep only facts the team has approved and can maintain.

## Priority list

### P0 — fix before promoting the catalogue

| Improvement | Customer problem | Recommended change |
|---|---|---|
| One canonical navigation | Customers see duplicate About/Contact and may land on a page without the expected anchor | Keep `Shop`, `Resin Art`, `Design Your Own`, `Track Order`, and `About & Contact`. Redirect `/contact` and `/custom-order` for compatibility, but remove them from navigation. |
| Make product enquiries complete | “Ask price” alone creates another round of questions | Generate a prefilled WhatsApp message containing product name, product URL, selected colour, quantity, pincode and requested deadline. Keep Instagram as a secondary option. |
| Show MakerWorld details responsibly | A buyer cannot tell which model, dimensions or print notes apply | Store a product source URL and source title. Show a compact “Model details” section with dimensions, material, finish, included parts and a link to MakerWorld where appropriate. Do not expose internal import metadata. |
| Replace fake stock language | “In stock” and “Only 10 left” are inaccurate for made-to-order prints | Add `madeToOrder` and `leadDays` fields. Show “Made to order · ships in 3–5 days” instead of inventory counts. Keep stock only for genuinely ready-to-ship items. |
| Add real product options before taking orders | Many products need colour, finish, size or set selection | Add a small option block for colour, size/set, complete lamp vs printed parts, and painted vs unpainted. Include selected options in the WhatsApp message. |
| Make the shipping promise precise | “3–5 days” can be read as total delivery time | Use “We make it in 3–5 days. Shiprocket then estimates courier transit from your pincode.” Show the estimate only after a valid pincode. |
| Add direct photo upload for custom print | A link-only field is difficult on a phone | Accept 1–5 JPG/PNG/WebP reference images, plus an optional STL/3MF/OBJ/STEP link. State the maximum file size and tell the customer when a reply will arrive. |
| Remove claims that cannot be verified | Unverified social proof and team claims reduce trust | Remove hardcoded customer counts, ratings or guarantees unless backed by records. Use real customer photos with permission. |

### P1 — simplify the mobile buying path

| Improvement | Recommended change |
|---|---|
| Reduce the shop controls | Keep search, category and one sort control. Hide the material filter unless customers demonstrably use it. Replace technical filters with “Desk”, “Gifts”, “Home”, “Keychains” and “From reels”. |
| Improve product cards | Show one clear product image, product name, category, “Made to order”, and “Ask price”. Do not show technical material text on every card. |
| Put the enquiry action above the fold | On a product page, show title, one-sentence description, lead time, pincode check and WhatsApp enquiry before long feature lists. |
| Use a persistent mobile enquiry bar | A sticky “Ask on WhatsApp” bar is more useful than a hidden or repeated set of controls. Do not show it over the cart or checkout. |
| Shorten the About page | Use a short story, workshop location, materials, quality promise and contact buttons. Move the detailed timeline and team biographies below the primary contact action or remove them. |
| Make Contact action-first | Put WhatsApp, Instagram DM, phone, email and expected response time at the top. Keep the form optional and short. |
| Make custom print action-first | Ask for description, WhatsApp number, quantity, size/deadline and images. Move the STL calculator below the form for makers who need it. |
| Add a clear “what happens next” | After an enquiry, tell the customer that the team will confirm price, options, production time and shipping before payment. |
| Remove redundant floating UI | Ensure the chat bubble does not cover product actions, form submit buttons, cart controls or the mobile navigation. Hide it on pages where a dedicated WhatsApp action is already visible. |

### P2 — improve conversion and operations

| Improvement | Business value |
|---|---|
| DM order entry in admin | Lets Instagram and WhatsApp orders use the same customer, stock, Shiprocket and reporting records. |
| Enquiry tracking | Store source, product, selected options, pincode, quote status and follow-up date. |
| WhatsApp message templates | Provide “quote sent”, “details confirmed”, “in production”, “shipped” and “delivered” templates. Start with click-to-send links before adopting the WhatsApp Business API. |
| Product photo reviews | Ask for a photo after delivery and publish approved reviews on product pages. |
| Product link tracking | Add UTM links to each reel and a simple `/links` page for Instagram bio traffic. |
| Duplicate-product cleanup | Merge variants and reel/chart duplicates so the same lamp, coaster, gopuram or keychain does not appear several times. |
| Batch product editing | Add CSV import/export or inline editing for live status, source URL, images, material, dimensions and lead time. |
| Commercial licence review | Record the MakerWorld licence and an approval decision before selling any model. |

## Product catalogue rules

Every live product should have:

- A real TheLayerUp photo as the first image
- At least one scale or in-use image
- A short customer-facing name
- A one-sentence use case
- Material and colour options
- Dimensions and approximate packed weight
- What is included and excluded
- “Made in 3–5 days” or a product-specific lead time
- Pincode-based delivery estimate wording
- WhatsApp enquiry action with the product URL
- Source and licence information stored internally

Do not publish a MakerWorld product when the source model or commercial permission is unknown. Character and fan-art products such as Goku, One Piece, Batman, Spider-Man and similar designs need a deliberate IP decision before public promotion or payment collection.

## Recommended customer flows

### Product from Instagram

1. Customer taps a reel link.
2. Product page opens with the real photo, product name, options and lead time.
3. Customer selects colour/size and enters pincode.
4. Page shows making time and Shiprocket transit estimate.
5. Customer taps WhatsApp with a prefilled message.
6. The team confirms price, availability and final shipping charge.
7. Customer receives a payment link or UPI instructions.

### Custom print

1. Customer opens Design Your Own.
2. They choose either the name designer or Custom Print.
3. They describe the request, upload reference images, add a WhatsApp number and choose a deadline.
4. The team replies within the promised window with material, price and timeline.
5. The customer approves and pays through a link.

### Repeat order or tracking

1. Customer opens Track Order from the navbar.
2. They enter the order number and contact detail.
3. The page shows production status, courier status and the next expected update.
4. WhatsApp remains the primary support channel.

## What to remove or postpone

These features increase maintenance without helping the current inquiry-led business:

- Separate Contact and Custom Print navigation entries
- Wishlist and referral features while prices and checkout are disabled
- Newsletter signup without a real campaign workflow
- Push notifications
- A blog that is not updated regularly
- Technical material filters that customers do not use
- A 3D viewer on every product page. Load it only when a model is genuinely useful.
- Long decorative home sections that push the catalogue below the fold
- Empty categories and “0 designs” tiles
- Unverified customer counts, ratings or delivery guarantees
- Three partially translated experiences. Keep the language set that the team can maintain accurately.

## Suggested implementation order

### Week 1

1. Fix canonical About & Contact routing and the mobile menu.
2. Add product source URL, MakerWorld title, lead time and made-to-order fields.
3. Replace fake stock language and remove stock filtering for made-to-order items.
4. Add a complete WhatsApp enquiry message with options and pincode.
5. Rewrite the product page above-the-fold content.
6. Add direct reference-image upload to the custom print form.
7. Review every live product for photo quality, licence status and accurate dimensions.

### Weeks 2–3

1. Add product options and persist them in enquiries and admin orders.
2. Add a simple enquiry inbox with follow-up status.
3. Add WhatsApp templates and post-delivery review requests.
4. Shorten About & Contact and Custom Print for mobile.
5. Add UTM links for Instagram reels and measure enquiry clicks.

### Later

1. DM order entry and payment links in admin.
2. Product bundles and gift options.
3. Photo reviews and customer gallery.
4. Instagram Shopping catalogue sync.
5. Automated WhatsApp Business API updates.

## Acceptance checklist

Before calling the customer experience ready:

- [ ] Mobile menu has one About & Contact item and one Design Your Own item.
- [ ] `/contact` redirects to an actual `#contact` section.
- [ ] Every product page has a real image, source/description details and lead time.
- [ ] No made-to-order product says “Only 10 left” or implies warehouse stock.
- [ ] WhatsApp enquiry includes product URL and selected options.
- [ ] Pincode check clearly separates making time from courier time.
- [ ] Custom print accepts reference images from a phone.
- [ ] Prices remain hidden consistently in cards, product pages, search data and metadata.
- [ ] No empty categories or dead navigation links are visible.
- [ ] MakerWorld licence/IP decisions are recorded before public promotion.
- [ ] The team can answer an enquiry from one admin record without searching multiple chats.

## Evidence reviewed

- Current production routes and catalogue output on 15 December 2026
- `src/config/site.ts`
- `src/components/layout/Navbar.tsx`
- `src/components/layout/Footer.tsx`
- `src/app/(storefront)/about/page.tsx`
- `src/app/(storefront)/contact/page.tsx`
- `src/app/(storefront)/customize/page.tsx`
- `src/app/(storefront)/products/page.tsx`
- `src/app/(storefront)/products/[slug]/page.tsx`
- `src/components/catalog/ProductCard.tsx`
- `src/components/catalog/CatalogFilters.tsx`
- `src/server/queries/catalog.ts`
- `scripts/add-makerworld-products.ts`
- `prisma/schema.prisma`

This review focuses on customer usability and operational simplicity. It does not replace a legal review of MakerWorld licences, fan-art rights, payment-provider terms or courier contracts.
