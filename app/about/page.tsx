import type { Metadata } from "next";
import { Target, Eye } from "lucide-react";
import { PageHeader } from "@/components/sections/page-header";
import { Team } from "@/components/sections/team";
import { CtaBanner } from "@/components/sections/cta-banner";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Nexora Studio is a collaborative digital agency made up of experienced freelancers and specialists across design, development, online education, marketing, content, video, and technical support.",
};

const blocks = [
  {
    title: "Who We Are",
    body: "Nexora Studio is a collaborative digital agency made up of experienced freelancers and specialists across design, development, online education, marketing, content, video, and technical support. We're a distributed team of independent specialists who collaborate under one studio.",
  },
  {
    title: "What We Do",
    body: "We bring different areas of expertise together so clients can get complete digital solutions from one reliable team — instead of piecing together work from five different freelancers with five different communication styles.",
  },
  {
    title: "Our Expertise",
    body: "From website design and course platform setup to email marketing, WordPress development, SEO, video, and technical support — our specialists cover the digital disciplines a growing business actually needs.",
  },
  {
    title: "How We Work Together",
    body: "Every project runs through a single point of contact, even when several specialists are involved behind the scenes. That means consistent quality, streamlined communication, and no coordination burden on you.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Nexora Studio"
        title="Built by Digital Specialists. United by One Goal."
        description="A multidisciplinary digital studio that brings creative, technical, and marketing specialists together to help businesses build and grow online."
      />

      <section className="bg-paper py-20 lg:py-28">
        <div className="mx-auto grid max-w-8xl grid-cols-1 gap-x-10 gap-y-12 px-6 sm:grid-cols-2 lg:px-10">
          {blocks.map((block) => (
            <Reveal key={block.title}>
              <h2 className="font-display text-xl font-semibold text-ink-900">{block.title}</h2>
              <p className="mt-3 text-base leading-relaxed text-ink-500">{block.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-ink-100 bg-ink-950 py-20 lg:py-28">
        <div className="mx-auto grid max-w-8xl grid-cols-1 gap-6 px-6 sm:grid-cols-2 lg:px-10">
          <Reveal>
            <div className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-8">
              <span className="flex size-11 items-center justify-center rounded-xl bg-white/10 text-accent-400">
                <Target className="size-5" />
              </span>
              <h2 className="mt-5 font-display text-lg font-semibold text-white">Our Mission</h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-300">
                To make high-quality digital expertise more accessible to businesses, creators, and
                organizations by bringing creative and technical specialists together under one
                trusted studio.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-8">
              <span className="flex size-11 items-center justify-center rounded-xl bg-white/10 text-accent-400">
                <Eye className="size-5" />
              </span>
              <h2 className="mt-5 font-display text-lg font-semibold text-white">Our Vision</h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-300">
                To become a trusted digital partner for businesses building meaningful, scalable
                online experiences.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <Team />

      <CtaBanner
        title="Have a project in mind?"
        description="Let's turn the idea into something real."
        primaryLabel={siteConfig.cta.primaryLabel}
        primaryHref={siteConfig.cta.primaryHref}
      />
    </>
  );
}
