import React from "react";
import { buildPageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { GallerySection } from "@/components/GallerySection";
import { CtaBand } from "@/components/CtaBand";

export const metadata = buildPageMetadata({
  title: "Gallery",
  description:
    "Browse representative architectural spaces showcasing balconies, windows, staircases, and living areas suited for invisible grills, pigeon control, and mosquito protection.",
  path: "/gallery/",
});

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Gallery"
        title="Visual Reference Gallery"
        description="Filter representative architectural spaces across invisible grills, pigeon control, and mosquito protection applications."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Gallery" }]}
      />
      <section className="bg-white py-16 lg:py-24">
        <div className="container-arch">
          <div className="mb-10 border-l-4 border-[#0755c9] bg-[#f4f7fb] px-5 py-4 text-[14px] leading-relaxed text-[#374151]">
            <strong className="font-semibold text-[#082568]">
              Transparency Note:
            </strong>{" "}
            Images currently shown below are representative architectural
            reference visuals illustrating suitable spaces and aesthetics — not
            actual completed client projects. Genuine project photographs can be
            substituted once supplied by the business owner.
          </div>
          <GallerySection showHeading={false} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
