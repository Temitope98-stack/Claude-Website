import { type ReactNode } from "react";

type PageHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
  size?: "default" | "large";
};

export function PageHeader({ eyebrow, title, description, children, size = "default" }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-ink-950 pb-16 pt-36 lg:pb-20 lg:pt-44">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-grid opacity-[0.06]" />
        <div className="absolute left-1/2 top-0 h-[24rem] w-[36rem] -translate-x-1/2 -translate-y-1/3 rounded-full bg-brand-600/25 blur-[110px]" />
      </div>
      <div className="relative mx-auto max-w-4xl px-6 text-center">
        {eyebrow && (
          <span className="mb-5 inline-flex items-center rounded-full border border-white/15 px-3.5 py-1 text-xs font-medium uppercase tracking-wider text-accent-400">
            {eyebrow}
          </span>
        )}
        <h1
          className={
            size === "large"
              ? "text-balance font-display text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl"
              : "text-balance font-display text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl"
          }
        >
          {title}
        </h1>
        {description && (
          <p className="mx-auto mt-5 max-w-2xl text-balance text-base leading-relaxed text-ink-300 sm:text-lg">
            {description}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}
