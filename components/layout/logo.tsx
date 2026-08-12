import Link from "next/link";
import { cn } from "@/lib/utils";

// TODO: Replace this wordmark with the real Nexora Studio logo file once
// it's provided — e.g. swap the contents below for:
// <Image src="/logo.svg" alt="Nexora Studio" width={140} height={32} />
export function Logo({ className, dark }: { className?: string; dark?: boolean }) {
  return (
    <Link href="/" className={cn("group flex items-center gap-2.5", className)}>
      <span className="gradient-brand flex size-9 shrink-0 items-center justify-center rounded-xl font-display text-lg font-bold text-white shadow-soft transition-transform duration-300 group-hover:scale-105">
        N
      </span>
      <span
        className={cn(
          "font-display text-lg font-semibold tracking-tight",
          dark ? "text-white" : "text-ink-900"
        )}
      >
        Nexora <span className="font-normal opacity-70">Studio</span>
      </span>
    </Link>
  );
}
