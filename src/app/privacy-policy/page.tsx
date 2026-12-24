import React from "react";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/data/site-config";
import { PageHeader } from "@/components/PageHeader";

export const metadata = buildPageMetadata({
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_CONFIG.fullTitleName}. Learn how enquiries submitted via phone or WhatsApp are handled.`,
  path: "/privacy-policy/",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        description={`How ${SITE_CONFIG.companyName} handles information when you browse this website or contact our team.`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy" },
        ]}
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="container-arch max-w-3xl space-y-8 text-[15.5px] leading-[1.8] text-[#374151]">
          <div>
            <h2 className="font-heading text-[22px] font-bold text-[#082568]">
              1. Overview
            </h2>
            <p className="mt-3">
              This website for {SITE_CONFIG.fullTitleName} is an informational
              static website. It does not maintain user accounts, databases, or
              backend form storage.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-[22px] font-bold text-[#082568]">
              2. Information You Share
            </h2>
            <p className="mt-3">
              When you fill out the enquiry form on our Contact page, your
              entries (such as name, mobile number, location, required service,
              property type, and message) are formatted in your browser and
              opened in WhatsApp so you can send the message directly to our
              team. We do not store those entries on any website server.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-[22px] font-bold text-[#082568]">
              3. Third-Party Links &amp; Services
            </h2>
            <p className="mt-3">
              Clicking phone links, WhatsApp links, or Google Maps links takes
              you to third-party applications or websites governed by their own
              privacy policies and terms of service.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-[22px] font-bold text-[#082568]">
              4. Updates to This Policy
            </h2>
            <p className="mt-3">
              We may update this Privacy Policy periodically as our website or
              services evolve. Any changes will be posted on this page.
            </p>
          </div>

          <div className="border-t border-[#e2e8f0] pt-6">
            <h2 className="font-heading text-[20px] font-bold text-[#082568]">
              Contact for Privacy Questions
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
