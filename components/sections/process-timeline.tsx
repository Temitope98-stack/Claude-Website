import { Reveal } from "@/components/ui/reveal";
import { processSteps } from "@/lib/process";

export function ProcessTimeline() {
  return (
    <div className="relative mx-auto max-w-3xl">
      <div className="absolute left-6 top-2 bottom-2 w-px bg-ink-100 sm:left-8" aria-hidden />
      <ol className="space-y-10">
        {processSteps.map((step, i) => (
          <li key={step.number} className="relative flex gap-6 sm:gap-8">
            <Reveal delay={i * 0.05} className="shrink-0">
              <span className="relative z-10 flex size-12 items-center justify-center rounded-2xl gradient-brand text-white shadow-soft sm:size-16">
                <step.icon className="size-5 sm:size-6" />
              </span>
            </Reveal>
            <Reveal delay={i * 0.05 + 0.05} className="flex-1 pb-2">
              <div className="rounded-2xl border border-ink-100 bg-white p-6 shadow-soft sm:p-8">
                <span className="font-display text-xs font-semibold uppercase tracking-wider text-brand-500">
                  Step {step.number}
                </span>
                <h3 className="mt-1.5 font-display text-xl font-semibold text-ink-900 sm:text-2xl">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-500 sm:text-base">
                  {step.description}
                </p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
}
