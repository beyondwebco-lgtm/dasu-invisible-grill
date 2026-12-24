import React from "react";
import { ArrowUpRight, MapPin, Navigation } from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";

interface LocationMapProps {
  compact?: boolean;
}

export function LocationMap({ compact = false }: LocationMapProps) {
  return (
    <section className={`border-t border-[#e2e8f0] bg-white ${compact ? "py-14 lg:py-20" : "py-16 lg:py-24"}`}>
      <div className="container-arch">
        <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#ed171f]" aria-hidden="true" />
              <span className="font-heading text-[12px] font-semibold tracking-[0.2em] text-[#0755c9] uppercase">
                Find Us in {SITE_CONFIG.city}
              </span>
            </div>
            <h2 className="font-heading text-[28px] font-bold leading-[1.18] text-[#082568] sm:text-[36px]">
              Visit Our Location
            </h2>
            <p className="mt-2.5 flex items-start gap-2 text-[15px] leading-relaxed text-[#4b5563]">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#0755c9]" />
              <span>
                {SITE_CONFIG.address.full}
                <span className="ml-2 inline-block text-[13px] font-medium text-[#64748b]">
                  ({SITE_CONFIG.coordinates.dms})
                </span>
                <span className="mt-1 block text-[13.5px] font-medium text-[#0755c9]">
                  {SITE_CONFIG.serviceCoverage.shortLabel}
                </span>
              </span>
            </p>
          </div>

          <a
            href={SITE_CONFIG.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 bg-[#082568] px-6 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#0755c9]"
          >
            <Navigation className="h-4 w-4" />
            <span>Open in Google Maps</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="relative overflow-hidden border border-[#e2e8f0] bg-[#f4f7fb] shadow-[0_18px_48px_rgba(8,37,104,0.06)]">
          <div className="aspect-[16/9] min-h-[340px] w-full sm:min-h-[400px] lg:aspect-[21/9]">
            <iframe
              title={`${SITE_CONFIG.fullTitleName} location map`}
              src={SITE_CONFIG.googleMapsEmbedUrl}
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
