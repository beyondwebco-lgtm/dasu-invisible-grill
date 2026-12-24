import React from "react";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/data/site-config";
import { PageHeader } from "@/components/PageHeader";

export const metadata = buildPageMetadata({
  title: "Terms and Conditions",
  description: `Terms and Conditions governing use of the ${SITE_CONFIG.fullTitleName} website and service enquiries.`,
  path: "/terms-and-conditions/",
});

export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Terms and Conditions"
        description={`Please review the general terms governing the use of the ${SITE_CONFIG.companyName} website.`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Terms and Conditions" },
        ]}
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="container-arch max-w-3xl space-y-8 text-[15.5px] leading-[1.8] text-[#374151]">
          <div>
            <h2 className="font-heading text-[22px] font-bold text-[#082568]">
              1. Informational Purpose
            </h2>
            <p className="mt-3">
              The information on this website is provided for general overview
              and enquiry purposes only. Service categories listed on the site
              are subject to confirmation during site discussion, measurement,
              and written quotation.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-[22px] font-bold text-[#082568]">
              2. Quotations &amp; Scope of Work
            </h2>
            <p className="mt-3">
              Any final pricing, scope, material details, timelines, and
              installation conditions are determined individually after site
              measurement and mutual confirmation between the customer and{" "}
              {SITE_CONFIG.companyName}.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-[22px] font-bold text-[#082568]">
              3. Representative Imagery
            </h2>
            <p className="mt-3">
              Certain photographs used on this website serve as representative
              architectural visual references illustrating suitable applications
              and living spaces. Actual completed installation appearance may
              vary depending on site structure and selected configurations.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-[22px] font-bold text-[#082568]">
              4. External Links
            </h2>
            <p className="mt-3">
              Links to WhatsApp, phone dialers, and Google Maps are provided for
              convenience. {SITE_CONFIG.companyName} is not responsible for the
              availability or policies of external services.
            </p>
          </div>

          <div className="border-t border-[#e2e8f0] pt-6">
            <h2 className="font-heading text-[20px] font-bold text-[#082568]">
              Contact Details
            </h2>
            <p className="mt-2">
              {SITE_CONFIG.companyName}
              <br />
              {SITE_CONFIG.address.full}
              <br />
              Phone:{" "}
              <a
                href={SITE_CONFIG.phoneUrl}
                className="font-semibold text-[#0755c9] underline underline-offset-4"
              >
                {SITE_CONFIG.phoneDisplay}
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
