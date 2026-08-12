import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";

type CtaBannerProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  primaryLabel: string;
  primaryHref: string;
  external?: boolean;
};

export function CtaBanner({
  eyebrow,
  title,
  description,
  primaryLabel,
  primaryHref,
  external = true,
}: CtaBannerProps) {
  return (
    <section className="bg-paper py-20 lg:py-24">
      <div className="mx-auto max-w-8xl px-6 lg:px-10">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-ink-950 px-8 py-16 text-center sm:px-16">
            <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.06]" />
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[24rem] w-[24rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-600/25 blur-[100px]" />
            <div className="relative">
              {eyebrow && (
                <span className="mb-4 inline-flex items-center rounded-full border border-white/15 px-3.5 py-1 text-xs font-medium uppercase tracking-wider text-accent-400">
                  {eyebrow}
                </span>
              )}
              <h2 className="text-balance font-display text-2xl font-semibold text-white sm:text-3xl lg:text-4xl">
                {title}
              </h2>
              {description && (
                <p className="mx-auto mt-4 max-w-xl text-balance text-sm leading-relaxed text-ink-300 sm:text-base">
                  {description}
                </p>
              )}
              <div className="mt-8 flex justify-center">
                <Button href={primaryHref} size="lg" external={external}>
                  {primaryLabel}
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
