import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check, Phone } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/data/site-config";
import { BENEFITS, WHY_CHOOSE_US } from "@/data/services";
import { PageHeader } from "@/components/PageHeader";
import { ImageReveal, Reveal } from "@/components/MotionPrimitives";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { CtaBand } from "@/components/CtaBand";

export const metadata = buildPageMetadata({
  title: "About Us",
  description:
    "Learn about Dasu Invisible Grill in Vijayawada — offering invisible grills, pigeon control, and mosquito protection solutions focused on natural ventilation, visibility, and modern aesthetics.",
  path: "/about/",
  ogImage: "/images/about-installation.webp",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Dasu Invisible Grill"
        title="Creating Safer, More Comfortable Living Spaces"
        description="Based in Vijayawada, we offer invisible grill, pigeon control, and mosquito protection solutions designed for modern residential and commercial spaces."
        image="/images/about-installation.webp"
        imageAlt="Modern balcony edge with slim dark tracks and vertical invisible grill cables"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      <section className="bg-white py-20 lg:py-28">
        <div className="container-arch grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <ImageReveal className="relative aspect-[4/3] w-full bg-[#f4f7fb]">
              <Image
                src="/images/about-installation.webp"
                alt="Architectural balcony detail featuring sleek vertical invisible grill cables"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </ImageReveal>
          </div>
          <div className="lg:col-span-6">
            <Reveal>
              <div className="mb-3 flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[#ed171f]" aria-hidden="true" />
                <span className="font-heading text-[12px] font-semibold tracking-[0.2em] text-[#0755c9] uppercase">
                  Who We Are
                </span>
              </div>
              <h2 className="font-heading text-[30px] font-bold leading-[1.2] text-[#082568] sm:text-[38px]">
                Thoughtful Protection Without Heavy Visual Clutter
              </h2>
              <p className="mt-5 text-[16px] leading-[1.78] text-[#374151]">
                Dasu Invisible Grill, based in Vijayawada, offers invisible
                grill, pigeon control and mosquito protection solutions designed
                to improve the comfort and appearance of residential and
                commercial spaces.
              </p>
              <p className="mt-4 text-[16px] leading-[1.78] text-[#4b5563]">
                Our approach focuses on practical protection while maintaining
                natural ventilation, visibility and modern architectural
                aesthetics. Whether you are updating an apartment balcony, an
                independent house, a villa terrace, or an office opening, we
                start by understanding your layout and preferences clearly.
              </p>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <Link
                  href="/contact/"
                  className="inline-flex items-center justify-center bg-[#ed171f] px-7 py-3.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#c81017]"
                >
                  Request a Quote
                </Link>
                <a
                  href={SITE_CONFIG.phoneUrl}
                  className="inline-flex items-center gap-2 border border-[#082568] px-6 py-3.5 text-[14px] font-semibold text-[#082568] transition-colors hover:bg-[#082568] hover:text-white"
                >
                  <Phone className="h-4 w-4" />
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-y border-[#e2e8f0] bg-[#f4f7fb] py-20 lg:py-24">
        <div className="container-arch">
          <Reveal className="mb-12 max-w-2xl">
            <span className="font-heading text-[12px] font-semibold tracking-[0.2em] text-[#0755c9] uppercase">
              What Guides Our Work
            </span>
            <h2 className="mt-2 font-heading text-[28px] font-bold text-[#082568] sm:text-[36px]">
              Core Benefits for Your Home or Workspace
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {BENEFITS.map((benefit, idx) => (
              <Reveal
                key={benefit.title}
                delay={idx * 0.05}
                className="border border-[#e2e8f0] bg-white p-7"
              >
                <span className="font-heading text-[12px] font-semibold tracking-[0.16em] text-[#ed171f]">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 font-heading text-[18px] font-bold text-[#082568]">
                  {benefit.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.68] text-[#4b5563]">
                  {benefit.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-24">
        <div className="container-arch grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <span className="font-heading text-[12px] font-semibold tracking-[0.2em] text-[#0755c9] uppercase">
              Why Choose Us
            </span>
            <h2 className="mt-2 font-heading text-[28px] font-bold text-[#082568] sm:text-[36px]">
              Clean Aesthetics, Practical Planning
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.72] text-[#4b5563]">
              Located near Sri Durga Temple in Vijayawada, we focus on direct
              local communication and straightforward quotations based on your
              actual site measurements.
            </p>
            <div className="mt-6">
              <Link
                href="/services/"
                className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#082568] underline underline-offset-4 hover:text-[#0755c9]"
              >
                <span>Explore our solutions</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {WHY_CHOOSE_US.map((item) => (
                <div
                  key={item.title}
                  className="border border-[#e2e8f0] bg-[#f4f7fb] p-6"
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center bg-[#082568] text-white">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <div>
                      <h3 className="font-heading text-[16px] font-bold text-[#082568]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-[14px] leading-relaxed text-[#4b5563]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ProcessTimeline />
      <CtaBand />
    </>
  );
}
