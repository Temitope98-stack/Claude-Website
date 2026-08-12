"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ProjectCard } from "@/components/ui/project-card";
import { projects, projectCategories, type ProjectCategory } from "@/lib/portfolio";
import { cn } from "@/lib/utils";

export function PortfolioFiltered() {
  const [active, setActive] = useState<ProjectCategory | "All">("All");

  const featured = projects.find((p) => p.featured);
  const filtered = projects.filter((p) => active === "All" || p.category === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {projectCategories.map((category) => (
          <button
            key={category}
            onClick={() => setActive(category)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-200",
              active === category
                ? "border-ink-900 bg-ink-900 text-white"
                : "border-ink-200 text-ink-600 hover:border-ink-400 hover:text-ink-900"
            )}
          >
            {category}
          </button>
        ))}
      </div>

      {active === "All" && featured && (
        <div className="mt-10">
          <ProjectCard project={featured} large />
        </div>
      )}

      <motion.div layout className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered
            .filter((p) => !(active === "All" && p.featured))
            .map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <p className="mt-10 text-center text-sm text-ink-400">
          No projects in this category yet — check back soon.
        </p>
      )}
    </div>
  );
}
