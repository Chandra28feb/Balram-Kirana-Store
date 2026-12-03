"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { HERO_SLIDES } from "@/data/store";

export function HeroSlider({ children }: { children: React.ReactNode }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const total = HERO_SLIDES.length;

  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);
  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);

  useEffect(() => {
    if (isPaused) return;
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 4500);

    return () => window.clearInterval(timer);
  }, [isPaused, total]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = touchStartX.current - endX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
  };

  return (
    <div
      className="relative w-full overflow-hidden bg-[#082b1b] min-h-[480px] sm:min-h-[540px] lg:min-h-[590px] flex items-center group"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      role="region"
      aria-roledescription="carousel"
      aria-label="Balram Kirana Store highlights"
    >
      {/* Full-Width Sliding Background Images */}
      <div className="absolute inset-0 overflow-hidden">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-all duration-700 ease-out ${
                isActive
                  ? "opacity-100 scale-100 z-0"
                  : "opacity-0 scale-[1.03] pointer-events-none"
              }`}
            >
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                priority={idx === 0}
                sizes="100vw"
                className="object-cover object-center"
              />
            </div>
          );
        })}

        {/* Soft gradient scrim so full-width image stays bright while text stays crisp */}
        <div className="absolute inset-0 hidden md:block bg-gradient-to-r from-[#082b1b]/75 via-[#082b1b]/30 to-transparent" />
        <div className="absolute inset-0 md:hidden bg-gradient-to-t from-[#082b1b]/80 via-[#082b1b]/45 to-[#082b1b]/20" />
      </div>

      {/* Hero Foreground Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-10 pb-20 sm:py-16 lg:py-20">
        {children}
      </div>

      {/* Prev / Next Controls */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Previous slide"
        className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#082b1b]/65 hover:bg-[#082b1b]/90 text-white border border-[#e5ca7b]/40 backdrop-blur-sm flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-200 focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-[#e5ca7b]"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          className="w-4 h-4 sm:w-5 sm:h-5"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 19l-7-7 7-7"
          />
        </svg>
      </button>

      <button
        type="button"
        onClick={goNext}
        aria-label="Next slide"
        className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#082b1b]/65 hover:bg-[#082b1b]/90 text-white border border-[#e5ca7b]/40 backdrop-blur-sm flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-200 focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-[#e5ca7b]"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          className="w-4 h-4 sm:w-5 sm:h-5"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 5l7 7-7 7"
          />
        </svg>
      </button>

      {/* Bottom-Right Caption & Dot Indicators (positioned cleanly above floating card) */}
      <div className="absolute bottom-14 sm:bottom-16 right-4 sm:right-8 z-20 flex items-center gap-3">
        <span className="hidden sm:inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#082b1b]/75 backdrop-blur-md border border-[#e5ca7b]/35 text-[#e5ca7b] text-xs font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-[#84cc16]" />
          {HERO_SLIDES[activeIndex].caption}
        </span>

        <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[#082b1b]/65 backdrop-blur-md border border-white/15">
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Go to slide ${idx + 1}: ${slide.caption}`}
                aria-current={isActive ? "true" : undefined}
                className={`h-2 rounded-full transition-all duration-300 ${
                  isActive
                    ? "w-6 bg-[#e5ca7b]"
                    : "w-2 bg-white/60 hover:bg-white"
                }`}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
