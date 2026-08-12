// lucide-react no longer ships trademarked brand/logo icons, so the few
// social marks we need are defined here as minimal inline SVGs.
import { type SVGProps } from "react";

export function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function LinkedinIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.83v1.64h.05c.53-.98 1.83-2.02 3.77-2.02 4.03 0 4.77 2.55 4.77 5.87V21h-4v-5.63c0-1.34-.02-3.07-1.94-3.07-1.95 0-2.25 1.45-2.25 2.96V21h-4V9Z" />
    </svg>
  );
}

export function XIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M18.9 2H22l-7.6 8.68L23.3 22H16.7l-5.16-6.4L5.6 22H2.5l8.13-9.3L1.7 2h6.8l4.66 5.85L18.9 2Zm-1.15 18.17h1.72L7.35 3.75H5.5l12.25 16.42Z" />
    </svg>
  );
}
