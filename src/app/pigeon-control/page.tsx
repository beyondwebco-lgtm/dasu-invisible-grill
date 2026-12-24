import React from "react";
import { buildPageMetadata } from "@/lib/seo";
import { SERVICES } from "@/data/services";
import { ServiceDetailView } from "@/components/ServiceDetailView";

const service = SERVICES.find((s) => s.slug === "pigeon-control")!;

export const metadata = buildPageMetadata({
  title: "Pigeon Control & Bird Nets",
  description:
    "Practical pigeon control, balcony bird protection, pigeon safety nets, and window bird protection solutions in Vijayawada by Dasu Invisible Grill.",
  path: "/pigeon-control/",
  ogImage: service.image,
});

export default function PigeonControlPage() {
  return <ServiceDetailView service={service} />;
}
