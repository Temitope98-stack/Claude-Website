import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/page-header";
import { ProcessTimeline } from "@/components/sections/process-timeline";
import { CtaBanner } from "@/components/sections/cta-banner";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Process",
  description: "How a Nexora Studio project moves from discovery to launch and support.",
};

export default function ProcessPage() {
  return (
    <>
      <PageHeader
        eyebrow="How We Work"
        title="From Idea to Launch, In Five Steps."
        description="A clear, predictable process — so you always know what's happening with your project and why."
      />

      <section className="bg-paper py-20 lg:py-28">
        <div className="mx-auto max-w-8xl px-6 lg:px-10">
          <ProcessTimeline />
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
