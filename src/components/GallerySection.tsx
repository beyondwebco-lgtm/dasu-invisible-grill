"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  Film,
  MessageCircle,
  X,
} from "lucide-react";
import {
  GALLERY_FILTERS,
  GALLERY_ITEMS,
  GALLERY_VIDEOS,
  type GalleryCategory,
} from "@/data/gallery";
import { SITE_CONFIG, buildWhatsAppEnquiryUrl } from "@/data/site-config";

interface GallerySectionProps {
  limit?: number;
  showHeading?: boolean;
  showVideos?: boolean;
}

export function GallerySection({
  limit,
  showHeading = true,
  showVideos = true,
}: GallerySectionProps) {
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const lightboxTouchX = useRef<number | null>(null);

  const filteredItems = GALLERY_ITEMS.filter((item) =>
    activeFilter === "All" ? true : item.category === activeFilter
  );
  const visibleItems = limit ? filteredItems.slice(0, limit) : filteredItems;

  useEffect(() => {
    setLightboxIndex(null);
  }, [activeFilter]);

  useEffect(() => {
    if (lightboxIndex === null || visibleItems.length === 0) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightboxIndex(null);
      if (event.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      }
      if (event.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, visibleItems.length]);

  const currentItem =
    lightboxIndex !== null ? visibleItems[lightboxIndex] ?? null : null;

  return (
    <div>
      {showHeading && (
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#ed171f]" aria-hidden="true" />
              <span className="font-heading text-[12px] font-semibold tracking-[0.2em] text-[#0755c9] uppercase">
                Project Gallery
              </span>
            </div>
            <h2 className="font-heading text-[30px] font-bold leading-[1.18] text-[#082568] sm:text-[38px]">
              Recent Installations &amp; Site Photos
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#4b5563]">
              Explore real balcony, window, staircase, pigeon net, and ceiling
              hanger installations — plus site walkthrough videos. Click any
              photo for full view.
            </p>
          </div>
        </div>
      )}

      {/* Filter Bar */}
      <div
        className="mb-8 flex flex-wrap gap-2 border-b border-[#e2e8f0] pb-4"
        role="tablist"
        aria-label="Filter gallery by category"
      >
        {GALLERY_FILTERS.map((filter) => {
          const isActive = activeFilter === filter;
          const count =
            filter === "All"
              ? GALLERY_ITEMS.length
              : GALLERY_ITEMS.filter((i) => i.category === filter).length;
          return (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveFilter(filter)}
              className={`cursor-pointer px-3.5 py-2 text-[13px] font-medium transition-colors sm:px-4 sm:text-[14px] ${
                isActive
                  ? "bg-[#082568] text-white"
                  : "bg-[#f4f7fb] text-[#111827] hover:bg-[#e9f1fc] hover:text-[#082568]"
              }`}
            >
              {filter}
              {count > 0 && (
                <span
                  className={`ml-2 text-[12px] ${
                    isActive ? "text-white/75" : "text-[#64748b]"
                  }`}
                >
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Responsive Masonry Columns or Empty State */}
      {visibleItems.length > 0 ? (
        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
          {visibleItems.map((item, idx) => {
            const aspectClass =
              item.aspect === "portrait"
                ? "aspect-[3/4]"
                : item.aspect === "wide"
                  ? "aspect-[16/9]"
                  : item.aspect === "square"
                    ? "aspect-square"
                    : "aspect-[4/3]";

            return (
              <motion.button
                key={item.id}
                type="button"
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => setLightboxIndex(idx)}
                className="group relative mb-5 block w-full break-inside-avoid cursor-pointer overflow-hidden bg-[#f4f7fb] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0755c9]"
              >
                <div className={`relative w-full overflow-hidden ${aspectClass}`}>
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#051845]/80 via-[#051845]/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center bg-white/95 text-[#082568] opacity-0 transition-all duration-300 group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white opacity-0 transition-all duration-300 group-hover:opacity-100">
                    <div className="text-[11px] font-semibold tracking-[0.16em] text-white/80 uppercase">
                      {item.category}
                    </div>
                    <div className="mt-1 font-heading text-[16px] font-semibold">
                      {item.title}
                    </div>
                  </div>
                </div>
                <div className="border border-t-0 border-[#e2e8f0] bg-white px-4 py-3.5">
                  <div className="text-[11px] font-semibold tracking-[0.14em] text-[#0755c9] uppercase">
                    {item.category}
                  </div>
                  <div className="mt-0.5 font-heading text-[15px] font-semibold text-[#082568]">
                    {item.title}
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      ) : (
        <div className="border border-[#e2e8f0] bg-[#f4f7fb] px-6 py-14 text-center">
          <p className="font-heading text-[18px] font-bold text-[#082568]">
            {activeFilter} photos coming soon
          </p>
          <p className="mx-auto mt-2 max-w-md text-[14.5px] leading-relaxed text-[#4b5563]">
            We haven&apos;t uploaded completed site photos for {activeFilter}{" "}
            yet. Message us on WhatsApp to enquire about options in Vijayawada.
          </p>
          <a
            href={buildWhatsAppEnquiryUrl(
              `Hello ${SITE_CONFIG.companyName}, please share details about ${activeFilter} in ${SITE_CONFIG.city}.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 bg-[#ed171f] px-6 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#c81017]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Enquire on WhatsApp</span>
          </a>
        </div>
      )}

      {/* Installation Videos */}
      {showVideos && GALLERY_VIDEOS.length > 0 && (
        <div className="mt-16 border-t border-[#e2e8f0] pt-14">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="mb-2.5 flex items-center gap-2.5">
                <Film className="h-4 w-4 text-[#ed171f]" />
                <span className="font-heading text-[12px] font-semibold tracking-[0.2em] text-[#0755c9] uppercase">
                  Site Walkthroughs
                </span>
              </div>
              <h3 className="font-heading text-[24px] font-bold text-[#082568] sm:text-[30px]">
                Installation Videos
              </h3>
            </div>
            <p className="max-w-md text-[14px] leading-relaxed text-[#4b5563]">
              Short real-site video clips showing completed installations and
              finishes.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {GALLERY_VIDEOS.map((video) => (
              <div
                key={video.id}
                className="overflow-hidden border border-[#e2e8f0] bg-white"
              >
                <div className="bg-[#051845]">
                  <video
                    controls
                    playsInline
                    preload="metadata"
                    className="aspect-[9/16] max-h-[420px] w-full object-contain"
                    aria-label={video.title}
                  >
                    <source src={video.src} type="video/mp4" />
                    Your browser does not support video playback.
                  </video>
                </div>
                <div className="px-4 py-3.5">
                  <div className="font-heading text-[15px] font-semibold text-[#082568]">
                    {video.title}
                  </div>
                  <p className="mt-0.5 text-[12.5px] leading-relaxed text-[#4b5563]">
                    {video.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Lightbox Modal */}
      <AnimatePresence>
        {currentItem && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={currentItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#051845]/92 p-4 backdrop-blur-sm sm:p-8"
            onClick={() => setLightboxIndex(null)}
          >
            <button
              type="button"
              aria-label="Close image viewer"
              onClick={() => setLightboxIndex(null)}
              className="absolute right-4 top-4 z-10 flex h-11 w-11 cursor-pointer items-center justify-center border border-white/25 bg-[#082568]/80 text-white transition-colors hover:bg-white hover:text-[#082568] sm:right-6 sm:top-6"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              aria-label="Previous image"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex(
                  (lightboxIndex - 1 + visibleItems.length) % visibleItems.length
                );
              }}
              className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center border border-white/25 bg-[#082568]/80 text-white transition-colors hover:bg-white hover:text-[#082568] sm:left-6"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              aria-label="Next image"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((lightboxIndex + 1) % visibleItems.length);
              }}
              className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center border border-white/25 bg-[#082568]/80 text-white transition-colors hover:bg-white hover:text-[#082568] sm:right-6"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <motion.div
              key={currentItem.id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-4xl bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
              onTouchStart={(e) => {
                lightboxTouchX.current = e.touches[0]?.clientX ?? null;
              }}
              onTouchEnd={(e) => {
                const startX = lightboxTouchX.current;
                const endX = e.changedTouches[0]?.clientX ?? null;
                lightboxTouchX.current = null;
                if (startX === null || endX === null) return;
                const delta = endX - startX;
                if (Math.abs(delta) > 45) {
                  setLightboxIndex((prev) =>
                    prev === null
                      ? null
                      : delta < 0
                        ? (prev + 1) % visibleItems.length
                        : (prev - 1 + visibleItems.length) % visibleItems.length
                  );
                }
              }}
            >
              <div className="relative h-[54svh] max-h-[620px] min-h-[260px] w-full bg-[#051845] sm:h-[62svh]">
                <Image
                  src={currentItem.image}
                  alt={currentItem.imageAlt}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col justify-between gap-2 px-6 py-4 sm:flex-row sm:items-center">
                <div>
                  <span className="text-[11px] font-semibold tracking-[0.16em] text-[#0755c9] uppercase">
                    {currentItem.category}
                  </span>
                  <h3 className="font-heading text-[18px] font-bold text-[#082568]">
                    {currentItem.title}
                  </h3>
                  <p className="mt-0.5 text-[13px] text-[#4b5563]">
                    {currentItem.caption}
                  </p>
                </div>
                <span className="shrink-0 font-heading text-[13px] font-semibold text-[#4b5563]">
                  {lightboxIndex + 1} / {visibleItems.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
