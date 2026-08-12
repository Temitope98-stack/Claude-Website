import { Search, ClipboardList, Hammer, Sparkles, Rocket } from "lucide-react";

export const processSteps = [
  {
    number: "01",
    title: "Discover",
    icon: Search,
    description: "We understand the business, goals, audience, and requirements behind your project.",
  },
  {
    number: "02",
    title: "Plan",
    icon: ClipboardList,
    description: "We define the right approach, tools, structure, and deliverables before any work begins.",
  },
  {
    number: "03",
    title: "Create",
    icon: Hammer,
    description: "Our specialists work on the project according to their expertise, coordinated through one point of contact.",
  },
  {
    number: "04",
    title: "Refine",
    icon: Sparkles,
    description: "We review, test, optimize, and make the necessary improvements before anything ships.",
  },
  {
    number: "05",
    title: "Launch & Support",
    icon: Rocket,
    description: "We deliver the final project and provide continued support where needed.",
  },
] as const;
