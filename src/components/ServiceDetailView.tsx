import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check, Phone } from "lucide-react";
import { type ServiceCategory, SERVICES } from "@/data/services";
import { SITE_CONFIG } from "@/data/site-config";
import { PageHeader } from "@/components/PageHeader";
import { ImageReveal, Reveal } from "@/components/MotionPrimitives";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { CtaBand } from "@/components/CtaBand";

interface ServiceDetailViewProps {
  service: ServiceCategory;
}

export function ServiceDetailView({ service }: ServiceDetailViewProps) {
  const otherServices = SERVICES.filter((s) => s.id !== service.id);

  return (
    <>
      <PageHeader
        eyebrow={service.eyebrow}
        title={service.title}
        description={service.heroDescription}
        image={service.image}
        imageAlt={service.imageAlt}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services/" },
          { label: service.shortTitle },
        ]}
      />

      {/* Overview Split */}
      <section className="bg-white py-20 lg:py-28">
        <div className="container-arch grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <Reveal>
              <div className="mb-3 flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[#ed171f]" aria-hidden="true" />
                <span className="font-heading text-[12px] font-semibold tracking-[0.2em] text-[#0755c9] uppercase">
                  Overview
                </span>
              </div>
              <h2 className="font-heading text-[30px] font-bold leading-[1.2] text-[#082568] sm:text-[38px]">
                Thoughtful Protection Tailored to Your Living Space
              </h2>
              <p className="mt-5 text-[16px] leading-[1.75] text-[#4b5563]">
                {service.summary} Every residential and commercial opening in
                Vijayawada has different dimensions, sunlight conditions, and
                everyday usage needs. We begin with a straightforward enquiry and
                measurement discussion so the final option aligns cleanly with
                your space.
              </p>

              <ul className="mt-7 space-y-3.5">
                {service.keyHighlights.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center bg-[#082568] text-white">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-[15px] leading-relaxed text-[#111827]">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-9 flex flex-wrap gap-3.5">
                <Link
                  href={`/contact/?service=${encodeURIComponent(service.enquiryValue)}`}
                  className="inline-flex items-center justify-center bg-[#ed171f] px-7 py-3.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#c81017]"
                >
                  Request a Quote
                </Link>
                <a
                  href={SITE_CONFIG.phoneUrl}
                  className="inline-flex items-center justify-center gap-2 border border-[#082568] px-7 py-3.5 text-[14px] font-semibold text-[#082568] transition-colors hover:bg-[#082568] hover:text-white"
                >
                  <Phone className="h-4 w-4" />
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                </a>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <div className="relative">
              <ImageReveal className="aspect-[4/3] w-full bg-[#f4f7fb]">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </ImageReveal>
              <div className="mt-4 grid grid-cols-2 gap-4">
                <ImageReveal delay={0.12} className="relative aspect-[16/10] bg-[#f4f7fb]">
                  <Image
                    src={service.secondaryImage}
                    alt={service.secondaryImageAlt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </ImageReveal>
                <div className="flex flex-col justify-between bg-[#082568] p-5 text-white sm:p-6">
                  <span className="font-heading text-[11px] font-semibold tracking-[0.18em] text-white/70 uppercase">
                    Suitable Spaces
                  </span>
                  <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1.5 text-[13px] font-medium text-white/95">
                    {service.suitableSpaces.map((space) => (
                      <span key={space}>{space}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Proposed Service Categories */}
      <section className="border-y border-[#e2e8f0] bg-[#f4f7fb] py-20 lg:py-24">
        <div className="container-arch">
          <Reveal className="mb-12 max-w-2xl">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#ed171f]" aria-hidden="true" />
              <span className="font-heading text-[12px] font-semibold tracking-[0.2em] text-[#0755c9] uppercase">
                Options &amp; Categories
              </span>
            </div>
            <h2 className="font-heading text-[28px] font-bold text-[#082568] sm:text-[36px]">
              Proposed {service.shortTitle} Options
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#4b5563]">
              The categories below represent proposed options that can be
              customized or confirmed with our team based on your site
              requirements.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {service.proposedSubServices.map((item, idx) => (
              <Reveal
                key={item.title}
                delay={idx * 0.06}
                className="flex flex-col border border-[#e2e8f0] bg-white p-7"
              >
                <span className="font-heading text-[12px] font-semibold tracking-[0.16em] text-[#0755c9]">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 font-heading text-[20px] font-bold text-[#082568]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.68] text-[#4b5563]">
                  {item.description}
                </p>
                <div className="mt-auto pt-5">
                  <Link
                    href={`/contact/?service=${encodeURIComponent(service.enquiryValue)}`}
                    className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#082568] transition-colors hover:text-[#ed171f]"
                  >
                    <span>Enquire about this option</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ProcessTimeline />

      {/* Explore Other Solutions */}
      <section className="border-t border-[#e2e8f0] bg-white py-20 lg:py-24">
        <div className="container-arch">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-heading text-[12px] font-semibold tracking-[0.2em] text-[#0755c9] uppercase">
                Explore More
              </span>
              <h2 className="mt-2 font-heading text-[28px] font-bold text-[#082568]">
                Other Solutions We Offer
              </h2>
            </div>
            <Link
              href="/services/"
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#082568] hover:text-[#0755c9]"
            >
              <span>View all services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {otherServices.map((other) => (
              <Link
                key={other.id}
                href={other.href}
                className="group grid grid-cols-1 overflow-hidden border border-[#e2e8f0] bg-[#f4f7fb] sm:grid-cols-5"
              >
                <div className="relative aspect-[4/3] sm:col-span-2 sm:aspect-auto">
                  <Image
                    src={other.image}
                    alt={other.imageAlt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col justify-center p-6 sm:col-span-3">
                  <span className="text-[11px] font-semibold tracking-[0.16em] text-[#0755c9] uppercase">
                    {other.eyebrow}
                  </span>
                  <h3 className="mt-1.5 font-heading text-[20px] font-bold text-[#082568] group-hover:text-[#0755c9]">
                    {other.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#4b5563]">
                    {other.summary}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
