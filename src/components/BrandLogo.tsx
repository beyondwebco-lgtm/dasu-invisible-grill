import React from "react";
import Image from "next/image";
import { SITE_CONFIG } from "@/data/site-config";

interface BrandLogoProps {
  variant?: "dark" | "light";
  compact?: boolean;
  className?: string;
}

/**
 * Official Dasu Invisible Grill logo rendered from /public/images/logo.webp.
 * - On light backgrounds (header), renders transparently and seamlessly against white.
 * - On dark navy backgrounds (footer), sits on a refined crisp white plate so the
 *   deep blue roof, navy lettering, and warm balcony highlights stay crystal clear.
 */
export function BrandLogo({
  variant = "dark",
  compact = false,
  className = "",
}: BrandLogoProps) {
  const isLight = variant === "light";

  if (isLight) {
    return (
      <span
        className={`inline-flex items-center gap-3.5 rounded-md bg-gradient-to-b from-white to-[#f2f6fc] px-4 py-2.5 shadow-[0_10px_28px_rgba(3,14,42,0.28)] ring-1 ring-white/50 select-none ${className}`}
      >
        <Image
          src="/images/logo.webp"
          alt={`${SITE_CONFIG.companyName} — ${SITE_CONFIG.tagline}`}
          width={640}
          height={294}
          className="h-[52px] w-auto object-contain sm:h-[58px]"
        />
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <Image
        src="/images/logo.webp"
        alt={`${SITE_CONFIG.companyName} — ${SITE_CONFIG.tagline}`}
        width={640}
        height={294}
        priority
        className={`w-auto object-contain ${
          compact
            ? "h-[42px]"
            : "h-[44px] min-[380px]:h-[50px] sm:h-[58px]"
        }`}
      />
      {!compact && (
        <span className="hidden border-l border-[#dbe4f2] pl-3 leading-tight xl:flex xl:flex-col">
          <span className="font-heading text-[11px] font-bold tracking-[0.14em] text-[#082568] uppercase">
            {SITE_CONFIG.city}
          </span>
          <span className="mt-0.5 text-[10.5px] font-medium tracking-[0.04em] text-[#0755c9]">
            {SITE_CONFIG.tagline}
          </span>
        </span>
      )}
    </span>
  );
}
