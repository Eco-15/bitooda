type Props = { className?: string };

// Monochrome BitOoda wordmark, scales by height (set via className, e.g. h-5).
export function Wordmark({ className }: Props) {
  return (
    <svg
      className={className}
      viewBox="0 0 132 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="BitOoda"
    >
      <text
        x="0"
        y="21"
        fill="currentColor"
        fontFamily="var(--font-fraunces), serif"
        fontSize="23"
        fontWeight="500"
        letterSpacing="-0.2"
      >
        BitOoda
      </text>
    </svg>
  );
}
