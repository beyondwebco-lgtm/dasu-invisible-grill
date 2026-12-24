import React from "react";
import { buildPageMetadata } from "@/lib/seo";
import { SERVICES } from "@/data/services";
import { ServiceDetailView } from "@/components/ServiceDetailView";

const service = SERVICES.find((s) => s.slug === "invisible-grills")!;

export const metadata = buildPageMetadata({
  title: "Invisible Grills",
  description:
    "Invisible balcony grills, window invisible grills, staircase invisible grills, and utility area grills in Vijayawada by Dasu Invisible Grill.",
  path: "/invisible-grills/",
  ogImage: service.image,
});

export default function InvisibleGrillsPage() {
  return <ServiceDetailView service={service} />;
}
