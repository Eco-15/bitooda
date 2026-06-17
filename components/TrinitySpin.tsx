"use client";

import { motion, useReducedMotion } from "framer-motion";
import { TrinityMark, type TrinityMarkProps } from "@/components/TrinityMark";

/**
 * Continuous spin — for loaders/spinners. Rotates forever at a steady pace.
 * Respects prefers-reduced-motion (renders static when reduced).
 */
export function TrinitySpin({
  secondsPerTurn = 2.4,
  ...mark
}: TrinityMarkProps & { secondsPerTurn?: number }) {
  const reduced = useReducedMotion();
  return (
    <motion.span
      className="inline-flex"
      style={{ transformOrigin: "center" }}
      animate={reduced ? undefined : { rotate: 360 }}
      transition={{ duration: secondsPerTurn, repeat: Infinity, ease: "linear" }}
    >
      <TrinityMark {...mark} />
    </motion.span>
  );
}

/**
 * Hover spin — for a clickable logo. Springs ~120° (one "dot step") on hover.
 */
export function TrinityHoverSpin(props: TrinityMarkProps) {
  return (
    <motion.span
      className="inline-flex"
      style={{ transformOrigin: "center" }}
      whileHover={{ rotate: 120 }}
      transition={{ type: "spring", stiffness: 200, damping: 18 }}
    >
      <TrinityMark {...props} />
    </motion.span>
  );
}
