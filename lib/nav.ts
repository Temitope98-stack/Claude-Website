import { services } from "@/lib/services";

export type NavLink = { label: string; href: string; description?: string };
export type NavItem =
  | { label: string; href: string; type: "link" }
  | { label: string; type: "dropdown"; items: NavLink[]; footerLink?: NavLink };

export const navItems: NavItem[] = [
  { label: "Home", href: "/", type: "link" },
  {
    label: "Services",
    type: "dropdown",
    items: services.map((s) => ({
      label: s.name,
      href: `/services/${s.id}`,
      description: s.summary,
    })),
    footerLink: { label: "View All Services", href: "/services" },
  },
  { label: "Our Work", href: "/our-work", type: "link" },
  {
    label: "Company",
    type: "dropdown",
    items: [
      { label: "About Us", href: "/about", description: "Who we are and how we work." },
      { label: "Process", href: "/process", description: "How a project moves from idea to launch." },
      { label: "FAQ", href: "/faq", description: "Answers to common questions." },
    ],
  },
  { label: "Contact", href: "/contact", type: "link" },
];
