"use client";

import React from "react";
import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppEnquiryUrl } from "@/data/site-config";

export function FloatingActions() {
  const quickWhatsAppUrl = buildWhatsAppEnquiryUrl(
    `Hello ${SITE_CONFIG.companyName}, I would like to enquire about your solutions in ${SITE_CONFIG.city}.`
  );

  return (
    <>
      {/* Desktop / Tablet floating action buttons positioned cleanly clear of footer text */}
      <div className="fixed bottom-6 right-6 z-40 hidden flex-col gap-3 lg:flex">
        <a
          href={quickWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Enquire on WhatsApp"
          className="group flex h-12 w-12 items-center justify-center rounded-full bg-[#16a34a] text-white shadow-[0_10px_28px_rgba(22,163,74,0.35)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#15803d]"
        >
          <MessageCircle className="h-5 w-5" />
        </a>
        <a
          href={SITE_CONFIG.phoneUrl}
          aria-label={`Call ${SITE_CONFIG.companyName}`}
          className="group flex h-12 w-12 items-center justify-center rounded-full bg-[#ed171f] text-white shadow-[0_10px_28px_rgba(237,23,31,0.35)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#c81017]"
        >
          <Phone className="h-5 w-5" />
        </a>
      </div>

      {/* Compact WhatsApp floating button above mobile bottom bar */}
      <a
        href={quickWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Enquire on WhatsApp"
        style={{ bottom: "calc(4.5rem + env(safe-area-inset-bottom))" }}
        className="fixed right-4 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-[#16a34a] text-white shadow-[0_8px_24px_rgba(22,163,74,0.35)] transition-transform active:scale-95 lg:hidden"
      >
        <MessageCircle className="h-5 w-5" />
      </a>

      {/* Mobile Bottom Action Bar with iOS safe-area support */}
      <div
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[#e2e8f0] bg-white/95 shadow-[0_-8px_24px_rgba(8,37,104,0.08)] backdrop-blur-md lg:hidden"
      >
        <div className="grid grid-cols-2 divide-x divide-[#e2e8f0]">
          <a
            href={SITE_CONFIG.phoneUrl}
            className="flex items-center justify-center gap-2 bg-[#ed171f] py-3.5 text-[14px] font-semibold text-white active:bg-[#c81017]"
          >
            <Phone className="h-4 w-4" />
            <span>Call Now</span>
          </a>
          <Link
            href="/contact/"
            className="flex items-center justify-center gap-2 bg-[#082568] py-3.5 text-[14px] font-semibold text-white active:bg-[#051845]"
          >
            <span>Request Quote</span>
          </Link>
        </div>
      </div>
    </>
  );
}
