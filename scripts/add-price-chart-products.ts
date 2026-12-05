// Creates the price-chart products (prisma/data/price-chart-products.ts) as hidden drafts:
// chart price, stock 10, not live, no photos yet. Adds the Figures & Toys and Masks
// categories if missing. Existing products with the same slug are left untouched.
//
//   npm run products:chart
//
// Runs against POSTGRES_PRISMA_URL, like the seed script.

import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { chartCategories, chartProducts } from "../prisma/data/price-chart-products";

const prisma = new PrismaClient();

async function main() {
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
  for (const p of chartProducts) {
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
        price: p.price,
        stock: 10,
        weightGrams: p.weightGrams,
        material: p.material,
        color: p.color ?? null,
        isActive: false,
        categoryId,
      },
    });
    created++;
  }
  console.log(`created ${created} draft products (${chartProducts.length} in the chart file)`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
