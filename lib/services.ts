import {
  Palette,
  LayoutTemplate,
  GraduationCap,
  PenLine,
  Mail,
  Code2,
  Search,
  Clapperboard,
  Sparkles,
  Headset,
  LifeBuoy,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  id: string;
  number: string;
  name: string;
  icon: LucideIcon;
  summary: string;
  description: string;
  platforms?: string[];
  deliverables: string[];
};

export const services: Service[] = [
  {
    id: "graphic-design",
    number: "01",
    name: "Graphic Design",
    icon: Palette,
    summary: "Brand identity and visual assets that hold together across every touchpoint.",
    description:
      "From first impression to daily marketing output, we design the visual language your business runs on — consistent, professional, and built to scale with you.",
    deliverables: [
      "Brand identity",
      "Social media graphics",
      "Marketing materials",
      "Presentations",
      "Digital assets",
      "Promotional designs",
    ],
  },
  {
    id: "website-design",
    number: "02",
    name: "Website Design",
    icon: LayoutTemplate,
    summary: "Business websites and landing pages built on the platform that fits you.",
    description:
      "We design and build responsive websites on Wix, GoDaddy, Squarespace, and Hostinger — tailored to your brand and built to convert visitors into customers.",
    platforms: ["Wix", "GoDaddy", "Squarespace", "Hostinger"],
    deliverables: [
      "Business websites",
      "Landing pages",
      "Portfolio websites",
      "Redesigns",
      "Responsive design",
      "Website customization",
    ],
  },
  {
    id: "course-platform-setup",
    number: "03",
    name: "Online Course Platform Setup",
    icon: GraduationCap,
    summary: "Full course platform builds, migrations, and student-experience design.",
    description:
      "We set up and configure your online course or membership platform end to end — course pages, checkout, automations, integrations, and community, all working together.",
    platforms: ["LearnWorlds", "GoHighLevel", "Podia", "Kajabi", "Teachable", "Thinkific"],
    deliverables: [
      "Course setup",
      "Course migration",
      "Course page design",
      "Membership setup",
      "Student experience",
      "Automations",
      "Integrations",
      "Checkout setup",
      "Community setup",
    ],
  },
  {
    id: "course-writing",
    number: "04",
    name: "Course Writing",
    icon: PenLine,
    summary: "Curriculum and lesson content that teaches clearly and keeps students engaged.",
    description:
      "We structure and write the educational content behind your course — from curriculum architecture to lesson scripts and supporting materials.",
    deliverables: [
      "Course curriculum development",
      "Lesson writing",
      "Course structure",
      "Educational content",
      "Workbooks",
      "Course materials",
      "Learning resources",
    ],
  },
  {
    id: "email-marketing",
    number: "05",
    name: "Email Marketing",
    icon: Mail,
    summary: "Sequences and campaigns that nurture leads and keep customers coming back.",
    description:
      "We build the email systems that move people from subscriber to customer to repeat buyer — welcome flows, nurture sequences, and ongoing campaigns.",
    deliverables: [
      "Email campaigns",
      "Welcome sequences",
      "Automated workflows",
      "Lead nurturing",
      "Newsletter setup",
      "Email funnels",
      "Customer retention sequences",
    ],
  },
  {
    id: "wordpress-development",
    number: "06",
    name: "WordPress Website Development",
    icon: Code2,
    summary: "Custom WordPress and Elementor builds, redesigns, and performance work.",
    description:
      "We build and refine WordPress websites with Elementor — from full redesigns to plugin integrations and performance improvements.",
    deliverables: [
      "WordPress websites",
      "Elementor development",
      "Website customization",
      "Landing pages",
      "Website redesigns",
      "Plugin/integration setup",
      "Performance improvements",
      "Responsive development",
    ],
  },
  {
    id: "seo",
    number: "07",
    name: "SEO",
    icon: Search,
    summary: "On-page and technical SEO foundations that help the right people find you.",
    description:
      "We optimize your site's structure, content, and technical basics so search engines — and your future customers — can find you.",
    deliverables: [
      "On-page SEO",
      "Website SEO setup",
      "Keyword optimization",
      "Content optimization",
      "Technical SEO basics",
      "SEO-friendly website structure",
    ],
  },
  {
    id: "video-editing",
    number: "08",
    name: "Video Editing",
    icon: Clapperboard,
    summary: "Social, promotional, and educational video content, edited to hold attention.",
    description:
      "From short-form social clips to long-form educational content, we edit video that communicates clearly and performs across platforms.",
    deliverables: [
      "Social media videos",
      "YouTube videos",
      "Promotional videos",
      "Short-form content",
      "Educational videos",
      "Reels/shorts",
    ],
  },
  {
    id: "ai-video",
    number: "09",
    name: "AI Video",
    icon: Sparkles,
    summary: "AI-generated and AI-assisted video content, produced efficiently at scale.",
    description:
      "We use AI video tools and avatars to produce promotional and educational content faster — without sacrificing quality or brand consistency.",
    deliverables: [
      "AI-generated video content",
      "AI avatars",
      "AI-assisted video production",
      "Promotional content",
      "Educational content",
      "Social media videos",
    ],
  },
  {
    id: "virtual-assistance",
    number: "10",
    name: "Virtual Assistance",
    icon: Headset,
    summary: "Reliable administrative and operational support for your day-to-day.",
    description:
      "We handle the recurring administrative and support work that keeps your business moving, so you can focus on what only you can do.",
    deliverables: [
      "Administrative support",
      "Research",
      "Data entry",
      "Content support",
      "Customer support",
      "Business assistance",
      "Task management",
    ],
  },
  {
    id: "tech-support",
    number: "11",
    name: "Tech Support",
    icon: LifeBuoy,
    summary: "Practical troubleshooting across your website, platforms, and tools.",
    description:
      "When something breaks or doesn't quite connect, we diagnose and fix it — website issues, platform quirks, integrations, and everyday technical problem solving.",
    deliverables: [
      "Website troubleshooting",
      "Platform support",
      "Software setup",
      "Integrations",
      "Technical assistance",
      "Digital problem solving",
    ],
  },
];

export function getServiceById(id: string) {
  return services.find((service) => service.id === id);
}
