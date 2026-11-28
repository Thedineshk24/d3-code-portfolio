import type { SVGProps } from "react";

/**
 * Original hypothetical IDE brand emblem ("D3 Code") — chamfered hexagonal prism
 * with twin code chevrons and an orbital node that does not copy any existing IDE.
 */
export function IdeBrandMark({
  className = "size-4",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M12 2.25L20.5 7.1V16.9L12 21.75L3.5 16.9V7.1L12 2.25Z"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
      <path
        d="M9.75 9L6.75 12L9.75 15"
        stroke="var(--accent-cyan)"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.25 9L17.25 12L14.25 15"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="1.6" fill="var(--accent-gold)" />
    </svg>
  );
}
