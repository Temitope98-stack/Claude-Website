"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

const floatingLabels = [
  { label: "Website Design", className: "left-[4%] top-[18%] lg:left-[2%]" },
  { label: "Course Platforms", className: "right-[2%] top-[8%]" },
  { label: "Email Marketing", className: "left-[8%] bottom-[12%]" },
  { label: "SEO", className: "right-[8%] bottom-[20%]" },
];

const easePremium = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink-950 pb-24 pt-40 lg:pb-32 lg:pt-48">
      {/* Background layers */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-grid opacity-[0.06]" />
        <div className="absolute left-1/2 top-[-10%] h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-brand-600/30 blur-[120px]" />
        <div className="absolute bottom-[-15%] right-[5%] h-[28rem] w-[28rem] rounded-full bg-accent-500/20 blur-[110px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-ink-950" />
      </div>

      {/* Floating service labels — hidden on small screens to avoid clutter */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block">
        {floatingLabels.map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: [0, -10, 0] }}
            transition={{
              opacity: { duration: 0.8, delay: 0.6 + i * 0.15 },
              y: { duration: 5 + i, repeat: Infinity, ease: "easeInOut", delay: 1 + i * 0.3 },
            }}
            className={`absolute ${item.className} rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium text-ink-200 backdrop-blur-md`}
          >
            {item.label}
          </motion.div>
        ))}
      </div>

      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: easePremium }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-xs font-medium tracking-wide text-ink-200 backdrop-blur-md"
        >
          <Sparkles className="size-3.5 text-accent-400" />
          Design • Development • Marketing • Automation • Digital Support
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: easePremium }}
          className="text-balance font-display text-4xl font-bold leading-[1.08] text-white sm:text-6xl lg:text-[4.25rem]"
        >
          Your Vision. Our Expertise.{" "}
          <span className="text-gradient-brand">One Digital Studio.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.22, ease: easePremium }}
          className="mx-auto mt-6 max-w-2xl text-balance text-base leading-relaxed text-ink-300 sm:text-lg"
        >
          From websites and online courses to marketing, automation, and creative content —
          we build the digital systems that help businesses grow.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.34, ease: easePremium }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Button href={siteConfig.cta.primaryHref} size="lg">
            {siteConfig.cta.primaryLabel}
          </Button>
          <Button href="/services" variant="ghost" size="lg" icon={false} external={false}
            className="border-white/15 text-white hover:border-white/30 hover:bg-white/5">
            Explore Our Services
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
