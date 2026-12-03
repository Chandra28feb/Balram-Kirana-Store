import React from "react";

export function BrandLogo({ variant = "dark" }: { variant?: "dark" | "light" }) {
  const isLight = variant === "light";
  return (
    <a href="#home" className="inline-flex items-center gap-2.5 group">
      <div className="relative flex items-center justify-center w-11 h-11 shrink-0">
        <svg
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-11 h-11"
          aria-hidden="true"
        >
          {/* Fresh green leaf above cart */}
          <path
            d="M22 14C22 8.5 27.5 4.5 34 5C33.5 11.5 29 15.5 22 14Z"
            fill={isLight ? "#84cc16" : "#4d9b36"}
          />
          <path
            d="M15 15C15 10.5 19.2 7.5 24 8C23.5 12.5 20 15.5 15 15Z"
            fill={isLight ? "#a3e635" : "#74b73e"}
          />
          {/* Shopping cart */}
          <path
            d="M7 14H12L16.2 31.2C16.5 32.5 17.7 33.4 19 33.4H35.5C36.8 33.4 37.9 32.5 38.3 31.3L41.5 19.5H14"
            stroke={isLight ? "#e5ca7b" : "#0a3622"}
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M18 24H39.5M23 19.5V33.4M30 19.5V33.4"
            stroke={isLight ? "#e5ca7b" : "#0a3622"}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle
            cx="19.5"
            cy="39"
            r="2.6"
            fill={isLight ? "#e5ca7b" : "#0a3622"}
          />
          <circle
            cx="34.5"
            cy="39"
            r="2.6"
            fill={isLight ? "#e5ca7b" : "#0a3622"}
          />
        </svg>
      </div>
      <div className="leading-none">
        <span
          className={`block font-serif font-bold tracking-tight text-[26px] leading-[1.02] ${
            isLight ? "text-white" : "text-[#0a3622]"
          }`}
        >
          Balram
        </span>
        <span
          className={`block font-serif font-bold tracking-tight text-[17px] leading-[1.1] ${
            isLight ? "text-[#e5ca7b]" : "text-[#0f4c2e]"
          }`}
        >
          Kirana Store
        </span>
      </div>
    </a>
  );
}

export function LocationPinIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 21s-6.5-5.7-6.5-11a6.5 6.5 0 1 1 13 0c0 5.3-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10" r="2.3" />
    </svg>
  );
}

export function ClockIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.2 2" />
    </svg>
  );
}

export function DirectionIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M21.4 2.6a1 1 0 0 0-1.05-.22l-17 6.5a1 1 0 0 0-.05 1.85l7.2 3.1 3.1 7.2a1 1 0 0 0 .92.6h.04a1 1 0 0 0 .9-.65l6.15-17.33a1 1 0 0 0-.21-1.05Z" />
    </svg>
  );
}

export function HeroFeatureIcon({
  type,
  className = "w-7 h-7",
}: {
  type: "basket" | "badge" | "users" | "pin";
  className?: string;
}) {
  switch (type) {
    case "basket":
      return (
        <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.7" className={className}>
          <path d="M4 11h20l-2.2 10.5a2 2 0 0 1-2 1.5H8.2a2 2 0 0 1-2-1.5L4 11Z" />
          <path d="M9 11l3-6M19 11l-3-6M10 15.5v4M14 15.5v4M18 15.5v4" strokeLinecap="round" />
        </svg>
      );
    case "badge":
      return (
        <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.7" className={className}>
          <circle cx="14" cy="12" r="7.5" />
          <path d="M10.8 12l2.1 2.1 4.3-4.3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M10 18.5L8.5 25l5.5-2.5L19.5 25 18 18.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "users":
      return (
        <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.7" className={className}>
          <circle cx="14" cy="9.5" r="3.2" />
          <path d="M8.5 21.5c0-3 2.5-5 5.5-5s5.5 2 5.5 5" strokeLinecap="round" />
          <circle cx="7.2" cy="11.5" r="2.3" />
          <path d="M3.5 21.5c0-2.2 1.7-3.7 3.8-3.7" strokeLinecap="round" />
          <circle cx="20.8" cy="11.5" r="2.3" />
          <path d="M24.5 21.5c0-2.2-1.7-3.7-3.8-3.7" strokeLinecap="round" />
        </svg>
      );
    case "pin":
      return (
        <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.7" className={className}>
          <path d="M14 24s-7-6.2-7-12a7 7 0 1 1 14 0c0 5.8-7 12-7 12Z" />
          <circle cx="14" cy="12" r="2.5" />
        </svg>
      );
  }
}

export function CategoryIcon({
  name,
  className = "w-5 h-5",
}: {
  name:
    | "wheat"
    | "spices"
    | "oil"
    | "snacks"
    | "dairy"
    | "produce"
    | "personalCare"
    | "household";
  className?: string;
}) {
  switch (name) {
    case "wheat":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
          <path d="M12 21V5M12 10c-2.5 0-4-1.5-4-4 2.5 0 4 1.5 4 4ZM12 14c-2.5 0-4-1.5-4-4 2.5 0 4 1.5 4 4ZM12 10c2.5 0 4-1.5 4-4-2.5 0-4 1.5-4 4ZM12 14c2.5 0 4-1.5 4-4-2.5 0-4 1.5-4 4Z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "spices":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
          <path d="M4 13h16a8 8 0 0 1-16 0Z" />
          <path d="M8 10c0-1.5 1.8-2.5 4-2.5s4 1 4 2.5M9 21h6" strokeLinecap="round" />
        </svg>
      );
    case "oil":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
          <path d="M10 3h4v3l3 3.5V20a1.5 1.5 0 0 1-1.5 1.5h-7A1.5 1.5 0 0 1 7 20V9.5L10 6V3Z" strokeLinejoin="round" />
          <path d="M10 14.5a2 2 0 1 0 4 0c0-1.3-2-3-2-3s-2 1.7-2 3Z" />
        </svg>
      );
    case "snacks":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
          <path d="M5 10h11v6a5.5 5.5 0 0 1-11 0v-6Z" />
          <path d="M16 11h1.5a2.5 2.5 0 0 1 0 5H16M8 5.5c0 1.2 1 1.5 1 2.5M12 5.5c0 1.2 1 1.5 1 2.5" strokeLinecap="round" />
        </svg>
      );
    case "dairy":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
          <path d="M9 3h6l1 4v13a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V7l1-4Z" strokeLinejoin="round" />
          <path d="M8 11h8" />
        </svg>
      );
    case "produce":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
          <path d="M4 6h3l2.2 9.5h8.8L20 9H8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="10.5" cy="19.5" r="1.3" fill="currentColor" />
          <circle cx="17" cy="19.5" r="1.3" fill="currentColor" />
        </svg>
      );
    case "personalCare":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
          <path d="M10 4h4M12 4v3M8 9h8a1 1 0 0 1 1 1v9a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-9a1 1 0 0 1 1-1Z" strokeLinecap="round" />
          <circle cx="12" cy="15" r="1.5" />
        </svg>
      );
    case "household":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
          <path d="M4 11h16l-1.5 8.5a1.5 1.5 0 0 1-1.5 1.5H7a1.5 1.5 0 0 1-1.5-1.5L4 11Z" />
          <path d="M8 11l2-6h4l2 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

export function WhyChooseIcon({
  type,
  className = "w-9 h-9",
}: {
  type: "diamond" | "box" | "rupee" | "people";
  className?: string;
}) {
  switch (type) {
    case "diamond":
      return (
        <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.6" className={className}>
          <path d="M9 8h18l5 7-14 15L4 15l5-7Z" strokeLinejoin="round" />
          <path d="M4 15h28M14 8l-2 7 6 15 6-15-2-7" strokeLinejoin="round" />
        </svg>
      );
    case "box":
      return (
        <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.6" className={className}>
          <path d="M18 5L30 11.5v13L18 31 6 24.5v-13L18 5Z" strokeLinejoin="round" />
          <path d="M6 11.5L18 18l12-6.5M18 18v13M12 8.2l12 6.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "rupee":
      return (
        <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.6" className={className}>
          <circle cx="19" cy="12" r="7" />
          <path d="M16 9.5h6M16 12h6M16 9.5c2 0 3 1 3 2.5s-1 2.2-3 2.2l3.5 3.3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6 25l6-3.5h8.5a2 2 0 0 1 0 4H15" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6 25l7 4h11l5-3.5a1.8 1.8 0 0 0-2.2-2.8l-3.8 2.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "people":
      return (
        <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.6" className={className}>
          <circle cx="18" cy="11" r="4" />
          <path d="M10.5 27c0-4 3.4-6.5 7.5-6.5s7.5 2.5 7.5 6.5" strokeLinecap="round" />
          <circle cx="9.5" cy="13.5" r="2.8" />
          <path d="M4.5 26.5c0-2.8 2-4.7 4.8-4.7" strokeLinecap="round" />
          <circle cx="26.5" cy="13.5" r="2.8" />
          <path d="M31.5 26.5c0-2.8-2-4.7-4.8-4.7" strokeLinecap="round" />
        </svg>
      );
  }
}
