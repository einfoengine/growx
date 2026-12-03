import { useId } from "react";

/** The hero's wavy green-on-ink stripes, as a decorative blob. Position it
 *  with `className` (absolute + size); the blob fills its box. */
export default function WaveStripes({ className = "" }: { className?: string }) {
  const id = useId();
  return (
    <svg aria-hidden="true" viewBox="0 0 400 300" preserveAspectRatio="none" className={`pointer-events-none ${className}`}>
      <defs>
        <pattern id={id} width="64" height="34" patternUnits="userSpaceOnUse" patternTransform="rotate(-18)">
          <rect width="64" height="34" fill="#03101d" />
          <path d="M-16 17 Q0 5 16 17 T48 17 T80 17" fill="none" stroke="#37ca37" strokeWidth="13" />
        </pattern>
      </defs>
      <path d="M0 300 C40 160 150 70 400 60 L400 300Z" fill={`url(#${id})`} />
    </svg>
  );
}
