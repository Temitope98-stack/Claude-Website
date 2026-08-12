import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/page-header";
import { PortfolioFiltered } from "@/components/sections/portfolio-filtered";
import { CtaBanner } from "@/components/sections/cta-banner";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Our Work",
  description: "A sample of the digital work delivered by Nexora Studio's specialists.",
};

export default function OurWorkPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Work"
        title="Projects Built by the Studio."
        description="Filter by category to see the kind of work our specialists deliver. Replace this placeholder data with real projects, screenshots, and links as they become available."
      />

      <section className="bg-paper py-20 lg:py-28">
        <div className="mx-auto max-w-8xl px-6 lg:px-10">
          <PortfolioFiltered />
        </div>
      </section>

      <CtaBanner
        title="Have a project in mind?"
        description="Let's turn the idea into something real."
        primaryLabel={siteConfig.cta.primaryLabel}
        primaryHref={siteConfig.cta.primaryHref}
      />
    </>
  );
}
