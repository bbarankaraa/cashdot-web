import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

export const AppleIcon = (p: P) => (
  <svg viewBox="0 0 17 20" fill="currentColor" aria-hidden {...p}>
    <path d="M14.1 10.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9C3.6 4.8 2 5.8 1.1 7.4c-1.9 3.2-.5 8 1.3 10.6.9 1.3 1.9 2.7 3.3 2.6 1.3-.1 1.8-.8 3.4-.8 1.6 0 2 .8 3.4.8 1.4 0 2.3-1.3 3.2-2.6 1-1.5 1.4-2.9 1.4-3 0 0-2.9-1.1-3-4.4ZM11.5 3c.7-.9 1.2-2 1.1-3.2-1 0-2.3.7-3 1.6-.7.8-1.2 2-1.1 3.1 1.1.1 2.3-.6 3-1.5Z" />
  </svg>
);

export const ArrowIcon = (p: P) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...p}>
    <path d="M3 8h10M9 4l4 4-4 4" />
  </svg>
);

export const PlusIcon = (p: P) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" aria-hidden {...p}>
    <path d="M8 3v10M3 8h10" />
  </svg>
);

export const CheckIcon = (p: P) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...p}>
    <path d="m3.5 8.5 3 3 6-7" />
  </svg>
);

/** The app icon as a drawing: a C around a dot, so both can answer the two taps. */
export const Mark = (p: P) => (
  <svg viewBox="-2.5 0 100 100" aria-hidden {...p}>
    <path className="mark-ring" d="M68.07 29.94A27 27 0 1 0 68.07 70.06" fill="none" stroke="currentColor" strokeWidth="11" strokeLinecap="round" />
    <circle className="mark-face" cx="50" cy="50" r="10.5" fill="currentColor" />
  </svg>
);
