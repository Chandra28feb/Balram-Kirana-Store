import React from "react";
import { Navbar } from "@/components/Navbar";
import { CategoryGrid } from "@/components/CategoryGrid";
import { GalleryGrid } from "@/components/GalleryGrid";
import { Reveal } from "@/components/Reveal";
import {
  BrandLogo,
  ClockIcon,
  DirectionIcon,
  HeroFeatureIcon,
  LocationPinIcon,
  WhyChooseIcon,
} from "@/components/StoreIcons";
import { HERO_FEATURES, STORE_INFO, WHY_CHOOSE_ITEMS } from "@/data/store";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "GroceryStore",
    name: STORE_INFO.fullName,
    description:
      "Your trusted neighbourhood grocery store in Village & Post Amdi, District Ambedkar Nagar, Uttar Pradesh – 224139. Daily groceries, atta, rice, dals, spices, cooking oil, dairy, fresh fruits & vegetables, personal care, and household essentials.",
    url: STORE_INFO.siteUrl,
    image: `${STORE_INFO.siteUrl}/images/storefront.jpg`,
    priceRange: "₹",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Village & Post Amdi",
      addressLocality: "Ambedkar Nagar",
      addressRegion: "UP",
      postalCode: "224139",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: STORE_INFO.latitude,
      longitude: STORE_INFO.longitude,
    },
    hasMap: STORE_INFO.googleMapsUrl,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "07:00",
        closes: "20:00",
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#faf7f0] text-[#18261a] overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />

      <main className="flex-1">
        {/* ==================== HERO SECTION ==================== */}
        <section id="home" className="relative pb-12 sm:pb-16">
          <div className="relative overflow-hidden bg-[#0e3a1a] min-h-[460px] sm:min-h-[510px] lg:min-h-[545px] flex items-center">
            {/* Animated background store interior photo */}
            <div className="absolute inset-0 overflow-hidden">
              <img
                src="/images/hero-store.jpg"
                alt="Interior of Balram Kirana Store"
                className="w-full h-full object-cover object-center animate-slow-zoom"
              />
              {/* Curved organic emerald gradient overlay */}
              <div
                className="absolute inset-0 hidden md:block"
                style={{
                  background:
                    "radial-gradient(ellipse 68% 128% at 18% 48%, rgba(12, 54, 24, 0.98) 0%, rgba(16, 68, 30, 0.94) 56%, rgba(18, 72, 34, 0.72) 72%, rgba(18, 72, 34, 0.12) 90%, transparent 100%)",
                }}
              />
              {/* Mobile gradient overlay */}
              <div className="absolute inset-0 md:hidden bg-gradient-to-b from-[#0d3819]/92 via-[#114520]/86 to-[#0d3819]/80" />
            </div>

            {/* Subtle ambient gold glow */}
            <div className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-[#eed58e]/10 blur-3xl" />

            {/* Decorative botanical leaf accent */}
            <svg
              viewBox="0 0 120 120"
              className="pointer-events-none absolute -bottom-6 -left-6 w-36 h-36 text-[#69b546]/25 hidden sm:block animate-float-gentle"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M15 105C15 55 55 15 105 15C105 65 65 105 15 105Z" />
            </svg>

            {/* Hero Text Content */}
            <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">
              <div className="max-w-xl animate-hero-enter">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-[#eed58e]/35 backdrop-blur-xs text-[#f2dc9b] text-xs font-semibold tracking-wider uppercase mb-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#84cc16]" />
                  Amdi, Ambedkar Nagar • Open Daily
                </div>

                <p className="text-white/90 text-xl sm:text-2xl font-medium tracking-tight mb-1">
                  Welcome to
                </p>
                <h1 className="font-serif font-bold leading-[1.03] tracking-tight mb-4">
                  <span className="block text-4xl sm:text-5xl lg:text-[58px] text-white drop-shadow-xs">
                    {STORE_INFO.name}
                  </span>
                  <span className="inline-flex items-center gap-2 text-4xl sm:text-5xl lg:text-[58px] text-[#eed58e] drop-shadow-xs">
                    {STORE_INFO.subName}
                    <svg
                      viewBox="0 0 36 36"
                      className="w-7 h-7 sm:w-8 sm:h-8 text-[#86d24b] -mt-6 animate-float-gentle"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M6 28C6 14 16 5 31 5C31 20 21 29 6 28Z" />
                      <path
                        d="M9 25C15 19 21 14 28 9"
                        stroke="#144722"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </h1>
                <p className="text-white/90 text-base sm:text-lg leading-relaxed max-w-md mb-8">
                  Your one-stop destination for daily groceries, household
                  essentials and quality products.
                </p>

                <div className="flex flex-wrap items-center gap-3.5">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#f2dc9b] to-[#e4c36a] text-[#10381b] font-semibold text-sm sm:text-[15px] shadow-[0_8px_22px_rgba(0,0,0,0.22)] hover:brightness-105 hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <LocationPinIcon className="w-4 h-4" />
                    Visit Our Store
                  </a>
                  <a
                    href={STORE_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/55 bg-white/10 text-white font-medium text-sm sm:text-[15px] hover:bg-white/20 hover:-translate-y-0.5 transition-all duration-200 backdrop-blur-sm"
                  >
                    <DirectionIcon className="w-4 h-4" />
                    Get Directions
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Floating 4-Feature Luxury Glass Card */}
          <div className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 sm:-mt-12">
            <Reveal>
              <div className="relative bg-white/95 backdrop-blur-md rounded-2xl shadow-[0_14px_38px_rgba(14,48,22,0.12)] border border-[#e7dfc9] px-4 py-4 sm:px-6 sm:py-5 overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-transparent via-[#d4af37]/70 to-transparent" />
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-0 lg:divide-x divide-[#e4dcc8]">
                  {HERO_FEATURES.map((feat) => (
                    <div
                      key={feat.id}
                      className="group flex items-center justify-start lg:justify-center gap-3.5 px-2 lg:px-4"
                    >
                      <div className="w-11 h-11 rounded-full bg-[#eef4eb] text-[#185225] flex items-center justify-center shrink-0 group-hover:bg-[#144722] group-hover:text-[#eed58e] group-hover:scale-105 transition-all duration-300">
                        <HeroFeatureIcon type={feat.icon} className="w-6 h-6" />
                      </div>
                      <div className="leading-tight">
                        <p className="font-bold text-[15px] text-[#18261a]">
                          {feat.title}
                        </p>
                        <p className="text-[13px] text-[#495a4c]">
                          {feat.subtitle}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ==================== ABOUT OUR STORE ==================== */}
        <section id="about" className="py-12 sm:py-16 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Framed Storefront Photo */}
              <Reveal className="lg:col-span-6">
                <div className="relative">
                  {/* Offset luxury gold frame accent */}
                  <div className="hidden sm:block absolute -inset-2 translate-x-2.5 translate-y-2.5 rounded-2xl border-2 border-[#d4af37]/45 pointer-events-none" />
                  <div className="relative rounded-2xl overflow-hidden shadow-[0_14px_34px_rgba(18,50,24,0.14)] border border-[#e3dccb] bg-white">
                    <img
                      src="/images/storefront.jpg"
                      alt="Balram Kirana Store exterior storefront"
                      className="w-full aspect-[16/10] object-cover hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute bottom-3 left-3 bg-[#0e3a1a]/88 backdrop-blur-md text-white px-3.5 py-1.5 rounded-full text-xs font-medium border border-[#eed58e]/30 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#84cc16]" />
                      <span>
                        {STORE_INFO.hoursLabel} • {STORE_INFO.hoursTime}
                      </span>
                    </div>
                  </div>
                </div>
              </Reveal>

              {/* Editorial About Copy */}
              <Reveal delayMs={120} className="lg:col-span-6 relative">
                <svg
                  viewBox="0 0 120 140"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.8"
                  className="pointer-events-none hidden sm:block absolute right-0 top-1/2 -translate-y-1/2 w-28 h-32 text-[#c8bfa8]/40"
                  aria-hidden="true"
                >
                  <path d="M40 42V30a20 20 0 0 1 40 0v12" />
                  <path d="M22 42h76l8 84H14l8-84Z" strokeLinejoin="round" />
                  <path d="M48 86c0-11 9-19 22-19 0 13-9 22-22 19Z" />
                </svg>

                <div className="relative z-10 max-w-xl">
                  <span className="inline-block text-xs font-bold tracking-[0.18em] uppercase text-[#a6832c] mb-2">
                    Your Neighbourhood Store
                  </span>
                  <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#162719] mb-4">
                    About Our Store
                  </h2>
                  <p className="text-[#354437] text-base sm:text-[17px] leading-[1.75] mb-6">
                    <strong className="font-bold text-[#144722]">
                      {STORE_INFO.fullName}
                    </strong>{" "}
                    is your trusted neighbourhood grocery shop in{" "}
                    {STORE_INFO.shortAddress}, offering a wide range of daily
                    essentials, quality food products and household items. We are
                    committed to providing genuine products, fair prices and a
                    friendly shopping experience for our customers.
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#1b4b25] bg-[#ebf3e7] border border-[#cfe0c8] px-3.5 py-1.5 rounded-full">
                      ✓ Genuine Products
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#1b4b25] bg-[#ebf3e7] border border-[#cfe0c8] px-3.5 py-1.5 rounded-full">
                      ✓ Fair Everyday Prices
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#1b4b25] bg-[#ebf3e7] border border-[#cfe0c8] px-3.5 py-1.5 rounded-full">
                      ✓ In-Store Shopping
                    </span>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ==================== OUR PRODUCT CATEGORIES ==================== */}
        <section id="products" className="py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="text-center max-w-2xl mx-auto mb-10">
              <div className="flex items-center justify-center gap-4 mb-2.5">
                <span className="h-[2px] w-12 sm:w-20 bg-gradient-to-r from-transparent to-[#c9a959]" />
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#162719]">
                  Our Product Categories
                </h2>
                <span className="h-[2px] w-12 sm:w-20 bg-gradient-to-l from-transparent to-[#c9a959]" />
              </div>
              <p className="text-[#4a594c] text-sm sm:text-base">
                Explore a wide range of groceries and everyday essentials at{" "}
                {STORE_INFO.fullName}.
              </p>
            </Reveal>

            <CategoryGrid />
          </div>
        </section>

        {/* ==================== WHY CHOOSE BALRAM KIRANA STORE ==================== */}
        <section
          id="why-choose-us"
          className="relative bg-gradient-to-br from-[#0e3c1b] via-[#134a23] to-[#0c3217] text-white py-12 sm:py-16 overflow-hidden"
        >
          {/* Ambient radial gold highlight */}
          <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[520px] h-[220px] bg-[#eed58e]/10 blur-3xl rounded-full" />

          {/* Leaf corner accents */}
          <svg
            viewBox="0 0 120 120"
            className="pointer-events-none absolute -bottom-6 -left-6 w-32 h-32 text-[#7bc44c]/20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M10 110C10 55 55 10 110 10C110 65 65 110 10 110Z" />
          </svg>
          <svg
            viewBox="0 0 120 120"
            className="pointer-events-none absolute -top-6 -right-6 w-32 h-32 text-[#7bc44c]/15 rotate-180"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M10 110C10 55 55 10 110 10C110 65 65 110 10 110Z" />
          </svg>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-4 text-center lg:text-left">
                  <span className="inline-block text-xs font-semibold tracking-[0.18em] uppercase text-[#eed58e]/85 mb-2">
                    Our Promise
                  </span>
                  <h2 className="font-serif text-3xl sm:text-[36px] font-bold leading-tight text-white">
                    Why Choose
                    <span className="block text-[#eed58e]">
                      {STORE_INFO.fullName}?
                    </span>
                  </h2>
                </div>

                <div className="lg:col-span-8">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-0 sm:divide-x divide-white/15">
                    {WHY_CHOOSE_ITEMS.map((item) => (
                      <div
                        key={item.id}
                        className="group flex flex-col items-center text-center px-3"
                      >
                        <div className="w-14 h-14 rounded-2xl bg-white/10 border border-[#eed58e]/25 text-[#eed58e] flex items-center justify-center mb-3 group-hover:scale-110 group-hover:bg-[#eed58e]/15 transition-all duration-300">
                          <WhyChooseIcon type={item.icon} className="w-8 h-8" />
                        </div>
                        <p className="font-semibold text-sm sm:text-[15px] leading-snug text-white">
                          {item.line1}
                        </p>
                        <p className="text-xs sm:text-sm text-white/80">
                          {item.line2}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ==================== OUR STORE GALLERY ==================== */}
        <section id="gallery" className="py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="text-center max-w-2xl mx-auto mb-9">
              <div className="flex items-center justify-center gap-4 mb-2">
                <span className="h-[2px] w-12 sm:w-20 bg-gradient-to-r from-transparent to-[#c9a959]" />
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#162719]">
                  Our Store Gallery
                </h2>
                <span className="h-[2px] w-12 sm:w-20 bg-gradient-to-l from-transparent to-[#c9a959]" />
              </div>
              <p className="text-[#4a594c] text-sm">
                Take a quick look inside our clean, well-stocked aisles.
              </p>
            </Reveal>

            <GalleryGrid />
          </div>
        </section>

        {/* ==================== VISIT OUR STORE TODAY! ==================== */}
        <section id="contact" className="py-12 sm:py-16 pb-16 sm:pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left Luxury Info Card */}
              <Reveal className="lg:col-span-5">
                <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-[0_10px_30px_rgba(18,52,25,0.08)] border border-[#e7dfc9] space-y-6">
                  <div>
                    <span className="inline-block text-xs font-bold tracking-[0.18em] uppercase text-[#a6832c] mb-2">
                      Store Location
                    </span>
                    <h2 className="font-serif text-3xl sm:text-4xl font-bold leading-tight text-[#162719] mb-3">
                      Visit Our Store
                      <span className="block">Today!</span>
                    </h2>
                    <p className="text-[#3d4d40] text-sm sm:text-base leading-relaxed">
                      Find quality groceries, household essentials and everyday
                      products — all at one convenient location.
                    </p>
                  </div>

                  <div className="space-y-4 pt-2 border-t border-[#eee7d6]">
                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-full bg-[#ebf3e7] text-[#144722] flex items-center justify-center shrink-0 mt-0.5">
                        <LocationPinIcon className="w-5 h-5" />
                      </div>
                      <div className="text-sm sm:text-[15px]">
                        <p className="font-semibold text-[#162719]">
                          {STORE_INFO.addressLine1}
                        </p>
                        <p className="text-[#4a594c]">
                          {STORE_INFO.addressLine2}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-full bg-[#ebf3e7] text-[#144722] flex items-center justify-center shrink-0 mt-0.5">
                        <ClockIcon className="w-5 h-5" />
                      </div>
                      <div className="text-sm sm:text-[15px]">
                        <p className="font-semibold text-[#162719]">
                          {STORE_INFO.hoursLabel}
                        </p>
                        <p className="text-[#4a594c]">{STORE_INFO.hoursTime}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>

              {/* Right Embedded Google Map Card */}
              <Reveal delayMs={120} className="lg:col-span-7">
                <div className="relative rounded-2xl overflow-hidden shadow-[0_12px_32px_rgba(18,52,25,0.12)] border border-[#dfd8c5] bg-[#eef2ea] h-[320px] sm:h-[360px]">
                  <iframe
                    title="Balram Kirana Store Location Map"
                    src={STORE_INFO.googleMapsEmbedUrl}
                    className="w-full h-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10">
                    <a
                      href={STORE_INFO.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#144722] text-white text-xs sm:text-sm font-semibold shadow-xl border border-[#eed58e]/30 hover:bg-[#1a5b2c] hover:-translate-y-0.5 transition-all whitespace-nowrap"
                    >
                      <LocationPinIcon className="w-4 h-4 text-[#eed58e]" />
                      Get Directions on Google Maps
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      {/* ==================== FOOTER ==================== */}
      <footer className="bg-[#0e3a1a] text-white py-6 border-t border-[#eed58e]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <BrandLogo variant="light" />
          <p className="text-sm font-medium text-[#f2dc9b]">
            {STORE_INFO.tagline}
          </p>
          <p className="text-xs text-white/75">
            © 2026 {STORE_INFO.fullName}. All Rights Reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
