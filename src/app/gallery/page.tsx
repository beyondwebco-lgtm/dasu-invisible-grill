import React from "react";
import { buildPageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { GallerySection } from "@/components/GallerySection";
import { CtaBand } from "@/components/CtaBand";

export const metadata = buildPageMetadata({
  title: "Gallery",
  description:
    "View real balcony, window, staircase, pigeon net, and ceiling hanger installation photos and site videos by Dasu Invisible Grill in Vijayawada.",
  path: "/gallery/",
  ogImage: "/images/gallery/balcony-panorama-invisible-grill.webp",
});

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Gallery"
        title="Project Installation Gallery"
        description="Real photographs and walkthrough videos of invisible grills, pigeon netting, and ceiling hanger installations."
        image="/images/gallery/balcony-panorama-invisible-grill.webp"
        imageAlt="Apartment balcony view through vertical invisible grills overlooking a sunset skyline"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Gallery" }]}
      />
      <section className="bg-white py-16 lg:py-24">
        <div className="container-arch">
          <GallerySection showHeading={false} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
