import React from "react";
import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppEnquiryUrl } from "@/data/site-config";

interface CtaBandProps {
  title?: string;
  description?: string;
}

export function CtaBand({
  title = "Plan a Cleaner, Safer View for Your Space",
  description = "Speak with Dasu Invisible Grill in Vijayawada to discuss invisible grills, pigeon control, or mosquito protection options and schedule a measurement.",
}: CtaBandProps) {
  const waUrl = buildWhatsAppEnquiryUrl(
    `Hello ${SITE_CONFIG.companyName}, I would like to request a quotation in ${SITE_CONFIG.city}.`
  );

  return (
    <section className="relative overflow-hidden bg-[#082568] text-white">
      <div className="bg-cable-lines py-16 lg:py-20">
        <div className="container-arch flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#ed171f]" aria-hidden="true" />
              <span className="font-heading text-[12px] font-semibold tracking-[0.2em] text-white/80 uppercase">
                {SITE_CONFIG.tagline}
              </span>
            </div>
            <h2 className="font-heading text-[28px] font-bold leading-[1.2] text-white sm:text-[36px]">
              {title}
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.7] text-white/80">
              {description}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap gap-3.5">
            <Link
              href="/contact/"
              className="inline-flex items-center justify-center bg-[#ed171f] px-7 py-3.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#c81017] sm:text-[15px]"
            >
              Request a Quote
            </Link>
            <a
              href={SITE_CONFIG.phoneUrl}
              className="inline-flex items-center justify-center gap-2 border border-white/40 bg-white/5 px-6 py-3.5 text-[14px] font-semibold text-white transition-colors hover:bg-white hover:text-[#082568] sm:text-[15px]"
            >
              <Phone className="h-4 w-4" />
              <span>Call Now</span>
            </a>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-white/25 px-5 py-3.5 text-[14px] font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
