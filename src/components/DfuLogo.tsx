import type { SVGProps } from "react";

interface DfuLogoProps extends SVGProps<SVGSVGElement> {
  size?: number;
}

/**
 * Geometric vector monogram representing Dance From Udinus (DFU),
 * matching the angular square-diamond emblem on the D'MENSION poster.
 */
export function DfuLogo({ size = 32, className, ...props }: DfuLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <rect
        x="2"
        y="2"
        width="36"
        height="36"
        rx="2"
        stroke="currentColor"
        strokeWidth="2.2"
      />
      <path
        d="M8 8L32 32M32 8L8 32"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="square"
      />
      <path
        d="M20 7L33 20L20 33L7 20L20 7Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="miter"
      />
      <path
        d="M14 14H26V26H14V14Z"
        fill="#0C0704"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M17.5 17.5L22.5 22.5M22.5 17.5L17.5 22.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="square"
      />
    </svg>
  );
}
