import React, { useRef, type ComponentPropsWithoutRef } from "react";
import { useInView } from "framer-motion";

import { cn } from "@/lib/utils";
import "./marquee.css";

export interface MarqueeProps extends ComponentPropsWithoutRef<"div"> {
  /**
   * Optional CSS class name to apply custom styles.
   * Set the gap between items with `[--gap:2rem]`.
   */
  className?: string;
  /**
   * Whether to reverse the animation direction
   * @default false
   */
  reverse?: boolean;
  /**
   * Whether to pause the animation on hover (and while a child has focus)
   * @default false
   */
  pauseOnHover?: boolean;
  /**
   * Content to be displayed in the marquee
   */
  children: React.ReactNode;
  /**
   * Whether to animate vertically instead of horizontally
   * @default false
   */
  vertical?: boolean;
  /**
   * Number of times to repeat the content
   * @default 4
   */
  repeat?: number;
  /**
   * Seconds for one copy of the content to scroll past
   * @default 40
   */
  duration?: number;
  /**
   * Fade the content out at both edges with a mask
   * @default false
   */
  fade?: boolean;
}

export function Marquee({
  className,
  reverse = false,
  pauseOnHover = false,
  children,
  vertical = false,
  repeat = 4,
  duration = 40,
  fade = false,
  style,
  ...props
}: MarqueeProps) {
  const ref = useRef<HTMLDivElement>(null);
  // Stop the loop while the strip is offscreen.
  const inView = useInView(ref, { margin: "200px" });

  return (
    <div
      ref={ref}
      {...props}
      data-paused={inView ? undefined : "true"}
      style={{ "--duration": `${duration}s`, ...style } as React.CSSProperties}
      className={cn(
        "wl-marquee group flex gap-[var(--gap)] overflow-hidden p-2 [--gap:1rem]",
        {
          "flex-row": !vertical,
          "flex-col": vertical,
          "[mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]":
            fade && !vertical,
          "[mask-image:linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)]":
            fade && vertical,
        },
        className,
      )}
    >
      {Array.from({ length: Math.max(1, repeat) }, (_, i) => (
        <div
          key={i}
          className={cn("flex shrink-0 justify-around gap-[var(--gap)]", {
            "wl-marquee-track flex-row": !vertical,
            "wl-marquee-track-vertical flex-col": vertical,
            "group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]":
              pauseOnHover,
            "[animation-direction:reverse]": reverse,
          })}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
