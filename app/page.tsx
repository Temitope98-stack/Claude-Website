import { Hero } from "@/components/sections/hero";
import { Trust } from "@/components/sections/trust";
import { ServicesGrid } from "@/components/sections/services-grid";
import { WhyNexora } from "@/components/sections/why-nexora";
import { Pricing } from "@/components/sections/pricing";
import { PortfolioPreview } from "@/components/sections/portfolio-preview";
import { Testimonials } from "@/components/sections/testimonials";
import { CtaBanner } from "@/components/sections/cta-banner";
import { siteConfig } from "@/lib/site-config";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Trust />
      <ServicesGrid />
      <WhyNexora />
      <Pricing />
      <PortfolioPreview />
      <CtaBanner
        eyebrow="Let's Talk"
        title="Have a project in mind?"
        description="Let's turn the idea into something real."
        primaryLabel={siteConfig.cta.primaryLabel}
        primaryHref={siteConfig.cta.primaryHref}
      />
      <Testimonials />
      <CtaBanner
        eyebrow="Not Sure Where to Start?"
        title="Not sure what service you need?"
        description="Tell us what you're trying to achieve and we'll help you identify the right solution."
        primaryLabel="Talk to Nexora Studio"
        primaryHref="/contact"
        external={false}
      />
    </>
  );
}
