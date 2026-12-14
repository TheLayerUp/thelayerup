// Imports the MakerWorld "Printed" collection products (prisma/data/makerworld-products.ts)
// with their exported preview photos, and attaches matching preview photos to existing
// price-chart products that have no photos yet.
//
//   npm run products:makerworld             # creates new items as hidden drafts
//   npm run products:makerworld -- --publish # creates/publishes MakerWorld + reel items live in the shop
//
// Existing photos and prices are never overwritten.
// Runs against POSTGRES_PRISMA_URL, like the seed script.

import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { chartCategories } from "../prisma/data/price-chart-products";
import { makerworldMatchedImages, makerworldProducts, reelPublishSlugs } from "../prisma/data/makerworld-products";

const prisma = new PrismaClient();
const publish = process.argv.includes("--publish");

async function main() {
  // Ensure Figures & Toys and Masks categories exist even if products:chart hasn't run yet.
  const last = await prisma.category.aggregate({ _max: { displayOrder: true } });
  let order = (last._max.displayOrder ?? 0) + 1;
  for (const c of chartCategories) {
    if (!(await prisma.category.findUnique({ where: { slug: c.slug } }))) {
      await prisma.category.create({ data: { ...c, displayOrder: order++ } });
      console.log(`created category: ${c.slug}`);
    }
  }

  const categories = new Map(
    (await prisma.category.findMany({ select: { id: true, slug: true } })).map((c) => [c.slug, c.id])
  );

  let created = 0;
  let published = 0;
  let skipped = 0;

  for (const p of makerworldProducts) {
    const existing = await prisma.product.findUnique({
      where: { slug: p.slug },
      select: { id: true, isActive: true, stock: true, dimensions: true, isFeatured: true },
    });
    if (existing) {
      if (publish) {
        const needsUpdate =
          !existing.isActive ||
          existing.stock <= 0 ||
          (p.dimensions && !existing.dimensions) ||
          (p.featured && !existing.isFeatured);
        if (needsUpdate) {
          await prisma.product.update({
            where: { id: existing.id },
            data: {
              isActive: true,
              stock: existing.stock > 0 ? existing.stock : 10,
              ...(p.dimensions && !existing.dimensions ? { dimensions: p.dimensions } : {}),
              ...(p.featured ? { isFeatured: true } : {}),
            },
          });
          console.log(`published existing: ${p.slug}`);
          published++;
        } else {
          skipped++;
        }
      } else {
        console.log(`exists, skipped: ${p.slug}`);
        skipped++;
      }
      continue;
    }

    const categoryId = categories.get(p.category);
    if (!categoryId) throw new Error(`Unknown category "${p.category}" for ${p.slug}. Run the seed first.`);

    await prisma.product.create({
      data: {
        slug: p.slug,
        name: p.name,
        description: p.description,
        features: p.features,
        price: 0,
        stock: publish ? 10 : 0,
        material: p.material,
        color: p.color ?? null,
        dimensions: p.dimensions ?? null,
        isActive: publish,
        isFeatured: publish ? Boolean(p.featured) : false,
        categoryId,
        images: {
          create: [{ url: p.image, altText: p.name, displayOrder: 0 }],
        },
      },
    });
    console.log(`created ${publish ? "live" : "draft"}: ${p.slug}`);
    created++;
  }

  let photosAttached = 0;
  for (const match of makerworldMatchedImages) {
    const existing = await prisma.product.findUnique({
      where: { slug: match.slug },
      select: {
        id: true,
        name: true,
        isActive: true,
        stock: true,
        dimensions: true,
        _count: { select: { images: true } },
      },
    });
    if (!existing) continue;

    if (existing._count.images === 0) {
      await prisma.productImage.create({
        data: {
          productId: existing.id,
          url: match.image,
          altText: existing.name,
          displayOrder: 0,
        },
      });
      console.log(`attached preview photo: ${match.slug}`);
      photosAttached++;
    }

    if (
      publish &&
      match.publish &&
      (!existing.isActive || existing.stock <= 0 || (match.dimensions && !existing.dimensions))
    ) {
      await prisma.product.update({
        where: { id: existing.id },
        data: {
          isActive: true,
          stock: existing.stock > 0 ? existing.stock : 10,
          ...(match.dimensions && !existing.dimensions ? { dimensions: match.dimensions } : {}),
        },
      });
      console.log(`published matched item: ${match.slug}`);
      published++;
    }
  }

  if (publish) {
    for (const r of reelPublishSlugs) {
      const existing = await prisma.product.findUnique({
        where: { slug: r.slug },
        select: { id: true, isActive: true, stock: true, isFeatured: true, _count: { select: { images: true } } },
      });
      if (!existing || existing._count.images === 0) continue;
      if (!existing.isActive || existing.stock <= 0 || (r.featured && !existing.isFeatured)) {
        await prisma.product.update({
          where: { id: existing.id },
          data: {
            isActive: true,
            stock: existing.stock > 0 ? existing.stock : 10,
            ...(r.featured ? { isFeatured: true } : {}),
          },
        });
        console.log(`published reel product: ${r.slug}`);
        published++;
      }
    }
  }

  console.log(
    `done: created ${created}, published ${published}, skipped ${skipped}, attached preview photos to ${photosAttached} existing products`
  );
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
