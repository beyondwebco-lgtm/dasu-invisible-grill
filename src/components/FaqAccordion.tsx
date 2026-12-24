"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus, Minus } from "lucide-react";
import { FAQ_ITEMS } from "@/data/faq";

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <div className="divide-y divide-[#e2e8f0] border-y border-[#e2e8f0] bg-white">
      {FAQ_ITEMS.map((item, idx) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <button
              type="button"
              id={`faq-trigger-${item.id}`}
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${item.id}`}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left transition-colors hover:bg-[#f4f7fb]/60 sm:px-4 sm:py-6"
            >
              <span className="flex items-start gap-4">
                <span className="mt-1 font-heading text-[12px] font-semibold tracking-[0.12em] text-[#0755c9]">
                  0{idx + 1}
                </span>
                <span className="font-heading text-[17px] font-semibold text-[#082568] sm:text-[18px]">
                  {item.question}
                </span>
              </span>
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center border transition-colors ${
                  isOpen
                    ? "border-[#082568] bg-[#082568] text-white"
                    : "border-[#e2e8f0] text-[#082568]"
                }`}
              >
                {isOpen ? (
                  <Minus className="h-4 w-4" />
                ) : (
                  <Plus className="h-4 w-4" />
                )}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`faq-panel-${item.id}`}
                  role="region"
                  aria-labelledby={`faq-trigger-${item.id}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="pb-6 pl-9 pr-4 text-[15px] leading-[1.72] text-[#4b5563] sm:pl-14 sm:pr-12">
                    {item.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
