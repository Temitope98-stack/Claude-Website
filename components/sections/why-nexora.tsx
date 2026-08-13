"use client";

import Link from "next/link";
import { Users, Target, Cpu, MessagesSquare, ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, Stagger } from "@/components/ui/reveal";
import { services } from "@/lib/services";

export function WhyNexora() {
  return (
    <section className="bg-ink-950 py-24 lg:py-32">
      <div className="mx-auto max-w-8xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="The Difference"
          title="More Than a Freelancer. A Digital Team Behind Your Business."
          dark
        />

        <Stagger className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:auto-rows-[240px] lg:grid-cols-3">
          {/* Hero tile */}
          <Reveal className="lg:col-span-2 lg:row-span-2">
            <div className="relative flex h-full min-h-[280px] flex-col justify-end overflow-hidden rounded-2xl border border-white/10 p-8 sm:p-10">
              <div className="pointer-events-none absolute inset-0 gradient-brand opacity-90" />
              <div className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-white/10 blur-3xl" />
              <div className="relative space-y-3">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
                  <span className="size-2 animate-pulse rounded-full bg-white" />
                  One Team, Multiple Experts
                </div>
                <h3 className="font-display text-3xl font-bold text-white sm:text-4xl">
                  No More Juggling
                  <br />
                  Five Different Freelancers
                </h3>
                <p className="max-w-md text-sm leading-relaxed text-white/85 sm:text-base">
                  Access design, development, marketing, and support specialists through a
                  single point of contact — vetted, coordinated, and already working together.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Stat tile */}
          <Reveal delay={0.05}>
            <div className="relative flex h-full min-h-[180px] flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-7">
              <span className="flex size-12 items-center justify-center rounded-xl bg-accent-500/15 text-accent-400">
                <Target className="size-6" />
              </span>
              <div>
                <p className="font-display text-4xl font-bold text-white">{services.length}</p>
                <p className="mt-1 text-sm font-medium text-ink-300">
                  Disciplines under one roof
                </p>
              </div>
            </div>
          </Reveal>

          {/* Feature tile */}
          <Reveal delay={0.1}>
            <div className="flex h-full min-h-[180px] flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition-colors duration-300 hover:bg-white/[0.06]">
              <span className="flex size-12 items-center justify-center rounded-xl bg-brand-500/15 text-brand-400">
                <Cpu className="size-6" />
              </span>
              <div>
                <h4 className="font-display text-xl font-semibold text-white">
                  Creative + Technical
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-ink-300">
                  Design, technology, and strategy combined — built around what your project
                  is trying to achieve, not just the task in front of us.
                </p>
              </div>
            </div>
          </Reveal>

          {/* CTA tile */}
          <Reveal delay={0.15}>
            <Link
              href="/contact"
              className="group flex h-full min-h-[180px] flex-col justify-between rounded-2xl border border-white/10 bg-ink-900 p-7 transition-colors duration-300 hover:bg-ink-800"
            >
              <div className="flex items-start justify-between">
                <span className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-ink-200">
                  Let's Talk
                </span>
                <span className="flex size-9 items-center justify-center rounded-full bg-white/10 text-white transition-all duration-300 group-hover:rotate-45 group-hover:bg-white/20">
                  <ArrowUpRight className="size-4" />
                </span>
              </div>
              <h4 className="font-display text-xl font-semibold leading-tight text-white">
                Ready to start
                <br />
                your project?
              </h4>
            </Link>
          </Reveal>

          {/* Communication tile */}
          <Reveal delay={0.2}>
            <div className="relative flex h-full min-h-[180px] flex-col justify-center gap-3 overflow-hidden rounded-2xl border border-white/10 bg-ink-900 p-7">
              <span className="absolute right-6 top-6 flex size-3">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-400 opacity-75" />
                <span className="relative inline-flex size-3 rounded-full bg-accent-500" />
              </span>
              <span className="flex size-12 items-center justify-center rounded-xl bg-white/10 text-accent-400">
                <MessagesSquare className="size-6" />
              </span>
              <div>
                <h4 className="font-display text-xl font-semibold text-white">
                  Reliable Communication
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-ink-300">
                  Working with a remote digital team should feel organized and
                  straightforward — not confusing or slow.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Scalability tile */}
          <Reveal delay={0.25}>
            <div className="relative flex h-full min-h-[180px] flex-col justify-center gap-2 overflow-hidden rounded-2xl border border-white/10 p-7">
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand-600 to-accent-500" />
              <div className="pointer-events-none absolute -bottom-10 -right-10 size-40 rounded-full bg-white/10 blur-3xl" />
              <span className="relative flex size-12 items-center justify-center rounded-xl bg-white/15 text-white">
                <Users className="size-6" />
              </span>
              <div className="relative">
                <h4 className="font-display text-xl font-semibold text-white">
                  Scalable, Result-Focused Support
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-white/85">
                  Start with one project and keep working with the team as your needs grow —
                  no re-onboarding a new freelancer each time.
                </p>
              </div>
            </div>
          </Reveal>
        </Stagger>
      </div>
    </section>
  );
}
