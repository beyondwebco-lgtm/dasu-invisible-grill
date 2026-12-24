"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Phone } from "lucide-react";
import { HERO_SLIDES } from "@/data/services";
import { SITE_CONFIG } from "@/data/site-config";

const SLIDE_INTERVAL_MS = 6500;

export function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const prefersReduced = useReducedMotion();

  const total = HERO_SLIDES.length;

  useEffect(() => {
    if (paused || prefersReduced) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [paused, prefersReduced, total]);

  const goTo = (index: number) => {
    setActiveIndex((index + total) % total);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
    setPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    const startX = touchStartX.current;
    const endX = e.changedTouches[0]?.clientX ?? null;
    touchStartX.current = null;
    setPaused(false);
    if (startX === null || endX === null) return;
    const delta = endX - startX;
    if (Math.abs(delta) > 45) {
      goTo(delta < 0 ? activeIndex + 1 : activeIndex - 1);
    }
  };

  const activeSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      aria-label="Featured home protection solutions"
      className="relative h-[78svh] max-h-[680px] min-h-[520px] w-full overflow-hidden bg-[#051845] sm:h-[640px] lg:h-[calc(100svh-84px)] lg:max-h-[820px] lg:min-h-[600px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Background slides with crossfade & subtle zoom */}
      {HERO_SLIDES.map((slide, idx) => {
        const isActive = idx === activeIndex;
        return (
          <motion.div
            key={slide.id}
            aria-hidden={!isActive}
            initial={false}
            animate={{
              opacity: isActive ? 1 : 0,
              scale: isActive && !prefersReduced ? 1.05 : 1,
            }}
            transition={{
              opacity: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
              scale: { duration: 7.5, ease: "easeOut" },
            }}
            className="absolute inset-0 transform-gpu will-change-[opacity,transform]"
            style={{ zIndex: isActive ? 1 : 0 }}
          >
            <Image
              src={slide.image}
              alt={slide.imageAlt}
              fill
              priority={idx === 0}
              loading={idx === 0 ? "eager" : "lazy"}
              sizes="100vw"
              className="object-cover object-center"
            />
          </motion.div>
        );
      })}

      {/* Architectural scrim for high contrast text legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-gradient-to-r from-[#051845]/90 via-[#082568]/60 to-[#082568]/15"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 z-10 h-32 bg-gradient-to-t from-[#051845]/75 to-transparent"
      />

      {/* Foreground Content */}
      <div className="container-arch relative z-20 flex h-full flex-col justify-center pb-20 pt-10 lg:pb-24">
        <div className="max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.id}
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mb-5 flex items-center gap-3">
                <span className="h-[2px] w-9 bg-[#ed171f]" aria-hidden="true" />
                <span className="font-heading text-[12px] font-semibold tracking-[0.22em] text-white/90 uppercase">
                  {activeSlide.eyebrow} &middot; {SITE_CONFIG.city}
                </span>
              </div>

              <h1 className="font-heading text-[30px] font-bold leading-[1.14] tracking-[-0.025em] text-white min-[400px]:text-[34px] sm:text-[46px] lg:text-[58px]">
                {activeSlide.title}
              </h1>

              <p className="mt-4 max-w-xl text-[15px] leading-[1.68] text-white/85 sm:mt-5 sm:text-[18px]">
                {activeSlide.description}
              </p>

              <div className="mt-7 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap min-[420px]:items-center sm:mt-8 sm:gap-3.5">
                <Link
                  href={`/contact/?service=${encodeURIComponent(activeSlide.enquiryService)}`}
                  className="inline-flex w-full items-center justify-center bg-[#ed171f] px-7 py-3.5 text-[14px] font-semibold tracking-[0.02em] text-white transition-colors hover:bg-[#c81017] min-[420px]:w-auto sm:text-[15px]"
                >
                  Request a Quote
                </Link>
                <a
                  href={SITE_CONFIG.phoneUrl}
                  className="inline-flex w-full items-center justify-center gap-2 border border-white/45 bg-white/10 px-7 py-3.5 text-[14px] font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#082568] min-[420px]:w-auto sm:text-[15px]"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call Now</span>
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Slider Navigation */}
      <div className="container-arch absolute inset-x-0 bottom-7 z-20 flex items-center justify-between gap-4 sm:bottom-9">
        <div className="flex items-center gap-4 sm:gap-6">
          <div className="flex items-center gap-2.5" role="tablist" aria-label="Hero slides">
            {HERO_SLIDES.map((slide, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Show slide ${idx + 1}: ${slide.eyebrow}`}
                  onClick={() => goTo(idx)}
                  className="group flex cursor-pointer items-center py-2"
                >
                  <span
                    className={`block h-[3px] transition-all duration-300 ${
                      active
                        ? "w-12 bg-[#ed171f]"
                        : "w-6 bg-white/45 group-hover:bg-white/80"
                    }`}
                  />
                </button>
              );
            })}
          </div>
          <span className="hidden font-heading text-[12px] font-medium tracking-[0.16em] text-white/80 uppercase sm:inline">
            0{activeIndex + 1} / 0{total} &mdash; {activeSlide.eyebrow}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Previous slide"
            onClick={() => goTo(activeIndex - 1)}
            className="flex h-10 w-10 cursor-pointer items-center justify-center border border-white/35 bg-[#051845]/50 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#082568]"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Next slide"
            onClick={() => goTo(activeIndex + 1)}
            className="flex h-10 w-10 cursor-pointer items-center justify-center border border-white/35 bg-[#051845]/50 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#082568]"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
