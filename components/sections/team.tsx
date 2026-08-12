import { UserRound } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, Stagger } from "@/components/ui/reveal";
import { team } from "@/lib/team";

export function Team() {
  return (
    <section className="border-t border-ink-100 bg-ink-50/50 py-24 lg:py-32">
      <div className="mx-auto max-w-8xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="The People"
          title="Meet the Team"
          description="Editable placeholders — swap in real names, photos, and specializations as the roster is confirmed."
        />

        <Stagger className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {team.map((member) => (
            <Reveal key={member.role}>
              <div className="flex h-full flex-col items-center rounded-2xl border border-ink-100 bg-white p-6 text-center shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated">
                <span className="flex size-16 items-center justify-center rounded-full bg-ink-100 text-ink-400">
                  <UserRound className="size-7" />
                </span>
                <h3 className="mt-4 font-display text-sm font-semibold text-ink-900">
                  {member.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-brand-600">{member.role}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-400">
                  {member.specialization}
                </p>
              </div>
            </Reveal>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
