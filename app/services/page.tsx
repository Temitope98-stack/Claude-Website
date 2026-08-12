import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/sections/page-header";
import { CtaBanner } from "@/components/sections/cta-banner";
import { Reveal, Stagger } from "@/components/ui/reveal";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Design, development, digital education, marketing, creative, and support — eleven disciplines under one digital studio.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="What We Do"
        title="Everything Your Digital Presence Needs, In One Place."
        description="Design + Development + Digital Education + Marketing + Creative + Support. Explore each discipline below, or reach out and we'll help you figure out where to start."
      />

      <section className="bg-paper py-20 lg:py-28">
        <div className="mx-auto max-w-8xl px-6 lg:px-10">
          <Stagger className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Reveal key={service.id} className="group">
                <Link
                  href={`/services/${service.id}`}
                  className="flex h-full flex-col rounded-2xl border border-ink-100 bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-200 hover:shadow-elevated"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex size-12 items-center justify-center rounded-xl bg-ink-50 text-brand-600 transition-colors duration-300 group-hover:gradient-brand group-hover:text-white">
                      <service.icon className="size-6" />
                    </span>
                    <span className="font-display text-sm font-semibold text-ink-300">
                      {service.number}
                    </span>
                  </div>
                  <h2 className="mt-5 font-display text-lg font-semibold text-ink-900">
                    {service.name}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-500">
                    {service.summary}
                  </p>
                  {service.platforms && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {service.platforms.slice(0, 3).map((platform) => (
                        <span key={platform} className="rounded-full bg-ink-50 px-2.5 py-1 text-xs text-ink-500">
                          {platform}
                        </span>
                      ))}
                      {service.platforms.length > 3 && (
                        <span className="rounded-full bg-ink-50 px-2.5 py-1 text-xs text-ink-500">
                          +{service.platforms.length - 3} more
                        </span>
                      )}
                    </div>
                  )}
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-brand-600">
                    Learn more
                    <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </Stagger>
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
