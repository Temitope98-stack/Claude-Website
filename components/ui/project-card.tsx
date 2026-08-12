import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { type Project } from "@/lib/portfolio";
import { cn } from "@/lib/utils";

export function ProjectCard({ project, large }: { project: Project; large?: boolean }) {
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
        <div className="absolute inset-0 bg-grid opacity-10 transition-transform duration-500 group-hover:scale-110" />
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
        <p className="mt-3 text-xs font-medium text-ink-400">Platform: {project.platform}</p>
      </div>
    </Link>
  );
}
