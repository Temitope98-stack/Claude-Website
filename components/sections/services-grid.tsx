import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, Stagger } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { services } from "@/lib/services";

export function ServicesGrid() {
  return (
    <section id="services" className="border-b border-ink-100 bg-ink-50/50 py-24 lg:py-32">
      <div className="mx-auto max-w-8xl px-6 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="What We Do"
            title="Eleven Disciplines. One Studio."
            description="Design, development, digital education, marketing, creative, and support — brought together so your project doesn't need a different freelancer for every piece."
          />
          <Button href="/services" variant="ghost" size="md" icon={false} external={false} className="shrink-0">
            View All Services
          </Button>
        </div>

        <Stagger className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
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
                <h3 className="mt-5 font-display text-lg font-semibold text-ink-900">
                  {service.name}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-500">
                  {service.summary}
                </p>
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
  );
}
