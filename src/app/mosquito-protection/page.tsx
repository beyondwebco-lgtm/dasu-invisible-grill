import React from "react";
import { buildPageMetadata } from "@/lib/seo";
import { SERVICES } from "@/data/services";
import { ServiceDetailView } from "@/components/ServiceDetailView";

const service = SERVICES.find((s) => s.slug === "mosquito-protection")!;

export const metadata = buildPageMetadata({
  title: "Mosquito Mesh & Protection",
  description:
    "Window mosquito mesh, door mosquito mesh, and sliding mosquito mesh solutions for comfortable living spaces in Vijayawada by Dasu Invisible Grill.",
  path: "/mosquito-protection/",
  ogImage: service.image,
});

export default function MosquitoProtectionPage() {
  return <ServiceDetailView service={service} />;
}
