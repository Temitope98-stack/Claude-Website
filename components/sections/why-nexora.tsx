"use client";

import { Users, Target, Cpu, MessagesSquare, TrendingUp, CheckCircle2 } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

const reasons = [
  {
    icon: Users,
    title: "One Team, Multiple Experts",
    description: "Access different specialists without having to search for, vet, and manage multiple freelancers yourself.",
  },
  {
    icon: Target,
    title: "Built Around Your Goals",
    description: "We don't simply complete tasks — we understand what your project is trying to achieve, and work toward that.",
  },
  {
    icon: Cpu,
    title: "Creative + Technical",
    description: "We combine design, technology, marketing, and strategy, so nothing gets lost between disciplines.",
  },
  {
    icon: MessagesSquare,
    title: "Reliable Communication",
    description: "Working with a remote digital team should feel organized and straightforward — not confusing or slow.",
  },
  {
    icon: TrendingUp,
    title: "Scalable Support",
    description: "Start with one project and keep working with the team as your needs grow — no re-onboarding a new freelancer each time.",
  },
  {
    icon: CheckCircle2,
    title: "Result-Focused",
    description: "We focus on building useful digital assets and systems for your business, not unnecessary complexity.",
  },
];

export function WhyNexora() {
  return (
    <section className="bg-ink-950 py-24 lg:py-32">
      <div className="mx-auto max-w-8xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="The Difference"
          title="More Than a Freelancer. A Digital Team Behind Your Business."
          dark
        />
      </div>

      <div className="mt-14 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex w-max gap-5 px-6 lg:px-10">
          {reasons.map((reason, i) => (
            <Reveal key={reason.title} delay={i * 0.05} className="w-[19rem] shrink-0 sm:w-[22rem]">
              <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-sm transition-colors duration-300 hover:bg-white/[0.06]">
                <span className="flex size-12 items-center justify-center rounded-xl bg-white/10 text-accent-400">
                  <reason.icon className="size-6" />
                </span>
                <h3 className="mt-6 font-display text-lg font-semibold text-white">
                  {reason.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-300">
                  {reason.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
