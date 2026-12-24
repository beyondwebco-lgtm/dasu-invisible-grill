import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import { Reveal } from "@/components/MotionPrimitives";

interface ServiceCardsProps {
  compactHeading?: boolean;
}

export function ServiceCards({ compactHeading = false }: ServiceCardsProps) {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="container-arch">
        {!compactHeading && (
          <Reveal className="mb-14 max-w-2xl">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#ed171f]" aria-hidden="true" />
              <span className="font-heading text-[12px] font-semibold tracking-[0.2em] text-[#0755c9] uppercase">
                Our Solutions
              </span>
            </div>
            <h2 className="font-heading text-[30px] font-bold leading-[1.18] text-[#082568] sm:text-[40px]">
              Architectural Protection for Modern Spaces
            </h2>
            <p className="mt-4 text-[16px] leading-[1.7] text-[#4b5563]">
              Explore our core service categories designed for apartments,
              independent houses, balconies, windows, and commercial properties
              in Vijayawada. Individual service options are finalized during your
              requirement discussion.
            </p>
          </Reveal>
        )}

        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {SERVICES.map((service, idx) => (
            <Reveal
              key={service.id}
              delay={idx * 0.08}
              className="group flex h-full flex-col border border-[#e2e8f0] bg-white transition-shadow duration-300 hover:shadow-[0_20px_50px_rgba(8,37,104,0.08)]"
            >
              <Link
                href={service.href}
                className="relative block aspect-[4/3] w-full overflow-hidden bg-[#f4f7fb]"
              >
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#051845]/35 via-transparent to-transparent" />
                <span className="absolute left-5 top-5 bg-[#082568]/90 px-3 py-1 font-heading text-[11px] font-semibold tracking-[0.16em] text-white uppercase backdrop-blur-sm">
                  {service.eyebrow}
                </span>
              </Link>

              <div className="flex flex-1 flex-col p-7">
                <h3 className="font-heading text-[22px] font-bold text-[#082568]">
                  <Link
                    href={service.href}
                    className="transition-colors hover:text-[#0755c9]"
                  >
                    {service.title}
                  </Link>
                </h3>
                <p className="mt-3 text-[15px] leading-[1.68] text-[#4b5563]">
                  {service.summary}
                </p>

                <ul className="mt-5 space-y-2 border-t border-[#e2e8f0] pt-5 text-[13.5px] text-[#374151]">
                  {service.proposedSubServices.slice(0, 4).map((sub) => (
                    <li key={sub.title} className="flex items-center gap-2.5">
                      <span
                        className="h-1.5 w-1.5 shrink-0 bg-[#0755c9]"
                        aria-hidden="true"
                      />
                      <span>{sub.title}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto grid grid-cols-1 gap-3 pt-7 min-[380px]:grid-cols-2">
                  <Link
                    href={service.href}
                    className="inline-flex items-center justify-center gap-1.5 border border-[#082568] px-4 py-2.5 text-[13.5px] font-semibold text-[#082568] transition-colors hover:bg-[#082568] hover:text-white"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href={`/contact/?service=${encodeURIComponent(service.enquiryValue)}`}
                    className="inline-flex items-center justify-center bg-[#ed171f] px-4 py-2.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#c81017]"
                  >
                    Request Quote
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
