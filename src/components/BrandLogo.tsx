import React from "react";

interface BrandLogoProps {
  variant?: "dark" | "light";
  compact?: boolean;
  className?: string;
}

/**
 * Brand wordmark & architectural cable emblem for Dasu Invisible Grill.
 * To swap in an official PNG/SVG logo later, place it in /public/images/logo.png
 * and replace the <svg> mark below with a <Image> or <img> tag.
 */
export function BrandLogo({
  variant = "dark",
  compact = false,
  className = "",
}: BrandLogoProps) {
  const isLight = variant === "light";

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#082568] ring-1 ring-white/15">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          {/* Architectural frame */}
          <rect
            x="2.5"
            y="2.5"
            width="19"
            height="19"
            rx="1.5"
            stroke="#FFFFFF"
            strokeWidth="1.6"
          />
          {/* Minimalist vertical invisible grill lines */}
          <line
            x1="7.5"
            y1="3.5"
            x2="7.5"
            y2="20.5"
            stroke="#FFFFFF"
            strokeOpacity="0.85"
            strokeWidth="1.2"
          />
          <line
            x1="12"
            y1="3.5"
            x2="12"
            y2="20.5"
            stroke="#0755C9"
            strokeWidth="1.5"
          />
          <line
            x1="16.5"
            y1="3.5"
            x2="16.5"
            y2="20.5"
            stroke="#FFFFFF"
            strokeOpacity="0.85"
            strokeWidth="1.2"
          />
          {/* Subtle red accent line symbolizing precision protection */}
          <rect x="2.5" y="18.2" width="19" height="2.4" fill="#ED171F" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-heading text-[15px] font-extrabold tracking-[0.06em] uppercase sm:text-[16px] ${
            isLight ? "text-white" : "text-[#082568]"
          }`}
        >
          Dasu
          <span className="ml-1.5 font-semibold tracking-[0.04em] opacity-90">
            Invisible Grill
          </span>
        </span>
        {!compact && (
          <span
            className={`mt-1 text-[10px] font-medium tracking-[0.18em] uppercase ${
              isLight ? "text-white/75" : "text-[#0755C9]"
            }`}
          >
            Clear View, Better Living
          </span>
        )}
      </span>
    </span>
  );
}
