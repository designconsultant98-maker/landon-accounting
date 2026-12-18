import React, { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionStyle,
  type SpringOptions,
} from "framer-motion";
import { cn } from "@/lib/utils";

export type TiltCardProps = {
  children: React.ReactNode;
  className?: string;
  style?: MotionStyle;
  /** Maximum tilt in degrees at the card's edge. */
  rotationFactor?: number;
  /** Tilt towards the cursor instead of away from it. */
  reverse?: boolean;
  springOptions?: SpringOptions;
  /** CSS perspective in px (smaller = stronger 3D). */
  perspective?: number;
};

export function TiltCard({
  children,
  className,
  style,
  rotationFactor = 15,
  reverse = false,
  springOptions,
  perspective = 1000,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const xSpring = useSpring(x, springOptions);
  const ySpring = useSpring(y, springOptions);

  const rotateX = useTransform(
    ySpring,
    [-0.5, 0.5],
    reverse ? [rotationFactor, -rotationFactor] : [-rotationFactor, rotationFactor],
  );
  const rotateY = useTransform(
    xSpring,
    [-0.5, 0.5],
    reverse ? [-rotationFactor, rotationFactor] : [rotationFactor, -rotationFactor],
  );

  const transform = useMotionTemplate`perspective(${perspective}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    // Touch and pen drags scroll the page; only a mouse tilts the card.
    if (!ref.current || e.pointerType !== "mouse") return;
    const rect = ref.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  if (reduceMotion) {
    return (
      <motion.div ref={ref} className={cn(className)} style={style}>
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      ref={ref}
      className={cn(className)}
      style={{
        transformStyle: "preserve-3d",
        ...style,
        transform,
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {children}
    </motion.div>
  );
}
