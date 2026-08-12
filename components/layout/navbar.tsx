"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";
import { navItems } from "@/lib/nav";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-[var(--ease-premium)]",
        scrolled
          ? "border-b border-ink-100 bg-paper/80 shadow-soft backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <nav className="mx-auto flex h-18 max-w-8xl items-center justify-between px-6 py-4 lg:px-10">
        <Logo dark={!scrolled} />

        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <li
              key={item.label}
              className="relative"
              onMouseEnter={() => item.type === "dropdown" && setOpenDropdown(item.label)}
              onMouseLeave={() => item.type === "dropdown" && setOpenDropdown(null)}
            >
              {item.type === "link" ? (
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center rounded-full px-4 py-2 text-sm font-medium transition-colors",
                    scrolled
                      ? "text-ink-700 hover:bg-ink-50 hover:text-ink-900"
                      : "text-ink-100 hover:bg-white/10 hover:text-white"
                  )}
                >
                  {item.label}
                </Link>
              ) : (
                <>
                  <button
                    className={cn(
                      "flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition-colors",
                      scrolled
                        ? "text-ink-700 hover:bg-ink-50 hover:text-ink-900"
                        : "text-ink-100 hover:bg-white/10 hover:text-white"
                    )}
                    aria-expanded={openDropdown === item.label}
                    onClick={() =>
                      setOpenDropdown((cur) => (cur === item.label ? null : item.label))
                    }
                  >
                    {item.label}
                    <ChevronDown
                      className={cn(
                        "size-3.5 transition-transform duration-200",
                        openDropdown === item.label && "rotate-180"
                      )}
                    />
                  </button>
                  <AnimatePresence>
                    {openDropdown === item.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                        className={cn(
                          "absolute left-1/2 top-full z-50 mt-2 -translate-x-1/2 rounded-2xl border border-ink-100 bg-white/95 p-2 shadow-elevated backdrop-blur-xl",
                          item.items.length > 6 ? "w-[38rem]" : "w-[22rem]"
                        )}
                      >
                        <ul className={cn("grid gap-0.5", item.items.length > 6 && "grid-cols-2")}>
                          {item.items.map((link) => (
                            <li key={link.href}>
                              <Link
                                href={link.href}
                                className="block rounded-xl px-4 py-2.5 transition-colors hover:bg-ink-50"
                              >
                                <span className="block text-sm font-medium text-ink-900">
                                  {link.label}
                                </span>
                                {link.description && (
                                  <span className="mt-0.5 block text-xs text-ink-400">
                                    {link.description}
                                  </span>
                                )}
                              </Link>
                            </li>
                          ))}
                        </ul>
                        {item.footerLink && (
                          <Link
                            href={item.footerLink.href}
                            className="mt-1 flex items-center justify-between rounded-xl border-t border-ink-100 px-4 py-3 text-sm font-medium text-brand-600 hover:bg-ink-50"
                          >
                            {item.footerLink.label}
                            <span aria-hidden>→</span>
                          </Link>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </>
              )}
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <Button href={siteConfig.cta.primaryHref} size="md">
            {siteConfig.cta.primaryLabel}
          </Button>
        </div>

        <button
          className={cn(
            "flex items-center justify-center rounded-full p-2 lg:hidden",
            scrolled || mobileOpen ? "text-ink-900" : "text-white"
          )}
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={mobileOpen ? "close" : "open"}
              initial={{ opacity: 0, rotate: -45 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 45 }}
              transition={{ duration: 0.15 }}
              className="flex"
            >
              {mobileOpen ? <X className="size-6" /> : <Menu className="size-6" />}
            </motion.span>
          </AnimatePresence>
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-ink-100 bg-paper lg:hidden"
          >
            <ul className="flex flex-col gap-1 px-6 py-4">
              {navItems.map((item) => (
                <li key={item.label}>
                  {item.type === "link" ? (
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-xl px-3 py-3 text-base font-medium text-ink-900"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <div>
                      <button
                        className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-base font-medium text-ink-900"
                        onClick={() =>
                          setMobileExpanded((cur) => (cur === item.label ? null : item.label))
                        }
                        aria-expanded={mobileExpanded === item.label}
                      >
                        {item.label}
                        <ChevronDown
                          className={cn(
                            "size-4 transition-transform duration-200",
                            mobileExpanded === item.label && "rotate-180"
                          )}
                        />
                      </button>
                      <AnimatePresence>
                        {mobileExpanded === item.label && (
                          <motion.ul
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden pl-3"
                          >
                            {item.items.map((link) => (
                              <li key={link.href}>
                                <Link
                                  href={link.href}
                                  onClick={() => setMobileOpen(false)}
                                  className="block rounded-xl px-3 py-2.5 text-sm text-ink-600"
                                >
                                  {link.label}
                                </Link>
                              </li>
                            ))}
                            {item.footerLink && (
                              <li>
                                <Link
                                  href={item.footerLink.href}
                                  onClick={() => setMobileOpen(false)}
                                  className="block rounded-xl px-3 py-2.5 text-sm font-medium text-brand-600"
                                >
                                  {item.footerLink.label}
                                </Link>
                              </li>
                            )}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </div>
                  )}
                </li>
              ))}
              <li className="mt-2">
                <Button
                  href={siteConfig.cta.primaryHref}
                  className="w-full justify-center"
                  size="lg"
                >
                  {siteConfig.cta.primaryLabel}
                </Button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
