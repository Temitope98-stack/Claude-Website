import { services } from "@/lib/services";

export const serviceOptions = ["Not sure yet", ...services.map((s) => s.name)];

export const projectTypeOptions = [
  "New project",
  "Redesign / rebuild",
  "Ongoing support",
  "One-time task",
  "Other",
];

export const budgetOptions = [
  "Under $1,000",
  "$1,000 – $2,500",
  "$2,500 – $5,000",
  "$5,000 – $10,000",
  "$10,000+",
  "Not sure yet",
];
