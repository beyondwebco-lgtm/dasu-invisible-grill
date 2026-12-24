"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Menu, Phone, X, ArrowUpRight } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { SITE_CONFIG } from "@/data/site-config";

function isActivePath(currentPath: string, targetHref: string): boolean {
  const normalize = (p: string) => (p === "/" ? "/" : p.replace(/\/+$/, ""));
  const cur = normalize(currentPath || "/");
  const tgt = normalize(targetHref);
  if (tgt === "/") return cur === "/";
  return cur === tgt || cur.startsWith(`${tgt}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const serviceActive = [
    "/services",
    "/invisible-grills",
    "/pigeon-control",
    "/mosquito-protection",
  ].some((p) => isActivePath(pathname, p));

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-[#dbe4f2] bg-white/98 shadow-[0_6px_24px_rgba(8,37,104,0.07)] backdrop-blur-md"
          : "border-b border-[#e8eef7] bg-white"
      }`}
    >
      <div className="container-arch flex h-[78px] items-center justify-between gap-4 sm:h-[84px]">
        <Link
          href="/"
          aria-label={`${SITE_CONFIG.companyName} — Home`}
          className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0755c9]"
        >
          <BrandLogo variant="dark" />
        </Link>

        {/* Single-line Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex lg:flex-nowrap"
        >
          {SITE_CONFIG.navigation.map((item) => {
            if ("children" in item && item.children) {
              return (
                <div
                  key={item.label}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <button
                    type="button"
                    aria-expanded={servicesOpen}
                    aria-haspopup="menu"
                    onClick={() => setServicesOpen((prev) => !prev)}
                    className={`inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap px-3.5 py-2 text-[14px] font-medium transition-colors ${
                      serviceActive
                        ? "text-[#0755c9]"
                        : "text-[#111827] hover:text-[#082568]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        servicesOpen ? "rotate-180 text-[#0755c9]" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {servicesOpen && (
                      <motion.div
                        role="menu"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute left-0 top-full w-[320px] pt-2"
                      >
                        <div className="border border-[#e2e8f0] bg-white p-2 shadow-[0_18px_40px_rgba(8,37,104,0.12)]">
                          {item.children.map((sub) => {
                            const active = isActivePath(pathname, sub.href);
                            return (
                              <Link
                                key={sub.href}
                                href={sub.href}
                                role="menuitem"
                                className={`group flex items-start justify-between gap-3 px-3.5 py-3 transition-colors ${
                                  active
                                    ? "bg-[#f4f7fb] text-[#082568]"
                                    : "hover:bg-[#f4f7fb]"
                                }`}
                              >
                                <div>
                                  <div className="text-[14px] font-semibold text-[#082568] group-hover:text-[#0755c9]">
                                    {sub.label}
                                  </div>
                                  <div className="mt-0.5 text-[12px] leading-relaxed text-[#4b5563]">
                                    {sub.description}
                                  </div>
                                </div>
                                <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[#0755c9] opacity-0 transition-opacity group-hover:opacity-100" />
                              </Link>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            const active = isActivePath(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative whitespace-nowrap px-3.5 py-2 text-[14px] font-medium transition-colors ${
                  active
                    ? "text-[#0755c9]"
                    : "text-[#111827] hover:text-[#082568]"
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute bottom-0 left-3.5 right-3.5 h-[2px] bg-[#0755c9]" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <a
            href={SITE_CONFIG.phoneUrl}
            className="hidden items-center gap-2 whitespace-nowrap bg-[#ed171f] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#c81017] lg:inline-flex"
          >
            <Phone className="h-4 w-4" />
            <span>Call Now</span>
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#e2e8f0] text-[#082568] transition-colors hover:bg-[#f4f7fb] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#e2e8f0] bg-white lg:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="container-arch flex max-h-[calc(100svh-78px)] flex-col gap-1 overflow-y-auto overscroll-contain py-5 pb-10"
            >
              {SITE_CONFIG.navigation.map((item) => {
                if ("children" in item && item.children) {
                  return (
                    <div
                      key={item.label}
                      className="border-b border-[#e2e8f0]/70 py-1"
                    >
                      <button
                        type="button"
                        onClick={() => setMobileServicesOpen((prev) => !prev)}
                        className="flex w-full items-center justify-between py-3 text-left text-[16px] font-semibold text-[#082568]"
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`h-5 w-5 transition-transform duration-200 ${
                            mobileServicesOpen ? "rotate-180 text-[#0755c9]" : ""
                          }`}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {mobileServicesOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.22 }}
                            className="overflow-hidden pl-4"
                          >
                            <div className="flex flex-col gap-1 pb-3">
                              {item.children.map((sub) => (
                                <Link
                                  key={sub.href}
                                  href={sub.href}
                                  className="py-2 text-[15px] font-medium text-[#4b5563] hover:text-[#0755c9]"
                                >
                                  {sub.label}
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`border-b border-[#e2e8f0]/70 py-3.5 text-[16px] font-semibold ${
                      isActivePath(pathname, item.href)
                        ? "text-[#0755c9]"
                        : "text-[#082568]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={SITE_CONFIG.phoneUrl}
                  className="inline-flex items-center justify-center gap-2 bg-[#ed171f] px-5 py-3 text-[15px] font-semibold text-white"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call {SITE_CONFIG.phoneDisplay}</span>
                </a>
                <Link
                  href="/contact/"
                  className="inline-flex items-center justify-center border border-[#082568] px-5 py-3 text-[15px] font-semibold text-[#082568]"
                >
                  Request a Quote
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
