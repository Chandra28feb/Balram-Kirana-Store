"use client";

import React, { useEffect, useState } from "react";
import { NAV_LINKS, STORE_INFO } from "@/data/store";
import { BrandLogo, ClockIcon } from "./StoreIcons";

interface StoreLiveStatus {
  isOpen: boolean;
  currentTime: string;
  countdownText: string;
}

const OPEN_SECONDS = 7 * 3600; // 7:00 AM IST
const CLOSE_SECONDS = 20 * 3600; // 8:00 PM IST

function formatDuration(totalSec: number): string {
  const hrs = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  if (hrs > 0) {
    return `${hrs}h ${mins}m ${secs}s`;
  }
  return `${mins}m ${secs}s`;
}

function getStoreLiveStatus(): StoreLiveStatus {
  const now = new Date();
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).formatToParts(now);

  const getPart = (type: string) =>
    Number(parts.find((p) => p.type === type)?.value ?? 0);

  const hour = getPart("hour") % 24;
  const minute = getPart("minute");
  const second = getPart("second");
  const totalSeconds = hour * 3600 + minute * 60 + second;

  const currentTime = now
    .toLocaleTimeString("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "numeric",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    })
    .toUpperCase();

  const isOpen = totalSeconds >= OPEN_SECONDS && totalSeconds < CLOSE_SECONDS;
  const remaining = isOpen
    ? CLOSE_SECONDS - totalSeconds
    : totalSeconds < OPEN_SECONDS
      ? OPEN_SECONDS - totalSeconds
      : 24 * 3600 - totalSeconds + OPEN_SECONDS;

  return {
    isOpen,
    currentTime,
    countdownText: isOpen
      ? `Closes in ${formatDuration(remaining)}`
      : `Opens in ${formatDuration(remaining)}`,
  };
}

export function Navbar() {
  const [activeHref, setActiveHref] = useState("#home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [liveStatus, setLiveStatus] = useState<StoreLiveStatus | null>(null);

  useEffect(() => {
    const updateStatus = () => setLiveStatus(getStoreLiveStatus());
    updateStatus();
    const timer = window.setInterval(updateStatus, 1000);
    return () => window.clearInterval(timer);
  }, []);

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
      <div className="bg-white/95 backdrop-blur-md border-b border-[#e5dfd0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <BrandLogo variant="dark" />
            <div className="hidden md:block h-9 w-px bg-gradient-to-b from-transparent via-[#c59b3b]/60 to-transparent" />
            <p className="hidden md:block text-[13px] leading-[1.35] font-medium text-[#3d4d42] max-w-[155px]">
              {STORE_INFO.tagline}
            </p>
          </div>

          <div className="hidden lg:flex items-center gap-5 text-[#132018]">
            {/* 1. Open Daily Store Hours */}
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-full bg-[#edf3ef] text-[#0a3622] flex items-center justify-center shrink-0">
                <ClockIcon className="w-4 h-4" />
              </span>
              <div className="leading-tight">
                <p className="text-[12px] font-semibold text-[#132018]">
                  {STORE_INFO.hoursLabel}
                </p>
                <p className="text-[12.5px] font-medium text-[#536358]">
                  {STORE_INFO.hoursTime}
                </p>
              </div>
            </div>

            <span className="h-7 w-px bg-[#e5dfd0]" aria-hidden="true" />

            {/* 2. Open / Closed Status */}
            <div
              className={`inline-flex items-center gap-2 text-[13px] font-semibold ${
                liveStatus && !liveStatus.isOpen
                  ? "text-[#9f1239]"
                  : "text-[#0a3622]"
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full shrink-0 ${
                  liveStatus && !liveStatus.isOpen
                    ? "bg-[#dc2626]"
                    : "bg-[#16a34a] animate-pulse"
                }`}
              />
              <span>
                {liveStatus
                  ? liveStatus.isOpen
                    ? "Open Now"
                    : "Closed"
                  : STORE_INFO.hoursLabel}
              </span>
            </div>

            <span className="h-7 w-px bg-[#e5dfd0]" aria-hidden="true" />

            {/* 3. Separate Closes In / Opens In Countdown */}
            <div className="tabular-nums leading-tight">
              <p className="text-[10.5px] font-semibold uppercase tracking-wider text-[#9e7a28]">
                {liveStatus && !liveStatus.isOpen ? "Opens In" : "Closes In"}
              </p>
              <p className="text-[13.5px] font-bold text-[#132018] tracking-tight">
                {liveStatus
                  ? liveStatus.countdownText.replace(
                      /^(Closes in|Opens in)\s+/,
                      ""
                    )
                  : "7 AM – 8 PM"}
              </p>
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-xl text-[#0a3622] bg-[#f8f6f1] border border-[#e5dfd0] hover:bg-[#efeae0] transition-colors focus:outline-none focus:ring-2 focus:ring-[#0a3622]"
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

      {/* Deep Emerald Luxury Navigation Bar */}
      <nav className="bg-[#0a3622]/95 backdrop-blur-md text-white border-b border-[#e5ca7b]/25">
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
                      ? "bg-gradient-to-r from-[#e5ca7b] to-[#c59b3b] text-[#082b1b] font-semibold shadow-sm"
                      : "text-white/90 hover:text-[#e5ca7b] hover:bg-white/10 font-medium"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          {/* Mobile Drawer */}
          {mobileMenuOpen && (
            <div className="md:hidden py-3 space-y-1.5 border-t border-white/15">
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
                    className={`flex items-center min-h-[44px] px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-gradient-to-r from-[#e5ca7b] to-[#c59b3b] text-[#082b1b] font-semibold"
                        : "text-white/95 hover:bg-white/10"
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
              <div className="pt-3 mt-2 border-t border-white/15 px-4 text-xs text-white/85 space-y-1 tabular-nums">
                <p>{STORE_INFO.shortAddress}</p>
                <p className="text-[#e5ca7b] font-medium flex items-center gap-1.5">
                  <span
                    className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                      liveStatus && !liveStatus.isOpen
                        ? "bg-[#f87171]"
                        : "bg-[#84cc16]"
                    }`}
                  />
                  {liveStatus
                    ? `${liveStatus.isOpen ? "Open Now" : "Closed"} • ${liveStatus.countdownText}`
                    : `${STORE_INFO.hoursLabel}: ${STORE_INFO.hoursTime}`}
                </p>
              </div>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
