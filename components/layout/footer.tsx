import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { InstagramIcon, LinkedinIcon, XIcon } from "@/components/ui/social-icons";
import { Logo } from "@/components/layout/logo";
import { siteConfig } from "@/lib/site-config";
import { services } from "@/lib/services";

const primaryNav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Our Work", href: "/our-work" },
  { label: "About Us", href: "/about" },
  { label: "Process", href: "/process" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

const footerServices = services.slice(0, 8).map((s) => ({ label: s.name, href: `/services/${s.id}` }));

const socialLinks = [
  { label: "Upwork", href: siteConfig.social.upwork },
  { label: "Instagram", href: siteConfig.social.instagram, icon: InstagramIcon },
  { label: "LinkedIn", href: siteConfig.social.linkedin, icon: LinkedinIcon },
  { label: "X (Twitter)", href: siteConfig.social.twitter, icon: XIcon },
];

export function Footer() {
  return (
    <footer className="border-t border-ink-100 bg-ink-950 text-ink-200">
      <div className="mx-auto max-w-8xl px-6 py-16 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo dark />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-300">
              Digital expertise for businesses ready to build, launch and grow.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex size-9 items-center justify-center rounded-full border border-white/10 text-ink-300 transition-colors hover:border-white/30 hover:text-white"
                >
                  {social.icon ? (
                    <social.icon className="size-4" />
                  ) : (
                    <span className="text-[11px] font-medium">UW</span>
                  )}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">Navigation</h3>
            <ul className="mt-4 space-y-2.5">
              {primaryNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-ink-300 transition-colors hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">Services</h3>
            <ul className="mt-4 space-y-2.5">
              {footerServices.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-ink-300 transition-colors hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">Get in Touch</h3>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex items-center gap-2.5 text-sm text-ink-300 transition-colors hover:text-white"
                >
                  <Mail className="size-4 shrink-0" />
                  {siteConfig.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-2.5 text-sm text-ink-300 transition-colors hover:text-white"
                >
                  <Phone className="size-4 shrink-0" />
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li className="pt-1 text-sm text-ink-400">{siteConfig.contact.location}</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-ink-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Nexora Studio. All rights reserved.</p>
          <p>Design • Development • Marketing • Automation • Digital Support</p>
        </div>
      </div>
    </footer>
  );
}
