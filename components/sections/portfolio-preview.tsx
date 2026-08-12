import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, Stagger } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { ProjectCard } from "@/components/ui/project-card";
import { projects } from "@/lib/portfolio";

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
