import React from "react";
import { PROCESS_STEPS } from "@/data/services";
import { Reveal } from "@/components/MotionPrimitives";

export function ProcessTimeline() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="container-arch">
        <Reveal className="mb-14 max-w-2xl">
          <div className="mb-3 flex items-center gap-3">
            <span className="h-[2px] w-8 bg-[#ed171f]" aria-hidden="true" />
            <span className="font-heading text-[12px] font-semibold tracking-[0.2em] text-[#0755c9] uppercase">
              How It Works
            </span>
          </div>
          <h2 className="font-heading text-[30px] font-bold leading-[1.18] text-[#082568] sm:text-[38px]">
            A Clear Four-Step Enquiry Process
          </h2>
          <p className="mt-4 text-[16px] leading-[1.7] text-[#4b5563]">
            From your initial call or WhatsApp message to final installation,
            our process is straightforward and transparent.
          </p>
        </Reveal>

        {/* Horizontal Timeline on Desktop, Vertical on Mobile */}
        <div className="relative">
          {/* Connecting line (desktop) */}
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-[26px] hidden h-[1px] bg-[#cbd5e1] lg:block"
          />
          {/* Connecting line (mobile) */}
          <div
            aria-hidden="true"
            className="absolute bottom-6 left-[25px] top-6 w-[1px] bg-[#cbd5e1] lg:hidden"
          />

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-4 lg:gap-8">
            {PROCESS_STEPS.map((item, idx) => (
              <Reveal
                key={item.step}
                delay={idx * 0.08}
                className="relative flex gap-6 lg:flex-col lg:gap-0"
              >
                <div className="relative z-10 flex h-[52px] w-[52px] shrink-0 items-center justify-center border border-[#082568] bg-white font-heading text-[16px] font-bold text-[#082568]">
                  {item.step}
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#ed171f]"
                  />
                </div>
                <div className="lg:mt-6">
                  <h3 className="font-heading text-[19px] font-bold text-[#082568]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.68] text-[#4b5563]">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
