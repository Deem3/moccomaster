import { BentoFeatures } from "@/components/bento-features";
import { BrandStory } from "@/components/brand-story";
import { FinalCallToAction } from "@/components/final-call-to-action";
import { HeroSection } from "@/components/hero-section";
import { ProductShowcase } from "@/components/product-showcase";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <HeroSection />
        <BentoFeatures />
        <ProductShowcase />
        <BrandStory />
        <FinalCallToAction />
      </main>
      <SiteFooter />
    </>
  );
}
