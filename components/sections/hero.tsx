"use client";

import { motion } from "framer-motion";
import { Sparkles, Palette, Code2, Mail, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

const orbitBadges = [
  { icon: Palette, label: "Brand & Design", className: "left-[-4%] top-[12%] lg:left-[-6%]" },
  { icon: Code2, label: "Web Development", className: "right-[-3%] top-[6%] lg:right-[-6%]" },
  { icon: Mail, label: "Email Marketing", className: "left-[2%] bottom-[-6%] lg:left-[-2%]" },
  { icon: Search, label: "SEO", className: "right-[4%] bottom-[-8%] lg:right-[-2%]" },
];

const easePremium = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink-950 pb-24 pt-40 lg:pb-36 lg:pt-48">
      {/* Background layers */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-grid opacity-[0.06]" />
        <div className="absolute left-1/2 top-[-10%] h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-brand-600/30 blur-[120px]" />
        <div className="absolute bottom-[-15%] right-[5%] h-[28rem] w-[28rem] rounded-full bg-accent-500/20 blur-[110px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-ink-950" />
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

      {/* Showcase mockup */}
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.46, ease: easePremium }}
        className="relative mx-auto mt-20 max-w-4xl px-6 lg:mt-24"
      >
        <div className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-2 shadow-elevated backdrop-blur-md">
          {/* Browser chrome */}
          <div className="flex items-center gap-1.5 border-b border-white/5 px-4 py-3">
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="ml-3 flex-1 truncate rounded-full bg-white/[0.04] px-3 py-1 text-left text-[11px] text-ink-400">
              nexorastudio.com
            </span>
          </div>

          {/* Abstract product surface */}
          <div className="relative overflow-hidden rounded-b-xl rounded-t-sm bg-ink-900 px-6 py-8 sm:px-10 sm:py-12">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand-600/20 via-transparent to-accent-500/20" />
            <div className="relative grid grid-cols-3 gap-3 sm:gap-4">
              <div className="col-span-2 row-span-2 rounded-xl gradient-brand p-5 sm:p-6">
                <div className="h-2.5 w-2/3 rounded-full bg-white/40" />
                <div className="mt-3 h-2 w-1/2 rounded-full bg-white/25" />
                <div className="mt-8 h-16 rounded-lg bg-white/15 sm:h-24" />
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                <div className="size-6 rounded-md bg-accent-400/70" />
                <div className="mt-4 h-2 w-3/4 rounded-full bg-white/20" />
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                <div className="size-6 rounded-md bg-brand-400/70" />
                <div className="mt-4 h-2 w-3/4 rounded-full bg-white/20" />
              </div>
              <div className="col-span-3 flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-4">
                <div className="size-8 shrink-0 rounded-full gradient-brand" />
                <div className="flex-1 space-y-2">
                  <div className="h-2 w-1/3 rounded-full bg-white/25" />
                  <div className="h-2 w-1/2 rounded-full bg-white/15" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Floating discipline badges */}
        <div className="pointer-events-none absolute inset-0 hidden lg:block">
          {orbitBadges.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: [0, -10, 0] }}
              transition={{
                opacity: { duration: 0.8, delay: 0.8 + i * 0.15 },
                y: { duration: 5 + i, repeat: Infinity, ease: "easeInOut", delay: 1.2 + i * 0.3 },
              }}
              className={`absolute ${item.className} flex items-center gap-2 rounded-full border border-white/10 bg-ink-900/90 px-4 py-2 text-xs font-medium text-ink-200 shadow-elevated backdrop-blur-md`}
            >
              <item.icon className="size-3.5 text-accent-400" />
              {item.label}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
