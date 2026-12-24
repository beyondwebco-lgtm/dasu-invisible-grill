import React from "react";
import { buildPageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { ServiceCards } from "@/components/ServiceCards";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { ServiceAreas } from "@/components/ServiceAreas";
import { CtaBand } from "@/components/CtaBand";

export const metadata = buildPageMetadata({
  title: "Services",
  description:
    "Explore invisible grills, pigeon control, and mosquito protection solutions offered by Dasu Invisible Grill in Vijayawada for balconies, windows, staircases, and utility areas.",
  path: "/services/",
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Solutions"
        title="Invisible Grills, Pigeon Control & Mosquito Protection"
        description="Explore practical, modern protection solutions designed for apartments, independent houses, luxury villas, and commercial spaces in Vijayawada."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />
      <ServiceCards compactHeading />
      <div className="border-t border-[#e2e8f0] bg-[#f4f7fb]">
        <div className="container-arch py-8 text-[14px] text-[#4b5563]">
          <strong className="font-semibold text-[#082568]">Note:</strong>{" "}
          Individual sub-service categories listed on each page are proposed
          categories. Exact availability, scope, and configurations are
          confirmed during your requirement discussion and site measurement.
        </div>
      </div>
      <ProcessTimeline />
      <ServiceAreas />
      <CtaBand />
    </>
  );
}
