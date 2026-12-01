"use client";

import React, { useId } from "react";

interface CoffeeSteamProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

const SIZE_MAP = {
  sm: "h-10 w-10",
  md: "h-14 w-14",
  lg: "h-20 w-20",
};

/**
 * Animated rising steam wisps for hot brew visuals.
 */
export function CoffeeSteam({ className = "", size = "md" }: CoffeeSteamProps) {
  const uid = useId().replace(/:/g, "");
  const gradId = `steamGrad-${uid}`;
  const blurId = `steamBlur-${uid}`;

  return (
    <div
      className={`pointer-events-none select-none ${SIZE_MAP[size]} ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 64 72"
        fill="none"
        className="h-full w-full overflow-visible"
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#EFE09D" stopOpacity="0.65" />
            <stop offset="55%" stopColor="#F5EFE6" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#F5EFE6" stopOpacity="0" />
          </linearGradient>
          <filter id={blurId} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="1.6" />
          </filter>
        </defs>

        <path
          d="M18 64 C13 50, 23 40, 17 26 C13 17, 19 9, 22 3"
          stroke={`url(#${gradId})`}
          strokeWidth="3.2"
          strokeLinecap="round"
          filter={`url(#${blurId})`}
          className="animate-steam-1"
        />
        <path
          d="M32 66 C38 50, 26 39, 33 24 C37 15, 31 8, 29 2"
          stroke={`url(#${gradId})`}
          strokeWidth="3.6"
          strokeLinecap="round"
          filter={`url(#${blurId})`}
          className="animate-steam-2"
        />
        <path
          d="M46 64 C42 51, 51 41, 45 27 C41 18, 47 10, 49 4"
          stroke={`url(#${gradId})`}
          strokeWidth="2.8"
          strokeLinecap="round"
          filter={`url(#${blurId})`}
          className="animate-steam-3"
        />
      </svg>
    </div>
  );
}
