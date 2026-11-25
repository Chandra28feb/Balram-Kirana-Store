"use client";

import React, { useEffect, useState } from "react";
import { NAV_LINKS, STORE_INFO } from "@/data/store";
import { BrandLogo, ClockIcon, LocationPinIcon } from "./StoreIcons";

export function Navbar() {
  const [activeHref, setActiveHref] = useState("#home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);

      const sectionIds = NAV_LINKS.map((l) => l.href.replace("#", ""));
      let current = "#home";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) {
            current = `#${id}`;
          }
        }
      }
      setActiveHref(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-shadow duration-300 ${
        scrolled ? "shadow-[0_8px_30px_rgba(12,42,20,0.14)]" : "shadow-sm"
      }`}
    >
      {/* Top White Info Bar */}
      <div className="bg-white/95 backdrop-blur-md border-b border-[#e8e3d6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <BrandLogo variant="dark" />
            <div className="hidden md:block h-9 w-px bg-gradient-to-b from-transparent via-[#c9b785] to-transparent" />
            <p className="hidden md:block text-[13px] leading-[1.35] font-medium text-[#2c3b2e] max-w-[155px]">
              {STORE_INFO.tagline}
            </p>
          </div>

          <div className="hidden lg:flex items-center gap-7 text-[#1c2b1e]">
            <a
              href="#contact"
              className="flex items-center gap-2.5 group rounded-lg px-2 py-1 hover:bg-[#f6f2e7] transition-colors"
            >
              <span className="w-8 h-8 rounded-full bg-[#eef4eb] text-[#144722] flex items-center justify-center group-hover:scale-105 transition-transform">
                <LocationPinIcon className="w-4 h-4" />
              </span>
              <div className="text-[13px] leading-[1.35]">
                <p className="font-semibold text-[#1c2b1e]">
                  {STORE_INFO.addressLine1}
                </p>
                <p className="text-[#4a594c]">{STORE_INFO.addressLine2}</p>
              </div>
            </a>

            <div className="flex items-center gap-2.5 px-2 py-1">
              <span className="w-8 h-8 rounded-full bg-[#eef4eb] text-[#144722] flex items-center justify-center">
                <ClockIcon className="w-4 h-4" />
              </span>
              <div className="text-[13px] leading-[1.35]">
                <p className="font-semibold text-[#1c2b1e]">
                  {STORE_INFO.hoursLabel}
                </p>
                <p className="text-[#4a594c]">{STORE_INFO.hoursTime}</p>
              </div>
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center p-2 rounded-lg text-[#144722] hover:bg-[#f2ede0] transition-colors focus:outline-none"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Luxury Forest Green Navigation Bar */}
      <nav className="bg-[#0f3f1d]/95 backdrop-blur-md text-white border-b border-[#eed58e]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="hidden md:flex items-center justify-center gap-2 lg:gap-4 py-2">
            {NAV_LINKS.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setActiveHref(link.href)}
                  className={`px-4 py-1.5 rounded-full text-[13.5px] tracking-wide transition-all duration-300 ${
                    isActive
                      ? "bg-gradient-to-r from-[#f1dc9b] to-[#e4c46d] text-[#10381b] font-semibold shadow-sm"
                      : "text-white/90 hover:text-[#eed58e] hover:bg-white/10 font-medium"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          {/* Mobile Drawer */}
          {mobileMenuOpen && (
            <div className="md:hidden py-3 space-y-1 border-t border-white/15">
              {NAV_LINKS.map((link) => {
                const isActive = activeHref === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => {
                      setActiveHref(link.href);
                      setMobileMenuOpen(false);
                    }}
                    className={`block px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-[#eed58e] text-[#124822] font-semibold"
                        : "text-white hover:bg-white/10"
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
              <div className="pt-2.5 mt-2 border-t border-white/15 px-3.5 text-xs text-white/85 space-y-1">
                <p>{STORE_INFO.shortAddress}</p>
                <p>
                  {STORE_INFO.hoursLabel}: {STORE_INFO.hoursTime}
                </p>
              </div>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
