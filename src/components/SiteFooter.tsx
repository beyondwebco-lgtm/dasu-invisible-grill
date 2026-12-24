import React from "react";
import Link from "next/link";
import { MapPin, Phone, MessageCircle, ArrowUpRight } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { SITE_CONFIG, buildWhatsAppEnquiryUrl } from "@/data/site-config";
import { SERVICES } from "@/data/services";

export function SiteFooter() {
  const currentYear = new Date().getFullYear();
  const footerWhatsAppUrl = buildWhatsAppEnquiryUrl(
    `Hello ${SITE_CONFIG.companyName}, I would like to enquire about your solutions in ${SITE_CONFIG.city}.`
  );

  return (
    <footer className="relative bg-[#082568] text-white">
      <div className="bg-cable-lines">
        <div className="container-arch py-16 lg:py-20">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand & About */}
            <div className="lg:col-span-4">
              <Link href="/" className="inline-block">
                <BrandLogo variant="light" />
              </Link>
              <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-white/75">
                Dasu Invisible Grill, based in Vijayawada, offers invisible grill,
                pigeon control, and mosquito protection solutions focused on
                practical comfort, ventilation, and modern architectural aesthetics.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={SITE_CONFIG.phoneUrl}
                  className="inline-flex items-center gap-2 bg-[#ed171f] px-4 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#c81017]"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>Call Now</span>
                </a>
                <a
                  href={footerWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-white/25 bg-white/5 px-4 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-white/10"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <h2 className="font-heading text-[13px] font-semibold tracking-[0.16em] text-white/60 uppercase">
                Quick Links
              </h2>
              <ul className="mt-5 space-y-3 text-[15px]">
                {SITE_CONFIG.quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-white/85 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="lg:col-span-3">
              <h2 className="font-heading text-[13px] font-semibold tracking-[0.16em] text-white/60 uppercase">
                Services
              </h2>
              <ul className="mt-5 space-y-3 text-[15px]">
                {SERVICES.map((service) => (
                  <li key={service.id}>
                    <Link
                      href={service.href}
                      className="text-white/85 transition-colors hover:text-white"
                    >
                      {service.shortTitle}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/services/"
                    className="inline-flex items-center gap-1 text-white/85 transition-colors hover:text-white"
                  >
                    <span>Explore All Services</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact & Address */}
            <div className="lg:col-span-3">
              <h2 className="font-heading text-[13px] font-semibold tracking-[0.16em] text-white/60 uppercase">
                Contact Information
              </h2>
              <div className="mt-5 space-y-4 text-[15px] text-white/80">
                <a
                  href={SITE_CONFIG.phoneUrl}
                  className="flex items-start gap-3 transition-colors hover:text-white"
                >
                  <Phone className="mt-1 h-4 w-4 shrink-0 text-[#ed171f]" />
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                </a>
                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#0755c9]" />
                  <div>
                    <address className="not-italic leading-relaxed">
                      {SITE_CONFIG.address.line1}
                      <br />
                      {SITE_CONFIG.address.line2}
                    </address>
                    <p className="mt-2 text-[13px] text-white/65">
                      {SITE_CONFIG.serviceCoverage.shortLabel}
                    </p>
                  </div>
                </div>
                <a
                  href={SITE_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-white underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-white"
                >
                  <span>View on Google Maps</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/15 bg-[#051845] pb-[calc(4.75rem+env(safe-area-inset-bottom))] lg:pb-0">
        <div className="container-arch flex flex-col items-start justify-between gap-4 py-6 text-[13px] text-white/70 md:flex-row md:items-center">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>
              &copy; {currentYear} {SITE_CONFIG.companyName}. All rights reserved.
            </span>
            <Link href="/privacy-policy/" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions/"
              className="transition-colors hover:text-white"
            >
              Terms and Conditions
            </Link>
          </div>
          <div className="text-white/75">{SITE_CONFIG.credit.label}</div>
        </div>
      </div>
    </footer>
  );
}
