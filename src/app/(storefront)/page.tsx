import type { Metadata } from "next";
import { Anek_Devanagari, Anek_Latin, Anek_Tamil } from "next/font/google";
import HeroSection, { TrustList } from "@/components/home/HeroSection";
import ProductWords from "@/components/home/ProductWords";
import CategorySection from "@/components/home/CategorySection";
import HowItWorks from "@/components/home/HowItWorks";
import CTASection from "@/components/home/CTASection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import FAQSection from "@/components/home/FAQSection";
import { getFeaturedProducts, getLiveProductSlugs } from "@/server/queries/catalog";
import { reels } from "@/config/showcase";
import { site } from "@/config/site";
import { createPageMetadata } from "@/lib/seo";
import "./home.css";

// One type family across the store's three languages.
const anek = Anek_Latin({ subsets: ["latin"], axes: ["wdth"], variable: "--font-anek" });
const anekHindi = Anek_Devanagari({
  subsets: ["devanagari"],
  axes: ["wdth"],
  variable: "--font-anek-hindi",
  preload: false,
});
const anekTamil = Anek_Tamil({ subsets: ["tamil"], axes: ["wdth"], variable: "--font-anek-tamil", preload: false });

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
    <div className={`home ${anek.variable} ${anekHindi.variable} ${anekTamil.variable}`}>
      <HeroSection products={featured} liveReelProducts={liveReelProducts} />
      <section className="mx-auto max-w-[1440px] space-y-12 px-5 pt-16 sm:px-8 lg:pt-20 xl:px-16">
        <TrustList />
        <ProductWords />
      </section>
      <CategorySection />
      <HowItWorks />
      <CTASection />
      <TestimonialsSection />
      <FAQSection />
    </div>
  );
}
