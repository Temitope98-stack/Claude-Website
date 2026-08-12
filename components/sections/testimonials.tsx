"use client";

import { Quote, Star } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { testimonials } from "@/lib/testimonials";

export function Testimonials() {
  return (
    <section className="border-b border-ink-100 bg-ink-50/50 py-24 lg:py-32">
      <div className="mx-auto max-w-8xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Client Feedback"
          title="What Clients Are Saying"
          align="center"
          className="mx-auto"
        />
      </div>

      <div className="mt-14 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex w-max gap-5 px-6 lg:px-10">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.04} className="flex w-[20rem] shrink-0 sm:w-[24rem]">
              <figure className="flex h-full flex-col rounded-2xl border border-ink-100 bg-white p-7 shadow-soft">
                <Quote className="size-7 text-brand-300" />
                <div className="mt-3 flex items-center gap-1">
                  {Array.from({ length: t.rating }).map((_, idx) => (
                    <Star key={idx} className="size-3.5 fill-gold-400 text-gold-400" />
                  ))}
                </div>
                <blockquote className="mt-4 line-clamp-[9] flex-1 text-sm leading-relaxed text-ink-600">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-5 flex items-center justify-between border-t border-ink-100 pt-4">
                  <span className="font-display text-sm font-semibold text-ink-900">{t.name}</span>
                  {t.date && <span className="text-xs text-ink-400">{t.date}</span>}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
