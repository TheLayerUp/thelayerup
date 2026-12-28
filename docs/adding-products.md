# Adding products

1. Open **Admin → Products**.
2. Paste a MakerWorld model link and press Enter. Several links at once work too.

The photos are copied to our own storage and the name, description, category, material and weight are
filled in. Stock is set to 10 and price to 0, since prices are hidden.

## Live or hidden

A product goes live straight away when all of these are true. Otherwise it is saved hidden, with the
reason and a Publish button next to it.

- The licence allows selling prints: CC0, CC BY, CC BY-SA or CC BY-ND.
- At least one photo came through.
- AI wrote the listing (needs a free key, below). Text that was only tidied up can still contain assembly or
  repair instructions, so it waits for someone to read it and press Publish.

MakerWorld's Standard Digital File License and Exclusive License, and every NC licence, forbid selling
prints. Those need **I have permission, publish**, which records the date in `licenseConfirmedAt`. Use it only
when the designer has agreed, for example through a paid commercial membership.

## When the photos or text aren't good enough

Choose **Edit photos and text**.

- **Photos**: upload your own (a phone photo is fine), choose the cover, remove the rest.
- **Text**: with a free AI key set, AI writes each listing from the photos and source text, picks
  the best photos and leaves out screenshots. **Rewrite** does it again with your instructions.
  Without a key, MakerWorld's text is used with the printing talk taken out.

## Free AI keys

Set one or both in Vercel → Settings → Environment Variables, then redeploy.

| Key | Where to get it | Notes |
|---|---|---|
| `GEMINI_API_KEY` | [aistudio.google.com/apikey](https://aistudio.google.com/apikey) | Tried first. Keep billing off on its Google project so it stays free. |
| `OPENROUTER_API_KEY` | [openrouter.ai/settings/keys](https://openrouter.ai/settings/keys) | Backup. 50 free requests a day, 20 a minute. Only free models are used. |

If one model is busy or out of requests, the next is tried. If all are, the product is saved hidden with
tidied-up text; use **Rewrite** later. Free tiers may use what they're sent for training. Only the model's public
text and photos, and what you type in the product form, are sent. The model names are at the top of
`src/server/ai/product-copy.ts`.

## How it works

| Part | Where |
|---|---|
| Link parsing, licence rules, text clean-up | `src/lib/makerworld.ts` |
| Reading MakerWorld | `src/server/makerworld.ts` |
| Writing with AI | `src/server/ai/product-copy.ts` |
| Photo processing and storage | `src/server/media.ts`, served by `src/app/media/[file]/route.ts` |
| Creating the product | `src/server/services/product-import.ts` |

MakerWorld has no official API. The importer reads the JSON its own apps use, so it can break if they change
it; adding by hand keeps working. Pasting a link that was already added finds the existing product. The daily
cleanup job deletes stored photos that no product or order uses.
