import React from "react";
import { ArrowUpRight, MapPin, MessageCircle, Phone } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_CONFIG, buildWhatsAppEnquiryUrl } from "@/data/site-config";
import { PageHeader } from "@/components/PageHeader";
import { ContactFormWithParams } from "@/components/ContactFormWithParams";
import { LocationMap } from "@/components/LocationMap";
import { ServiceAreas } from "@/components/ServiceAreas";
import { ProcessTimeline } from "@/components/ProcessTimeline";

export const metadata = buildPageMetadata({
  title: "Contact Us",
  description:
    "Contact Dasu Invisible Grill in Vijayawada for invisible grills, pigeon control, and mosquito protection enquiries. Call +91 7842174626 or enquire via WhatsApp.",
  path: "/contact/",
});

export default function ContactPage() {
  const quickWaUrl = buildWhatsAppEnquiryUrl(
    `Hello ${SITE_CONFIG.companyName}, I would like to discuss home protection solutions in ${SITE_CONFIG.city}.`
  );

  return (
    <>
      <PageHeader
        eyebrow="Contact Us"
        title="Get a Quotation in Vijayawada"
        description="Reach our team directly by phone or submit your enquiry via WhatsApp to discuss invisible grills, pigeon control, or mosquito protection."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
      />

      <section className="bg-arch-grid bg-[#f4f7fb] py-16 lg:py-24">
        <div className="container-arch grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Contact Details */}
          <div className="space-y-6 lg:col-span-5">
            <div className="border border-[#e2e8f0] bg-white p-7 sm:p-8">
              <span className="font-heading text-[12px] font-semibold tracking-[0.2em] text-[#0755c9] uppercase">
                Business Details
              </span>
              <h2 className="mt-2 font-heading text-[24px] font-bold text-[#082568]">
                {SITE_CONFIG.fullTitleName}
              </h2>
              <p className="mt-1 text-[14px] text-[#4b5563]">
                {SITE_CONFIG.tagline}
              </p>

              <div className="mt-7 space-y-6 border-t border-[#e2e8f0] pt-6">
                <a
                  href={SITE_CONFIG.phoneUrl}
                  className="flex items-start gap-4 group"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#ed171f] text-white">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-[12px] font-semibold tracking-[0.14em] text-[#4b5563] uppercase">
                      Phone Number
                    </div>
                    <div className="mt-0.5 font-heading text-[19px] font-bold text-[#082568] group-hover:text-[#0755c9]">
                      {SITE_CONFIG.phoneDisplay}
                    </div>
                  </div>
                </a>

                <a
                  href={quickWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 group"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#16a34a] text-white">
                    <MessageCircle className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-[12px] font-semibold tracking-[0.14em] text-[#4b5563] uppercase">
                      WhatsApp Enquiry
                    </div>
                    <div className="mt-0.5 inline-flex items-center gap-1 font-heading text-[16px] font-semibold text-[#082568] group-hover:text-[#15803d]">
                      <span>Start a chat on WhatsApp</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </div>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#082568] text-white">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-[12px] font-semibold tracking-[0.14em] text-[#4b5563] uppercase">
                      Address
                    </div>
                    <address className="mt-0.5 text-[15px] not-italic leading-relaxed text-[#111827]">
                      {SITE_CONFIG.address.line1}
                      <br />
                      {SITE_CONFIG.address.line2}
                    </address>
                    <a
                      href={SITE_CONFIG.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 border border-[#082568] px-4 py-2 text-[13px] font-semibold text-[#082568] transition-colors hover:bg-[#082568] hover:text-white"
                    >
                      <span>Open in Google Maps</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-l-4 border-[#0755c9] bg-white p-5 text-[13.5px] leading-relaxed text-[#4b5563]">
              Enquiries submitted through this form open directly in WhatsApp
              with your message pre-filled to{" "}
              <strong className="font-semibold text-[#082568]">
                {SITE_CONFIG.phoneDisplay}
              </strong>
              .
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7">
            <ContactFormWithParams />
          </div>
        </div>
      </section>

      <LocationMap />

      <ServiceAreas />

      <ProcessTimeline />
    </>
  );
}
