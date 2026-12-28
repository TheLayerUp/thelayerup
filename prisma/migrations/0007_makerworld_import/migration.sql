ALTER TABLE "Product" ADD COLUMN "sourceUrl" TEXT,
ADD COLUMN "sourceModelId" TEXT,
ADD COLUMN "sourceCreator" TEXT,
ADD COLUMN "sourceLicense" TEXT,
ADD COLUMN "licenseConfirmedAt" TIMESTAMP(3);

CREATE UNIQUE INDEX "Product_sourceModelId_key" ON "Product"("sourceModelId");

CREATE TABLE "MediaAsset" (
    "id" TEXT NOT NULL,
    "data" BYTEA NOT NULL,
    "contentType" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "MediaAsset_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "MediaAsset_createdAt_idx" ON "MediaAsset"("createdAt");

-- Products added before the importer existed: record their MakerWorld model so
-- pasting the same link again finds them instead of creating a duplicate.
UPDATE "Product" AS p SET "sourceModelId" = s.model_id, "sourceUrl" = s.url
FROM (VALUES
  ('led-christmas-tree', '2000792', 'https://makerworld.com/en/models/2000792-christmas-tree-with-star-and-decorations-led'),
  ('fractured-cup', '1669500', 'https://makerworld.com/en/models/1669500-the-fractured-cup'),
  ('minimalist-vertical-laptop-stand', '1698059', 'https://makerworld.com/en/models/1698059-fast-light-minimalist-vertical-laptop-stand'),
  ('heavy-duty-vertical-laptop-stand', '1075604', 'https://makerworld.com/en/models/1075604-laptop-vertical-stand'),
  ('galaxy-watch-under-desk-charger', '1831788', 'https://makerworld.com/en/models/1831788-samsung-galaxy-watch-under-desk-slide-out-charger'),
  ('minimalist-desk-organizer', '3050610', 'https://makerworld.com/en/models/3050610-minimalist-desk-organizer-phone-stand-pen-holder'),
  ('einstein-rosen-bridge-sculpture', '3075445', 'https://makerworld.com/en/models/3075445-einstein-rosen-bridge-geometry-optical-sculpture'),
  ('daisy-keychain', '3010296', 'https://makerworld.com/en/models/3010296-daisy-keychain-no-ams-no-supports'),
  ('spider-man-light-switch-decor', '139078', 'https://makerworld.com/en/models/139078-light-switch-decor-spiderman'),
  ('corner-spider-web-decor', '3371524', 'https://makerworld.com/en/models/3371524-corner-spider-web-with-realistic-hanging-spider'),
  ('toothbrush-head-case', '1188207', 'https://makerworld.com/en/models/1188207-toothbrush-case'),
  ('sliding-toothbrush-travel-box', '3160419', 'https://makerworld.com/en/models/3160419-storage-toothbrush-box-sliding-closure'),
  ('thumb-book-page-holder', '1687004', 'https://makerworld.com/en/models/1687004-book-page-holder-v3'),
  ('frost-rose-ring', '3041489', 'https://makerworld.com/en/models/3041489-su-shuang-mei-que-frost-rose-sanctum'),
  ('rose-bookmark', '3188793', 'https://makerworld.com/en/models/3188793-rose-bookmark-only-3g-fast-print'),
  ('owl-moon-hair-brooch', '2445691', 'https://makerworld.com/en/models/2445691-hair_brooch_002'),
  ('butterfly-hair-pin', '2380774', 'https://makerworld.com/en/models/2380774-butterfly-hair-pin'),
  ('mini-articulated-shark', '2215005', 'https://makerworld.com/en/models/2215005-mini-shark-articulated'),
  ('project-hail-mary-rocky-figure', '2584372', 'https://makerworld.com/en/models/2584372-project-hail-mary-figure-best-print-profile'),
  ('mini-infinite-cube', '1109116', 'https://makerworld.com/en/models/1109116-mini-infinite-cube'),
  ('goku-wall-art', '2660795', 'https://makerworld.com/en/models/2660795-wall-art-goku'),
  ('batarang', '772402', 'https://makerworld.com/en/models/772402-batarang-box-cutter'),
  ('temple-frame', '3160738', 'https://makerworld.com/en/models/3160738-temple-gopuram-2d-frame-wall-decor'),
  ('one-piece-coasters-full-set', '2392032', 'https://makerworld.com/en/models/2392032-one-piece-coaster-set-holder-fanart-24-designs')
) AS s(slug, model_id, url)
WHERE p."slug" = s.slug;
