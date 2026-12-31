import type { ReactNode } from "react";

interface BlurFadeProps {
  children: ReactNode;
  className?: string;
  variant?: unknown;
  duration?: number;
  delay?: number;
  offset?: number;
  direction?: "up" | "down" | "left" | "right";
  inView?: boolean;
  inViewMargin?: unknown;
  blur?: string;
}

/** Content stays visible. Scroll-triggered fades made the page feel delayed. */
export function BlurFade({ children, className }: BlurFadeProps) {
  return <div className={className}>{children}</div>;
}
