import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/page-header";
import { FaqAccordion } from "@/components/sections/faq-accordion";
import { CtaBanner } from "@/components/sections/cta-banner";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers to common questions about working with Nexora Studio.",
};

export default function FaqPage() {
  return (
    <>
      <PageHeader
        eyebrow="Questions"
        title="Frequently Asked Questions"
        description="Answers to what clients most often ask before starting a project."
      />

      <section className="bg-paper py-20 lg:py-28">
        <div className="mx-auto max-w-8xl px-6 lg:px-10">
          <FaqAccordion />
        </div>
      </section>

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
