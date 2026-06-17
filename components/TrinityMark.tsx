"use client";

import * as React from "react";

export type TrinityMarkProps = {
  /** Rendered width & height in px (the artwork is a square). */
  size?: number;
  /** Color of the two lower dots, the guide ring, and the center pip. */
  color?: string;
  /** Color of the top (accent) dot. */
  accent?: string;
  className?: string;
};

/**
 * Trinity mark — three dots at 120° around an empty center.
 * viewBox is 64×64; geometry is centered via translate(32,32):
 *   - top dot      (0, -22)  ← accent
 *   - lower-right  (19.05, 11)
 *   - lower-left   (-19.05, 11)   (±120° at radius 22)
 *   - guide ring   r=26, faint
 *   - center pip   r=1.6
 */
export function TrinityMark({
  size = 64,
  color = "currentColor", // inherits text color (flips with light/dark theme)
  accent = "#C9A56C",     // gold/brass
  className,
}: TrinityMarkProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      role="img"
      aria-label="Trinity mark"
      className={className}
    >
      <g transform="translate(32 32)">
        <circle r="26" fill="none" stroke={color} strokeWidth="1" opacity="0.22" />
        <circle cx="0" cy="-22" r="6.5" fill={accent} />
        <circle cx="19.05" cy="11" r="6.5" fill={color} />
        <circle cx="-19.05" cy="11" r="6.5" fill={color} />
        <circle r="1.6" fill={color} />
      </g>
    </svg>
  );
}
