import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  breadcrumbs: { label: string; href?: string }[];
}

export function PageHeader({
  eyebrow,
  title,
  description,
  image = "/images/hero-invisible-grills.webp",
  imageAlt = "Modern apartment balcony architecture",
  breadcrumbs,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-[#082568] text-white">
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-center opacity-25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#051845]/95 via-[#082568]/88 to-[#082568]/70"
      />
      <div className="container-arch relative z-10 py-16 sm:py-20 lg:py-24">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1.5 text-[13px] text-white/75">
            {breadcrumbs.map((crumb, idx) => (
              <li key={crumb.label} className="inline-flex items-center gap-1.5">
                {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-white/45" />}
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    className="transition-colors hover:text-white"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-white">{crumb.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className="max-w-3xl">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-[2px] w-8 bg-[#ed171f]" aria-hidden="true" />
            <span className="font-heading text-[12px] font-semibold tracking-[0.2em] text-white/85 uppercase">
              {eyebrow}
            </span>
          </div>
          <h1 className="font-heading text-[28px] font-bold leading-[1.15] tracking-[-0.025em] text-white min-[400px]:text-[32px] sm:text-[44px] lg:text-[52px]">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-[16px] leading-[1.7] text-white/80 sm:text-[17px]">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
