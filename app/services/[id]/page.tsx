import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, ArrowLeft, ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/sections/page-header";
import { CtaBanner } from "@/components/sections/cta-banner";
import { Reveal, Stagger } from "@/components/ui/reveal";
import { services, getServiceById } from "@/lib/services";
import { siteConfig } from "@/lib/site-config";

type Props = { params: { id: string } };

export function generateStaticParams() {
  return services.map((service) => ({ id: service.id }));
}

export function generateMetadata({ params }: Props): Metadata {
  const service = getServiceById(params.id);
  if (!service) return {};
  return {
    title: service.name,
    description: service.summary,
  };
}

export default function ServiceDetailPage({ params }: Props) {
  const service = getServiceById(params.id);
  if (!service) notFound();

  const otherServices = services.filter((s) => s.id !== service.id).slice(0, 3);

  return (
    <>
      <PageHeader eyebrow={`Service ${service.number}`} title={service.name} description={service.description}>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-ink-200 transition-colors hover:border-white/30 hover:text-white"
          >
            <ArrowLeft className="size-3.5" />
            All Services
          </Link>
        </div>
      </PageHeader>

      <section className="bg-paper py-20 lg:py-28">
        <div className="mx-auto grid max-w-8xl gap-12 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-10">
          <div>
            <Reveal>
              <span className="flex size-14 items-center justify-center rounded-2xl gradient-brand text-white shadow-soft">
                <service.icon className="size-7" />
              </span>
              <h2 className="mt-6 font-display text-2xl font-semibold text-ink-900 sm:text-3xl">
                What's Included
              </h2>
            </Reveal>
            <Stagger className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {service.deliverables.map((item) => (
                <Reveal key={item}>
                  <div className="flex items-start gap-3 rounded-xl border border-ink-100 bg-white p-4 shadow-soft">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brand-600" />
                    <span className="text-sm text-ink-700">{item}</span>
                  </div>
                </Reveal>
              ))}
            </Stagger>
          </div>

          <div className="space-y-6">
            {service.platforms && (
              <Reveal>
                <div className="rounded-2xl border border-ink-100 bg-ink-50/60 p-6">
                  <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-ink-500">
                    Platforms We Work With
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {service.platforms.map((platform) => (
                      <span
                        key={platform}
                        className="rounded-full border border-ink-200 bg-white px-3.5 py-1.5 text-sm font-medium text-ink-800"
                      >
                        {platform}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            )}
            <Reveal delay={0.05}>
              <div className="rounded-2xl bg-ink-950 p-8 text-center">
                <h3 className="font-display text-lg font-semibold text-white">
                  Ready to get started with {service.name.toLowerCase()}?
                </h3>
                <p className="mt-2 text-sm text-ink-300">
                  Tell us about your project and we'll take it from there.
                </p>
                <Link
                  href={siteConfig.cta.primaryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-6 inline-flex items-center justify-center gap-2 rounded-full gradient-brand px-6 py-3 text-sm font-medium text-white shadow-soft transition-transform duration-300 hover:-translate-y-0.5"
                >
                  {siteConfig.cta.primaryLabel}
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-ink-100 bg-ink-50/50 py-20 lg:py-24">
        <div className="mx-auto max-w-8xl px-6 lg:px-10">
          <Reveal>
            <h2 className="font-display text-xl font-semibold text-ink-900 sm:text-2xl">
              Explore Other Services
            </h2>
          </Reveal>
          <Stagger className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {otherServices.map((other) => (
              <Reveal key={other.id}>
                <Link
                  href={`/services/${other.id}`}
                  className="group flex h-full flex-col rounded-2xl border border-ink-100 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated"
                >
                  <span className="flex size-10 items-center justify-center rounded-lg bg-ink-50 text-brand-600">
                    <other.icon className="size-5" />
                  </span>
                  <h3 className="mt-4 font-display text-base font-semibold text-ink-900">
                    {other.name}
                  </h3>
                  <p className="mt-1.5 flex-1 text-sm text-ink-500">{other.summary}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-brand-600">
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
        title="Have a project in mind?"
        description="Let's turn the idea into something real."
        primaryLabel={siteConfig.cta.primaryLabel}
        primaryHref={siteConfig.cta.primaryHref}
      />
    </>
  );
}
