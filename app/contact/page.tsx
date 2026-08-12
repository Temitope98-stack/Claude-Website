import type { Metadata } from "next";
import { Mail, MessageCircle, MapPin } from "lucide-react";
import { PageHeader } from "@/components/sections/page-header";
import { ContactForm } from "@/components/sections/contact-form";
import { Reveal } from "@/components/ui/reveal";
import { InstagramIcon, LinkedinIcon, XIcon } from "@/components/ui/social-icons";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell Nexora Studio what you're working on and what you need help with.",
};

const socialLinks = [
  { label: "Upwork", href: siteConfig.social.upwork },
  { label: "Instagram", href: siteConfig.social.instagram, icon: InstagramIcon },
  { label: "LinkedIn", href: siteConfig.social.linkedin, icon: LinkedinIcon },
  { label: "X (Twitter)", href: siteConfig.social.twitter, icon: XIcon },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Get In Touch"
        title="Let's Build Something That Moves Your Business Forward."
        description="Tell us what you're working on, what you need help with, and where you'd like to go. We'll help you figure out the next step."
      />

      <section className="bg-paper py-20 lg:py-28">
        <div className="mx-auto grid max-w-8xl grid-cols-1 gap-10 px-6 lg:grid-cols-[1fr_1.4fr] lg:px-10">
          <div className="space-y-6 lg:order-2">
            <Reveal>
              <ContactForm />
            </Reveal>
          </div>

          <div className="space-y-5 lg:order-1">
            <Reveal>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="flex items-center gap-4 rounded-2xl border border-ink-100 bg-white p-5 shadow-soft transition-colors hover:border-brand-200"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-ink-50 text-brand-600">
                  <Mail className="size-5" />
                </span>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-ink-400">Email</p>
                  <p className="text-sm font-medium text-ink-900">{siteConfig.contact.email}</p>
                </div>
              </a>
            </Reveal>
            <Reveal delay={0.05}>
              <a
                href={siteConfig.contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-ink-100 bg-white p-5 shadow-soft transition-colors hover:border-brand-200"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-ink-50 text-brand-600">
                  <MessageCircle className="size-5" />
                </span>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-ink-400">WhatsApp</p>
                  <p className="text-sm font-medium text-ink-900">{siteConfig.contact.phone}</p>
                </div>
              </a>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="flex items-center gap-4 rounded-2xl border border-ink-100 bg-white p-5 shadow-soft">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-ink-50 text-brand-600">
                  <MapPin className="size-5" />
                </span>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-ink-400">Location</p>
                  <p className="text-sm font-medium text-ink-900">{siteConfig.contact.location}</p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="rounded-2xl border border-ink-100 bg-white p-5 shadow-soft">
                <p className="text-xs font-medium uppercase tracking-wide text-ink-400">Follow Along</p>
                <div className="mt-3 flex items-center gap-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="flex size-10 items-center justify-center rounded-full border border-ink-200 text-ink-500 transition-colors hover:border-brand-300 hover:text-brand-600"
                    >
                      {social.icon ? <social.icon className="size-4" /> : <span className="text-[11px] font-medium">UW</span>}
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
