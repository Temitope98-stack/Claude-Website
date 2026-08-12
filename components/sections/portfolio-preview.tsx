import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, Stagger } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { projects } from "@/lib/portfolio";
import { cn } from "@/lib/utils";

export function PortfolioPreview() {
  const featured = projects.find((p) => p.featured) ?? projects[0];
  const rest = projects.filter((p) => p.id !== featured.id).slice(0, 4);

  return (
    <section className="border-b border-ink-100 bg-paper py-24 lg:py-32">
      <div className="mx-auto max-w-8xl px-6 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Our Work"
            title="Recent Projects From the Studio."
            description="A sample of the digital work our specialists have delivered. Replace with your own project details and screenshots as they become available."
          />
          <Button href="/our-work" variant="ghost" size="md" icon={false} external={false} className="shrink-0">
            View Our Work
          </Button>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-2">
          <Reveal className="lg:row-span-2">
            <ProjectCard project={featured} large />
          </Reveal>
          <Stagger className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:contents">
            {rest.map((project) => (
              <Reveal key={project.id}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, large }: { project: (typeof projects)[number]; large?: boolean }) {
  return (
    <Link
      href="/our-work"
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated"
    >
      <div
        className={cn(
          "relative overflow-hidden bg-gradient-to-br",
          project.gradient,
          large ? "aspect-[16/11]" : "aspect-[16/10]"
        )}
      >
        <div className="absolute inset-0 bg-grid opacity-10" />
        <span className="absolute right-4 top-4 flex size-9 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition-transform duration-300 group-hover:scale-110 group-hover:bg-white/25">
          <ArrowUpRight className="size-4" />
        </span>
        <span className="absolute bottom-4 left-4 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
          {project.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-base font-semibold text-ink-900">{project.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-500">{project.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.services.slice(0, large ? 3 : 2).map((s) => (
            <span key={s} className="rounded-full bg-ink-50 px-2.5 py-1 text-xs text-ink-500">
              {s}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
