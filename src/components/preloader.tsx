import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type TargetAndTransition,
} from "framer-motion";

/**
 * A brand-first page preloader. The expanded brief owns the look: pass the
 * animated logo, textured curtain, heading reveal etc. as `children`.
 *
 * The site always loads, even if an asset stalls: the preloader dismisses on
 * window load OR after `maxDurationMs`, whichever comes first. Under
 * `prefers-reduced-motion` it renders a 150ms fade and dismisses immediately.
 *
 *   <Preloader
 *     brandColor="#1a0f06"
 *     accentColor="#c9a96e"
 *     maxDurationMs={1800}
 *     transition="mask-up"
 *   >
 *     <AnimatedLogo />
 *     <TypingHeadline />
 *   </Preloader>
 *   <HeroSection />  // sits behind the preloader until it dismisses
 */
export type PreloaderTransition = "fade" | "mask-up" | "wipe-side" | "zoom-out";

export interface PreloaderProps {
  children?: ReactNode;
  /** Background colour of the overlay. */
  brandColor?: string;
  /** Optional accent used by the default progress bar. */
  accentColor?: string;
  /** Max time the overlay stays, even if `load` never fires. 1200-2500ms. */
  maxDurationMs?: number;
  /** Shortest time the overlay stays, so it isn't a 50ms flash. */
  minDurationMs?: number;
  /** How the overlay exits. */
  transition?: PreloaderTransition;
  /** Fires once the overlay has fully left. */
  onDone?: () => void;
}

const exitVariants: Record<PreloaderTransition, TargetAndTransition> = {
  fade: { opacity: 0 },
  "mask-up": { y: "-100%" },
  "wipe-side": { x: "-100%" },
  "zoom-out": { scale: 1.08, opacity: 0 },
};

export function Preloader({
  children,
  brandColor = "#0b0b0b",
  accentColor = "#ffffff",
  maxDurationMs = 1_800,
  minDurationMs = 600,
  transition = "mask-up",
  onDone,
}: PreloaderProps) {
  const reduce = useReducedMotion();
  const [show, setShow] = useState(true);
  const [progress, setProgress] = useState(0);
  const startedAt = useRef<number>(Date.now());

  useEffect(() => {
    if (reduce) {
      setShow(false);
      return;
    }
    let dismissed = false;
    const dismiss = () => {
      if (dismissed) return;
      dismissed = true;
      const elapsed = Date.now() - startedAt.current;
      const wait = Math.max(0, minDurationMs - elapsed);
      window.setTimeout(() => setShow(false), wait);
    };
    const onLoad = () => dismiss();
    const maxTimer = window.setTimeout(dismiss, maxDurationMs);
    if (document.readyState === "complete") dismiss();
    else window.addEventListener("load", onLoad, { once: true });

    const ticker = window.setInterval(() => {
      const elapsed = Date.now() - startedAt.current;
      const p = Math.min(0.92, elapsed / maxDurationMs);
      setProgress(p);
    }, 60);
    return () => {
      window.clearTimeout(maxTimer);
      window.clearInterval(ticker);
      window.removeEventListener("load", onLoad);
    };
  }, [reduce, maxDurationMs, minDurationMs]);

  return (
    <AnimatePresence
      onExitComplete={() => {
        setProgress(1);
        onDone?.();
      }}
    >
      {show ? (
        <motion.div
          key="preloader"
          aria-hidden="true"
          initial={reduce ? { opacity: 1 } : { opacity: 1 }}
          exit={reduce ? { opacity: 0 } : exitVariants[transition]}
          transition={{
            duration: reduce ? 0.15 : 0.75,
            ease: [0.65, 0, 0.35, 1],
          }}
          style={{ background: brandColor }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden"
        >
          <div className="flex-1 flex items-center justify-center w-full">
            {children ?? (
              <DefaultBrandMark accentColor={accentColor} />
            )}
          </div>
          <div
            className="w-full max-w-xs h-[2px] mb-10 overflow-hidden rounded-full"
            style={{ background: "rgba(255,255,255,0.12)" }}
          >
            <div
              className="h-full origin-left"
              style={{
                background: accentColor,
                width: `${Math.round(progress * 100)}%`,
                transition: "width 0.2s linear",
              }}
            />
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function DefaultBrandMark({ accentColor }: { accentColor: string }) {
  return (
    <motion.div
      initial={{ scale: 0.92, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col items-center gap-4"
    >
      <div
        className="w-14 h-14 rounded-full"
        style={{
          background: `radial-gradient(circle at 30% 30%, ${accentColor}, transparent 70%)`,
        }}
      />
    </motion.div>
  );
}
