"use client";

import { Users, UserCheck, MessageSquare, Layers, TrendingUp, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, Stagger } from "@/components/ui/reveal";
import { siteConfig } from "@/lib/site-config";

const points = [
  { icon: Users, label: "One team" },
  { icon: Layers, label: "Multiple specialists" },
  { icon: UserCheck, label: "One point of contact" },
  { icon: Sparkles, label: "Consistent quality" },
  { icon: MessageSquare, label: "Streamlined communication" },
  { icon: TrendingUp, label: "Scalable digital solutions" },
];

export function Trust() {
  return (
    <section className="border-b border-ink-100 bg-paper py-24 lg:py-32">
      <div className="mx-auto max-w-8xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Why Nexora"
          title="Everything You Need to Build, Launch & Grow Online."
          description="No more coordinating five different freelancers for five different parts of your project. Nexora Studio brings multiple digital skills together under one team, so your project moves forward with consistent quality and a single point of contact."
        />

        <Stagger className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {points.map((point) => (
            <Reveal key={point.label} className="group">
              <div className="flex h-full flex-col items-center gap-3 rounded-2xl border border-ink-100 bg-white px-4 py-6 text-center shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-elevated">
                <span className="flex size-11 items-center justify-center rounded-xl bg-ink-50 text-brand-600 transition-colors duration-300 group-hover:gradient-brand group-hover:text-white">
                  <point.icon className="size-5" />
                </span>
                <span className="text-sm font-medium text-ink-800">{point.label}</span>
              </div>
            </Reveal>
          ))}
        </Stagger>

        <Stagger className="mt-16 grid grid-cols-2 gap-6 border-t border-ink-100 pt-12 sm:grid-cols-4">
          {siteConfig.stats.map((stat) => (
            <Reveal key={stat.label} className="text-center sm:text-left">
              <p className="font-display text-3xl font-bold text-ink-900 sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-ink-500">{stat.label}</p>
            </Reveal>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
