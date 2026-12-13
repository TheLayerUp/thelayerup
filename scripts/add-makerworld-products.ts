// Creates the MakerWorld "Printed" collection products (prisma/data/makerworld-products.ts)
// as hidden drafts: price 0, stock 0, not live, with their exported preview photo.
// Also attaches matching preview photos to existing price-chart drafts that have no photos yet.
// Existing products and existing photos are never overwritten.
//
//   npm run products:makerworld
//
// Runs against POSTGRES_PRISMA_URL, like the seed script.

import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { chartCategories } from "../prisma/data/price-chart-products";
import { makerworldMatchedImages, makerworldProducts } from "../prisma/data/makerworld-products";

const prisma = new PrismaClient();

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
  let skipped = 0;
  for (const p of makerworldProducts) {
    if (await prisma.product.findUnique({ where: { slug: p.slug }, select: { id: true } })) {
      console.log(`exists, skipped: ${p.slug}`);
      skipped++;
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
        stock: 0,
        material: p.material,
        color: p.color ?? null,
        isActive: false,
        categoryId,
        images: {
          create: [{ url: p.image, altText: p.name, displayOrder: 0 }],
        },
      },
    });
    console.log(`created draft: ${p.slug}`);
    created++;
  }

  let photosAttached = 0;
  for (const match of makerworldMatchedImages) {
    const existing = await prisma.product.findUnique({
      where: { slug: match.slug },
      select: { id: true, name: true, _count: { select: { images: true } } },
    });
    if (!existing || existing._count.images > 0) continue;

    await prisma.productImage.create({
      data: {
        productId: existing.id,
        url: match.image,
        altText: existing.name,
        displayOrder: 0,
      },
    });
    console.log(`attached preview photo to existing draft: ${match.slug}`);
    photosAttached++;
  }

  console.log(
    `done: created ${created} draft products (${skipped} already existed), attached preview photos to ${photosAttached} existing drafts`
  );
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
