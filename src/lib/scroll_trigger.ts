import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * One place to set up GSAP ScrollTrigger for scroll-linked and cinematic
 * moments the framer-motion wrappers don't cover: hero zoom-outs tied to
 * scroll, pinned feature bands, horizontal chapters.
 *
 *   const sectionRef = useRef<HTMLElement>(null);
 *   useScrollTriggerSetup(() => {
 *     if (!sectionRef.current) return;
 *     const tl = gsap.timeline({
 *       scrollTrigger: {
 *         trigger: sectionRef.current,
 *         start: "top top",
 *         end: "+=100%",
 *         scrub: true,
 *         pin: true,
 *       },
 *     });
 *     tl.to(sectionRef.current.querySelector(".bg"), { scale: 1.2 });
 *   }, []);
 */

/** Register ScrollTrigger once, idempotently. */
let registered = false;
function registerOnce(): void {
  if (registered) return;
  gsap.registerPlugin(ScrollTrigger);
  registered = true;
}

/**
 * A `useEffect` wrapper that registers ScrollTrigger, runs the setup inside a
 * `gsap.context()` and cleans up every tween/trigger on unmount or dependency
 * change. Respects `prefers-reduced-motion` by skipping the setup entirely.
 */
export function useScrollTriggerSetup(
  setup: (ctx: gsap.Context) => void,
  deps: readonly unknown[] = [],
): void {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    registerOnce();
    const ctx = gsap.context(() => setup(ctx));
    return () => ctx.revert();

  }, deps);
}

export { gsap, ScrollTrigger };
