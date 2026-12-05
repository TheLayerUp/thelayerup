// Creates the homepage-reel products (prisma/data/reel-products.ts) as hidden drafts:
// price 0, stock 0, not live. Media: the full reel (plays in the gallery) and a still
// from it as the cover photo. Existing products with the same slug are left untouched.
//
//   npm run products:reels
//
// Runs against POSTGRES_PRISMA_URL, like the seed script.

import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { reelProducts } from "../prisma/data/reel-products";

const prisma = new PrismaClient();

async function main() {
  const categories = new Map(
    (await prisma.category.findMany({ select: { id: true, slug: true } })).map((c) => [c.slug, c.id])
  );

  for (const p of reelProducts) {
    if (await prisma.product.findUnique({ where: { slug: p.slug }, select: { id: true } })) {
      console.log(`exists, skipped: ${p.slug}`);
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
        color: p.color ?? null,
        price: 0,
        stock: 0,
        isActive: false,
        categoryId,
        images: {
          create: [
            { url: `/images/products/${p.slug}.webp`, altText: p.name, displayOrder: 0 },
            { url: `/media/reels/${p.slug}-full.mp4`, altText: `${p.name} video`, displayOrder: 1 },
          ],
        },
      },
    });
    console.log(`created draft: ${p.slug}`);
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
