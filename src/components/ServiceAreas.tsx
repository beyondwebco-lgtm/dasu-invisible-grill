import React from "react";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppEnquiryUrl } from "@/data/site-config";
import { Reveal } from "@/components/MotionPrimitives";

export function ServiceAreas() {
  const waUrl = buildWhatsAppEnquiryUrl(
    `Hello ${SITE_CONFIG.companyName}, I would like to check service availability in my area near ${SITE_CONFIG.city}.`
  );

  return (
    <section className="border-t border-[#e2e8f0] bg-white py-20 lg:py-24">
      <div className="container-arch grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
        <Reveal className="lg:col-span-5">
          <div className="mb-3 flex items-center gap-3">
            <span className="h-[2px] w-8 bg-[#ed171f]" aria-hidden="true" />
            <span className="font-heading text-[12px] font-semibold tracking-[0.2em] text-[#0755c9] uppercase">
              Service Coverage
            </span>
          </div>
          <h2 className="font-heading text-[30px] font-bold leading-[1.18] text-[#082568] sm:text-[38px]">
            All Areas in {SITE_CONFIG.city} &amp; Near {SITE_CONFIG.serviceCoverage.radiusKm} km
          </h2>
          <p className="mt-4 text-[15.5px] leading-[1.75] text-[#4b5563]">
            We handle enquiries, requirement discussions, and site measurements
            across all neighbourhoods in {SITE_CONFIG.city} as well as
            surrounding localities within approximately{" "}
            {SITE_CONFIG.serviceCoverage.radiusKm} km.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#ed171f] px-5 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#c81017]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Check Your Area</span>
            </a>
            <a
              href={SITE_CONFIG.phoneUrl}
              className="inline-flex items-center gap-2 border border-[#082568] px-5 py-3 text-[14px] font-semibold text-[#082568] transition-colors hover:bg-[#082568] hover:text-white"
            >
              <Phone className="h-4 w-4" />
              <span>Call Now</span>
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-7">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="border border-[#e2e8f0] bg-[#f4f7fb] p-6 sm:p-7">
              <div className="mb-4 flex items-center gap-2.5 border-b border-[#cbd5e1] pb-3.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#0755c9]" />
                <h3 className="font-heading text-[16px] font-bold text-[#082568]">
                  All Vijayawada City Areas
                </h3>
              </div>
              <ul className="grid grid-cols-1 gap-x-4 gap-y-2.5 text-[14px] text-[#374151] min-[420px]:grid-cols-2">
                {SITE_CONFIG.serviceCoverage.vijayawadaAreas.map((area) => (
                  <li key={area} className="flex items-center gap-2">
                    <span
                      className="h-1.5 w-1.5 shrink-0 bg-[#0755c9]"
                      aria-hidden="true"
                    />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-[#e2e8f0] bg-[#f4f7fb] p-6 sm:p-7">
              <div className="mb-4 flex items-center gap-2.5 border-b border-[#cbd5e1] pb-3.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#ed171f]" />
                <h3 className="font-heading text-[16px] font-bold text-[#082568]">
                  Nearby Areas (Within {SITE_CONFIG.serviceCoverage.radiusKm} km)
                </h3>
              </div>
              <ul className="grid grid-cols-1 gap-x-4 gap-y-2.5 text-[14px] text-[#374151] min-[420px]:grid-cols-2">
                {SITE_CONFIG.serviceCoverage.nearbyAreas.map((area) => (
                  <li key={area} className="flex items-center gap-2">
                    <span
                      className="h-1.5 w-1.5 shrink-0 bg-[#ed171f]"
                      aria-hidden="true"
                    />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-[#cbd5e1] pt-3.5 text-[12.5px] leading-relaxed text-[#64748b]">
                Located slightly outside these listed areas? Reach out to our
                team to confirm availability near Vijayawada.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
