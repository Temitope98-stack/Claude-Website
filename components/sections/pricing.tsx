"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, Stagger } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Placeholder pricing — replace the "[X]" figures with real rates before launch.
const plans = [
  {
    name: "Starter",
    projectPrice: "$[X]",
    retainerPrice: "$[X]",
    description: "A focused, single-service build — great for getting one piece exactly right.",
    features: [
      "One core service (e.g. website or brand identity)",
      "Up to 2 rounds of revisions",
      "2–3 week turnaround",
      "Email support",
    ],
    cta: "Get Started",
    href: "/contact",
    highlighted: false,
  },
  {
    name: "Growth",
    projectPrice: "$[X]",
    retainerPrice: "$[X]",
    description: "Multiple disciplines working together — the most common way clients work with us.",
    features: [
      "Everything in Starter",
      "Combine 2–4 services (design, dev, marketing, content)",
      "Dedicated point of contact",
      "Priority turnaround",
      "Ongoing revisions during the engagement",
    ],
    cta: "Start Your Project",
    href: "/contact",
    highlighted: true,
  },
  {
    name: "Enterprise",
    projectPrice: "Custom",
    retainerPrice: "Custom",
    description: "An ongoing digital team for businesses that need continuous support across disciplines.",
    features: [
      "Everything in Growth",
      "Dedicated multi-specialist team",
      "Custom integrations & automations",
      "Scalable month-to-month scope",
      "Direct line to your project lead",
    ],
    cta: "Talk to Us",
    href: "/contact",
    highlighted: false,
  },
];

export function Pricing() {
  const [isRetainer, setIsRetainer] = useState(false);

  return (
    <section id="pricing" className="relative overflow-hidden bg-ink-950 py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-brand-600/15 blur-[130px]" />
      </div>

      <div className="relative mx-auto max-w-8xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Pricing"
          title="Straightforward Plans for Every Stage of Growth."
          description="Whether you need one thing done well or an ongoing digital team, there's a way to work with us that fits."
          align="center"
          dark
          className="mx-auto"
        />

        <Reveal delay={0.1} className="mt-10 flex justify-center">
          <div className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] p-1">
            <button
              type="button"
              onClick={() => setIsRetainer(false)}
              className={cn(
                "rounded-full px-5 py-2.5 text-sm font-medium transition-colors",
                !isRetainer ? "bg-white/10 text-white" : "text-ink-400 hover:text-white"
              )}
            >
              Project-Based
            </button>
            <button
              type="button"
              onClick={() => setIsRetainer(true)}
              className={cn(
                "rounded-full px-5 py-2.5 text-sm font-medium transition-colors",
                isRetainer ? "bg-white/10 text-white" : "text-ink-400 hover:text-white"
              )}
            >
              Monthly Retainer
            </button>
          </div>
        </Reveal>

        <Stagger className="mx-auto mt-14 grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-3">
          {plans.map((plan) => {
            const price = isRetainer ? plan.retainerPrice : plan.projectPrice;
            const isCustom = price === "Custom";

            return (
              <Reveal key={plan.name} className="h-full">
                <div
                  className={cn(
                    "relative flex h-full flex-col rounded-2xl border p-8 transition-all duration-300",
                    plan.highlighted
                      ? "border-white/15 bg-white/[0.05] shadow-elevated lg:scale-[1.03]"
                      : "border-white/10 bg-white/[0.02] hover:border-white/15"
                  )}
                >
                  {plan.highlighted && (
                    <span className="absolute -top-3.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-white/10 bg-ink-900 px-4 py-1.5 text-xs font-medium text-accent-400 backdrop-blur-sm">
                      <span className="size-1.5 animate-pulse rounded-full bg-accent-400" />
                      Most Popular
                    </span>
                  )}

                  <h3 className="font-display text-lg font-semibold text-white">{plan.name}</h3>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="font-display text-4xl font-bold text-white">{price}</span>
                    {!isCustom && (
                      <span className="text-sm text-ink-400">
                        {isRetainer ? "/month" : "/project"}
                      </span>
                    )}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-ink-300">{plan.description}</p>

                  <ul className="mt-6 flex-1 space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 size-4 shrink-0 text-accent-400" />
                        <span className="text-sm text-ink-200">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    href={plan.href}
                    external={false}
                    icon={false}
                    variant={plan.highlighted ? "primary" : "ghost"}
                    className={cn(
                      "mt-8 w-full",
                      !plan.highlighted && "border-white/15 text-white hover:border-white/30 hover:bg-white/5"
                    )}
                  >
                    {plan.cta}
                  </Button>
                </div>
              </Reveal>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
