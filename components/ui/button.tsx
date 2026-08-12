import Link from "next/link";
import { type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  size?: "md" | "lg";
  icon?: boolean;
  className?: string;
  external?: boolean;
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-300 ease-[var(--ease-premium)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-paper";

const variants = {
  primary:
    "gradient-brand text-white shadow-soft hover:shadow-elevated hover:-translate-y-0.5",
  secondary:
    "bg-ink-900 text-white hover:bg-ink-800 hover:-translate-y-0.5",
  ghost:
    "border border-ink-200 text-ink-900 hover:border-ink-400 hover:bg-ink-50",
};

const sizes = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  icon = true,
  className,
  external = true,
}: ButtonProps) {
  const isExternal = external && /^https?:\/\//.test(href);

  return (
    <Link
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className={cn(base, variants[variant], sizes[size], className)}
    >
      {children}
      {icon && <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />}
    </Link>
  );
}
