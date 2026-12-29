import type { ReactNode } from "react";

// Markers only. components/Animations.tsx animates them with GSAP.
type Props = { children: ReactNode; className?: string; delay?: number };

export const Enter = ({ children, className, delay = 0 }: Props) => (
  <div data-enter={delay} className={className}>{children}</div>
);

export const Reveal = ({ children, className }: Props) => (
  <div data-reveal className={className}>{children}</div>
);
