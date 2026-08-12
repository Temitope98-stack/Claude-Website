export type ProjectCategory =
  | "Web Design"
  | "Course Platforms"
  | "Graphic Design"
  | "Marketing"
  | "Video"
  | "WordPress"
  | "Other";

export type Project = {
  id: string;
  title: string;
  category: ProjectCategory;
  description: string;
  services: string[];
  platform: string;
  featured?: boolean;
  gradient: string;
};

// Placeholder portfolio data — structured for easy replacement with real
// projects and images. Swap the `gradient` placeholder for a real image
// once project screenshots are available.
export const projects: Project[] = [
  {
    id: "wellness-course-launch",
    title: "[Project Name] — Wellness Course Launch",
    category: "Course Platforms",
    description:
      "End-to-end LearnWorlds setup for a wellness coaching brand — course architecture, checkout, and student onboarding.",
    services: ["Course Setup", "Checkout Setup", "Student Experience"],
    platform: "LearnWorlds",
    featured: true,
    gradient: "from-brand-600 via-brand-500 to-accent-500",
  },
  {
    id: "boutique-agency-site",
    title: "[Project Name] — Boutique Agency Website",
    category: "Web Design",
    description: "A responsive marketing website with a custom booking flow, built for speed and conversion.",
    services: ["Website Design", "Responsive Design"],
    platform: "Squarespace",
    gradient: "from-ink-700 via-ink-600 to-brand-600",
  },
  {
    id: "brand-identity-refresh",
    title: "[Project Name] — Brand Identity Refresh",
    category: "Graphic Design",
    description: "A full visual identity refresh — logo system, color palette, and marketing templates.",
    services: ["Brand Identity", "Marketing Materials"],
    platform: "Adobe Suite",
    gradient: "from-gold-500 via-gold-400 to-accent-400",
  },
  {
    id: "email-funnel-rebuild",
    title: "[Project Name] — Lead Nurture Funnel",
    category: "Marketing",
    description: "A five-part welcome sequence and lead nurture funnel that moved subscribers toward purchase.",
    services: ["Email Marketing", "Automated Workflows"],
    platform: "Kit (ConvertKit)",
    gradient: "from-accent-600 via-accent-500 to-brand-500",
  },
  {
    id: "product-launch-reel",
    title: "[Project Name] — Product Launch Video Series",
    category: "Video",
    description: "Short-form promotional videos for a product launch across Instagram and TikTok.",
    services: ["Video Editing", "Short-Form Content"],
    platform: "Adobe Premiere",
    gradient: "from-ink-800 via-brand-700 to-brand-500",
  },
  {
    id: "wordpress-rebuild",
    title: "[Project Name] — WordPress Performance Rebuild",
    category: "WordPress",
    description: "A full Elementor rebuild focused on page speed, mobile responsiveness, and lead capture.",
    services: ["Elementor Development", "Performance Improvements"],
    platform: "WordPress",
    gradient: "from-brand-500 via-ink-700 to-ink-900",
  },
  {
    id: "membership-community",
    title: "[Project Name] — Membership Community Setup",
    category: "Other",
    description: "A Kajabi membership site with community spaces, drip content, and automated onboarding.",
    services: ["Membership Setup", "Community Setup", "Automations"],
    platform: "Kajabi",
    gradient: "from-accent-500 via-brand-400 to-gold-400",
  },
];

export const projectCategories: (ProjectCategory | "All")[] = [
  "All",
  "Web Design",
  "Course Platforms",
  "Graphic Design",
  "Marketing",
  "Video",
  "WordPress",
  "Other",
];
