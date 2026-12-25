import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import Marquee from "@/components/home/Marquee";
import CategorySection from "@/components/home/CategorySection";
import HowItWorks from "@/components/home/HowItWorks";
import CTASection from "@/components/home/CTASection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import FAQSection from "@/components/home/FAQSection";
import { getFeaturedProducts, getLiveProductSlugs } from "@/server/queries/catalog";
import { reels } from "@/config/showcase";
import { site } from "@/config/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: `${site.name} | 3D Printed Products, Resin Art & Custom Prints`,
  description: site.description,
  path: "/",
  banner: "home",
  absoluteTitle: true,
});

export default async function HomePage() {
  const [featured, liveReelProducts] = await Promise.all([
    getFeaturedProducts(8),
    getLiveProductSlugs(reels.flatMap((r) => (r.product ? [r.product] : []))),
  ]);

  return (
    <>
      <HeroSection products={featured} liveReelProducts={liveReelProducts} />
      {/* Padding gives the tilted ribbon room so its corners aren't clipped. */}
      <div className="overflow-hidden py-6">
        <Marquee />
      </div>
      <CategorySection />
      <HowItWorks />
      <CTASection />
      <TestimonialsSection />
      <FAQSection />
    </>
  );
}
