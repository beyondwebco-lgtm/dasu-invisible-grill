import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Bird,
  Check,
  Eye,
  MapPin,
  Phone,
  ShieldCheck,
  Wind,
} from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/data/site-config";
import { BENEFITS, WHY_CHOOSE_US } from "@/data/services";
import { APPLICATIONS } from "@/data/applications";
import { HeroSlider } from "@/components/HeroSlider";
import { ServiceCards } from "@/components/ServiceCards";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { GallerySection } from "@/components/GallerySection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ContactForm } from "@/components/ContactForm";
import { ServiceAreas } from "@/components/ServiceAreas";
import { LocationMap } from "@/components/LocationMap";
import { ImageReveal, ParallaxFrame, Reveal } from "@/components/MotionPrimitives";

export const metadata = buildPageMetadata({
  title: SITE_CONFIG.seo.defaultTitle,
  description: SITE_CONFIG.seo.defaultDescription,
  path: "/",
});

function BenefitIcon({ icon }: { icon: (typeof BENEFITS)[number]["icon"] }) {
  const cls = "h-6 w-6 text-[#0755c9]";
  if (icon === "shield") return <ShieldCheck className={cls} />;
  if (icon === "eye") return <Eye className={cls} />;
  if (icon === "bird") return <Bird className={cls} />;
  return <Wind className={cls} />;
}

export default function HomePage() {
  return (
    <>
      {/* 1. Full-Width Cinematic Hero Slider */}
      <HeroSlider />

      {/* 2. Benefits Section */}
      <section className="relative border-b border-[#e2e8f0] bg-[#f4f7fb] py-16 lg:py-20">
        <div className="container-arch">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {BENEFITS.map((item, idx) => (
              <Reveal
                key={item.title}
                delay={idx * 0.06}
                className="group border border-[#e2e8f0] bg-white p-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0755c9]/40 hover:shadow-[0_14px_34px_rgba(8,37,104,0.06)]"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center bg-[#f4f7fb] transition-colors group-hover:bg-[#e9f1fc]">
                  <BenefitIcon icon={item.icon} />
                </div>
                <h2 className="font-heading text-[18px] font-bold text-[#082568]">
                  {item.title}
                </h2>
                <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#4b5563]">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. About Us Section */}
      <section className="bg-white py-20 lg:py-28">
        <div className="container-arch grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <div className="relative">
              <ParallaxFrame
                offset={20}
                className="aspect-[4/3] w-full bg-[#f4f7fb]"
              >
                <Image
                  src="/images/about-installation.webp"
                  alt="Modern residential balcony edge with slim dark tracks and vertical invisible grill cables"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </ParallaxFrame>
              <div className="mt-4 flex items-center justify-between border-l-4 border-[#ed171f] bg-[#f4f7fb] px-5 py-4 sm:absolute sm:-bottom-6 sm:right-6 sm:mt-0 sm:max-w-[290px] sm:shadow-[0_16px_38px_rgba(8,37,104,0.12)]">
                <div>
                  <div className="font-heading text-[12px] font-semibold tracking-[0.16em] text-[#0755c9] uppercase">
                    Vijayawada, AP
                  </div>
                  <div className="mt-0.5 font-heading text-[15px] font-bold text-[#082568]">
                    {SITE_CONFIG.tagline}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 lg:pl-4">
            <Reveal>
              <div className="mb-3 flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[#ed171f]" aria-hidden="true" />
                <span className="font-heading text-[12px] font-semibold tracking-[0.2em] text-[#0755c9] uppercase">
                  About Us
                </span>
              </div>
              <h2 className="font-heading text-[30px] font-bold leading-[1.18] text-[#082568] sm:text-[40px]">
                Creating Safer, More Comfortable Living Spaces
              </h2>
              <p className="mt-6 text-[16px] leading-[1.78] text-[#374151]">
                Dasu Invisible Grill, based in Vijayawada, offers invisible
                grill, pigeon control and mosquito protection solutions designed
                to improve the comfort and appearance of residential and
                commercial spaces.
              </p>
              <p className="mt-4 text-[16px] leading-[1.78] text-[#4b5563]">
                Our approach focuses on practical protection while maintaining
                natural ventilation, visibility and modern architectural
                aesthetics.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact/"
                  className="inline-flex items-center justify-center bg-[#ed171f] px-7 py-3.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#c81017] sm:text-[15px]"
                >
                  Contact Our Team
                </Link>
                <Link
                  href="/about/"
                  className="inline-flex items-center gap-2 border border-[#082568] px-6 py-3.5 text-[14px] font-semibold text-[#082568] transition-colors hover:bg-[#082568] hover:text-white sm:text-[15px]"
                >
                  <span>More About Us</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. Services Section */}
      <div className="border-t border-[#e2e8f0]">
        <ServiceCards />
      </div>

      {/* 5. Why Choose Us (Two-Column Architectural Layout) */}
      <section className="relative overflow-hidden bg-[#082568] py-20 text-white lg:py-28">
        <div className="bg-cable-lines absolute inset-0" aria-hidden="true" />
        <div className="container-arch relative z-10 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          <Reveal className="lg:col-span-5">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#ed171f]" aria-hidden="true" />
              <span className="font-heading text-[12px] font-semibold tracking-[0.2em] text-white/80 uppercase">
                Why Choose Us
              </span>
            </div>
            <h2 className="font-heading text-[30px] font-bold leading-[1.18] text-white sm:text-[40px]">
              Practical Design Backed by Local Service
            </h2>
            <p className="mt-5 text-[16px] leading-[1.75] text-white/75">
              We focus on clean, uncluttered home protection tailored to the
              architecture of apartments, homes, and offices in Vijayawada —
              beginning with a clear conversation about your exact space.
            </p>
            <div className="mt-8">
              <a
                href={SITE_CONFIG.phoneUrl}
                className="inline-flex items-center gap-2 bg-[#ed171f] px-6 py-3.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#c81017]"
              >
                <Phone className="h-4 w-4" />
                <span>Call {SITE_CONFIG.phoneDisplay}</span>
              </a>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
              {WHY_CHOOSE_US.map((item, idx) => (
                <Reveal
                  key={item.title}
                  delay={idx * 0.05}
                  className="border-t border-white/20 pt-5"
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center bg-[#0755c9] text-white">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <div>
                      <h3 className="font-heading text-[17px] font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-[14.5px] leading-[1.65] text-white/72">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Applications Section */}
      <section className="bg-[#f4f7fb] py-20 lg:py-28">
        <div className="container-arch">
          <Reveal className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="mb-3 flex items-center gap-3">
                <span className="h-[2px] w-8 bg-[#ed171f]" aria-hidden="true" />
                <span className="font-heading text-[12px] font-semibold tracking-[0.2em] text-[#0755c9] uppercase">
                  Applications
                </span>
              </div>
              <h2 className="font-heading text-[30px] font-bold leading-[1.18] text-[#082568] sm:text-[40px]">
                Where Our Solutions Can Be Installed
              </h2>
            </div>
            <p className="max-w-md text-[15px] leading-relaxed text-[#4b5563]">
              Thoughtfully planned for residential and commercial openings across
              modern Indian architecture.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {APPLICATIONS.map((app, idx) => (
              <Reveal
                key={app.id}
                delay={(idx % 4) * 0.05}
                className="group overflow-hidden border border-[#e2e8f0] bg-white"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#e9f1fc]">
                  <ImageReveal className="h-full w-full">
                    <Image
                      src={app.image}
                      alt={app.imageAlt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </ImageReveal>
                </div>
                <div className="p-5">
                  <h3 className="font-heading text-[17px] font-bold text-[#082568]">
                    {app.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#4b5563]">
                    {app.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. How It Works Timeline */}
      <ProcessTimeline />

      {/* 8. Masonry Reference Gallery */}
      <section className="border-t border-[#e2e8f0] bg-[#f4f7fb] py-20 lg:py-28">
        <div className="container-arch">
          <GallerySection limit={11} />
          <div className="mt-10 text-center">
            <Link
              href="/gallery/"
              className="inline-flex items-center gap-2 border border-[#082568] bg-white px-7 py-3.5 text-[14px] font-semibold text-[#082568] transition-colors hover:bg-[#082568] hover:text-white"
            >
              <span>View Full Gallery</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. FAQ Accordion */}
      <section className="bg-white py-20 lg:py-28">
        <div className="container-arch grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#ed171f]" aria-hidden="true" />
              <span className="font-heading text-[12px] font-semibold tracking-[0.2em] text-[#0755c9] uppercase">
                FAQ
              </span>
            </div>
            <h2 className="font-heading text-[30px] font-bold leading-[1.18] text-[#082568] sm:text-[36px]">
              Frequently Asked Questions
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.7] text-[#4b5563]">
              Helpful answers about invisible grills, pigeon protection,
              mosquito mesh options, and how to arrange a quotation in
              Vijayawada.
            </p>
            <div className="mt-7">
              <Link
                href="/contact/"
                className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#0755c9] underline underline-offset-4 hover:text-[#082568]"
              >
                <span>Have another question? Contact us</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="lg:col-span-8">
            <FaqAccordion />
          </div>
        </div>
      </section>

      {/* 10. Contact & WhatsApp Enquiry Section */}
      <section className="bg-arch-grid border-t border-[#e2e8f0] bg-[#f4f7fb] py-20 lg:py-28">
        <div className="container-arch grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          <Reveal className="lg:col-span-5">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#ed171f]" aria-hidden="true" />
              <span className="font-heading text-[12px] font-semibold tracking-[0.2em] text-[#0755c9] uppercase">
                Get In Touch
              </span>
            </div>
            <h2 className="font-heading text-[30px] font-bold leading-[1.18] text-[#082568] sm:text-[40px]">
              Request a Quotation in Vijayawada
            </h2>
            <p className="mt-4 text-[16px] leading-[1.72] text-[#4b5563]">
              Tell us about your balcony, window, staircase, or utility area.
              Our team will connect with you to discuss suitable options and
              schedule a measurement.
            </p>

            <div className="mt-9 space-y-5 border-t border-[#cbd5e1] pt-7">
              <a
                href={SITE_CONFIG.phoneUrl}
                className="flex items-start gap-4 transition-colors hover:text-[#0755c9]"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#082568] text-white">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-[12px] font-semibold tracking-[0.14em] text-[#4b5563] uppercase">
                    Phone / Enquiry
                  </div>
                  <div className="mt-0.5 font-heading text-[19px] font-bold text-[#082568]">
                    {SITE_CONFIG.phoneDisplay}
                  </div>
                </div>
              </a>

              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#082568] text-white">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-[12px] font-semibold tracking-[0.14em] text-[#4b5563] uppercase">
                    Address
                  </div>
                  <address className="mt-0.5 text-[15px] not-italic leading-relaxed text-[#111827]">
                    {SITE_CONFIG.address.line1}
                    <br />
                    {SITE_CONFIG.address.line2}
                  </address>
                  <a
                    href={SITE_CONFIG.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-[13.5px] font-semibold text-[#0755c9] underline underline-offset-4 hover:text-[#082568]"
                  >
                    <span>Open in Google Maps</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* 11. Service Coverage Areas */}
      <ServiceAreas />

      {/* 12. Interactive Google Map */}
      <LocationMap compact />
    </>
  );
}
