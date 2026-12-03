import React from "react";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { HeroSlider } from "@/components/HeroSlider";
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
import {
  HERO_FEATURES,
  PRODUCT_CATEGORIES,
  STORE_INFO,
  WHY_CHOOSE_ITEMS,
} from "@/data/store";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "GroceryStore",
    "@id": `${STORE_INFO.siteUrl}/#store`,
    name: STORE_INFO.fullName,
    alternateName: ["Balram Kirana Store Amdi", "Balram General Store"],
    description:
      "Your trusted neighbourhood grocery store in Village & Post Amdi, District Ambedkar Nagar, Uttar Pradesh – 224139. Daily groceries, atta, rice, dals, spices, cooking oil, dairy, fresh fruits & vegetables, personal care, and household essentials.",
    url: STORE_INFO.siteUrl,
    image: [
      `${STORE_INFO.siteUrl}/images/storefront.jpg`,
      `${STORE_INFO.siteUrl}/images/hero-store.jpg`,
    ],
    priceRange: "₹",
    currenciesAccepted: "INR",
    paymentAccepted: "Cash, UPI",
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
    areaServed: [
      { "@type": "Place", name: "Ghatamtar" },
      { "@type": "Place", name: "Amdi" },
      { "@type": "Place", name: "Smart Kisan Nursery" },
      { "@type": "Place", name: "Nut Basti" },
      { "@type": "Place", name: "Govind Sahab Mandir" },
      { "@type": "Place", name: "Dadhi Chauk" },
      { "@type": "AdministrativeArea", name: "Ambedkar Nagar" },
      { "@type": "State", name: "Uttar Pradesh" },
    ],
    hasMap: STORE_INFO.googleMapsUrl,
    sameAs: [STORE_INFO.googleMapsUrl],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Grocery & Daily Essentials",
      itemListElement: PRODUCT_CATEGORIES.map((cat) => ({
        "@type": "OfferCatalog",
        name: cat.title,
        description: cat.description,
      })),
    },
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
    <div className="min-h-screen flex flex-col bg-[#f8f6f1] text-[#132018] overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />

      <main className="flex-1">
        {/* ==================== HERO SECTION ==================== */}
        <section id="home" className="relative pb-12 sm:pb-16">
          <HeroSlider>
            <div className="max-w-lg animate-hero-enter">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#082b1b]/65 backdrop-blur-sm border border-[#e5ca7b]/40 text-[#e5ca7b] text-xs font-semibold tracking-wider uppercase mb-3.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#84cc16]" />
                Amdi, Ambedkar Nagar • Open Daily
              </div>

              <p className="text-white/95 text-lg sm:text-xl font-medium tracking-tight mb-1 drop-shadow-[0_2px_8px_rgba(0,0,0,0.55)]">
                Welcome to
              </p>
              <h1 className="font-serif font-bold leading-[1.04] tracking-tight mb-3.5 drop-shadow-[0_3px_14px_rgba(0,0,0,0.55)]">
                <span className="block text-4xl sm:text-5xl lg:text-[56px] text-white">
                  {STORE_INFO.name}
                </span>
                <span className="inline-flex items-center gap-2 text-4xl sm:text-5xl lg:text-[56px] text-[#e5ca7b]">
                  {STORE_INFO.subName}
                  <svg
                    viewBox="0 0 36 36"
                    className="w-7 h-7 sm:w-8 sm:h-8 text-[#86d24b] -mt-5 animate-float-gentle"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M6 28C6 14 16 5 31 5C31 20 21 29 6 28Z" />
                    <path
                      d="M9 25C15 19 21 14 28 9"
                      stroke="#0a3622"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>
              <p className="text-white/95 text-base sm:text-[17px] leading-relaxed mb-7 drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)]">
                Your one-stop destination for daily groceries, household
                essentials and quality products.
              </p>

              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-full bg-gradient-to-r from-[#e5ca7b] to-[#c59b3b] text-[#082b1b] font-semibold text-sm sm:text-[15px] shadow-[0_8px_24px_rgba(0,0,0,0.35)] hover:brightness-105 hover:-translate-y-0.5 transition-all duration-200"
                >
                  <LocationPinIcon className="w-4 h-4" />
                  Visit Our Store
                </a>
                <a
                  href={STORE_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-full border border-white/55 bg-[#082b1b]/55 text-white font-medium text-sm sm:text-[15px] hover:bg-[#082b1b]/80 hover:-translate-y-0.5 transition-all duration-200 backdrop-blur-sm shadow-[0_8px_24px_rgba(0,0,0,0.22)]"
                >
                  <DirectionIcon className="w-4 h-4 text-[#e5ca7b]" />
                  Get Directions
                </a>
              </div>
            </div>
          </HeroSlider>

          {/* Floating 4-Feature Luxury Glass Card */}
          <div className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 sm:-mt-12">
            <Reveal>
              <div className="relative bg-white/95 backdrop-blur-md rounded-2xl shadow-[0_14px_38px_rgba(8,43,27,0.1)] border border-[#e5dfd0] px-4 py-4 sm:px-6 sm:py-5 overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-transparent via-[#c59b3b]/75 to-transparent" />
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-0 lg:divide-x divide-[#e5dfd0]">
                  {HERO_FEATURES.map((feat) => (
                    <div
                      key={feat.id}
                      className="group flex items-center justify-start lg:justify-center gap-3.5 px-2 lg:px-4"
                    >
                      <div className="w-11 h-11 rounded-full bg-[#edf3ef] text-[#0a3622] flex items-center justify-center shrink-0 group-hover:bg-[#0a3622] group-hover:text-[#e5ca7b] group-hover:scale-105 transition-all duration-300">
                        <HeroFeatureIcon type={feat.icon} className="w-6 h-6" />
                      </div>
                      <div className="leading-tight">
                        <p className="font-bold text-[15px] text-[#132018]">
                          {feat.title}
                        </p>
                        <p className="text-[13px] text-[#536358]">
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
                  {/* Offset luxury champagne gold frame accent */}
                  <div className="hidden sm:block absolute -inset-2 translate-x-2.5 translate-y-2.5 rounded-2xl border-2 border-[#c59b3b]/45 pointer-events-none" />
                  <div className="relative rounded-2xl overflow-hidden shadow-[0_14px_34px_rgba(8,43,27,0.12)] border border-[#e5dfd0] bg-white aspect-[16/10]">
                    <Image
                      src="/images/storefront.jpg"
                      alt="Balram Kirana Store exterior storefront in Amdi, Ambedkar Nagar"
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute bottom-3 left-3 bg-[#082b1b]/90 backdrop-blur-md text-white px-3.5 py-1.5 rounded-full text-xs font-medium border border-[#e5ca7b]/35 flex items-center gap-2">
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
                  className="pointer-events-none hidden sm:block absolute right-0 top-1/2 -translate-y-1/2 w-28 h-32 text-[#c59b3b]/20"
                  aria-hidden="true"
                >
                  <path d="M40 42V30a20 20 0 0 1 40 0v12" />
                  <path d="M22 42h76l8 84H14l8-84Z" strokeLinejoin="round" />
                  <path d="M48 86c0-11 9-19 22-19 0 13-9 22-22 19Z" />
                </svg>

                <div className="relative z-10 max-w-xl">
                  <span className="inline-block text-xs font-bold tracking-[0.18em] uppercase text-[#9e7a28] mb-2">
                    Your Neighbourhood Store
                  </span>
                  <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#132018] mb-4">
                    About Our Store
                  </h2>
                  <p className="text-[#36473b] text-base sm:text-[17px] leading-[1.75] mb-6">
                    <strong className="font-bold text-[#0a3622]">
                      {STORE_INFO.fullName}
                    </strong>{" "}
                    is your trusted neighbourhood grocery shop in{" "}
                    {STORE_INFO.shortAddress}, offering a wide range of daily
                    essentials, quality food products and household items. We are
                    committed to providing genuine products, fair prices and a
                    friendly shopping experience for our customers.
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#0a3622] bg-[#edf3ef] border border-[#cde0d3] px-3.5 py-1.5 rounded-full">
                      ✓ Genuine Products
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#0a3622] bg-[#edf3ef] border border-[#cde0d3] px-3.5 py-1.5 rounded-full">
                      ✓ Fair Everyday Prices
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#0a3622] bg-[#edf3ef] border border-[#cde0d3] px-3.5 py-1.5 rounded-full">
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
                <span className="h-[2px] w-12 sm:w-20 bg-gradient-to-r from-transparent to-[#c59b3b]" />
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#132018]">
                  Our Product Categories
                </h2>
                <span className="h-[2px] w-12 sm:w-20 bg-gradient-to-l from-transparent to-[#c59b3b]" />
              </div>
              <p className="text-[#536358] text-sm sm:text-base">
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
          className="relative bg-gradient-to-br from-[#082b1b] via-[#0e432a] to-[#072617] text-white py-12 sm:py-16 overflow-hidden"
        >
          {/* Ambient radial champagne gold highlight */}
          <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[520px] h-[220px] bg-[#e5ca7b]/10 blur-3xl rounded-full" />

          {/* Leaf corner accents */}
          <svg
            viewBox="0 0 120 120"
            className="pointer-events-none absolute -bottom-6 -left-6 w-32 h-32 text-[#7bc44c]/15"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M10 110C10 55 55 10 110 10C110 65 65 110 10 110Z" />
          </svg>
          <svg
            viewBox="0 0 120 120"
            className="pointer-events-none absolute -top-6 -right-6 w-32 h-32 text-[#7bc44c]/12 rotate-180"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M10 110C10 55 55 10 110 10C110 65 65 110 10 110Z" />
          </svg>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-4 text-center lg:text-left">
                  <span className="inline-block text-xs font-semibold tracking-[0.18em] uppercase text-[#e5ca7b]/90 mb-2">
                    Our Promise
                  </span>
                  <h2 className="font-serif text-3xl sm:text-[36px] font-bold leading-tight text-white">
                    Why Choose
                    <span className="block text-[#e5ca7b]">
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
                        <div className="w-14 h-14 rounded-2xl bg-white/10 border border-[#e5ca7b]/30 text-[#e5ca7b] flex items-center justify-center mb-3 group-hover:scale-110 group-hover:bg-[#e5ca7b]/15 transition-all duration-300">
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
                <span className="h-[2px] w-12 sm:w-20 bg-gradient-to-r from-transparent to-[#c59b3b]" />
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#132018]">
                  Our Store Gallery
                </h2>
                <span className="h-[2px] w-12 sm:w-20 bg-gradient-to-l from-transparent to-[#c59b3b]" />
              </div>
              <p className="text-[#536358] text-sm">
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
                <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-[0_12px_32px_rgba(8,43,27,0.08)] border border-[#e5dfd0] space-y-6">
                  <div>
                    <span className="inline-block text-xs font-bold tracking-[0.18em] uppercase text-[#9e7a28] mb-2">
                      Store Location
                    </span>
                    <h2 className="font-serif text-3xl sm:text-4xl font-bold leading-tight text-[#132018] mb-3">
                      Visit Our Store
                      <span className="block">Today!</span>
                    </h2>
                    <p className="text-[#47594d] text-sm sm:text-base leading-relaxed">
                      Find quality groceries, household essentials and everyday
                      products — all at one convenient location.
                    </p>
                  </div>

                  <div className="space-y-4 pt-2 border-t border-[#ece7da]">
                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-full bg-[#edf3ef] text-[#0a3622] flex items-center justify-center shrink-0 mt-0.5">
                        <LocationPinIcon className="w-5 h-5" />
                      </div>
                      <div className="text-sm sm:text-[15px]">
                        <p className="font-semibold text-[#132018]">
                          {STORE_INFO.addressLine1}
                        </p>
                        <p className="text-[#536358]">
                          {STORE_INFO.addressLine2}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-full bg-[#edf3ef] text-[#0a3622] flex items-center justify-center shrink-0 mt-0.5">
                        <ClockIcon className="w-5 h-5" />
                      </div>
                      <div className="text-sm sm:text-[15px]">
                        <p className="font-semibold text-[#132018]">
                          {STORE_INFO.hoursLabel}
                        </p>
                        <p className="text-[#536358]">{STORE_INFO.hoursTime}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>

              {/* Right Embedded Google Map Card */}
              <Reveal delayMs={120} className="lg:col-span-7">
                <div className="relative rounded-2xl overflow-hidden shadow-[0_12px_32px_rgba(8,43,27,0.12)] border border-[#dfd8c7] bg-[#edf3ef] h-[320px] sm:h-[360px]">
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
                      className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#0a3622] text-white text-xs sm:text-sm font-semibold shadow-xl border border-[#e5ca7b]/40 hover:bg-[#124e33] hover:-translate-y-0.5 transition-all whitespace-nowrap"
                    >
                      <LocationPinIcon className="w-4 h-4 text-[#e5ca7b]" />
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
      <footer className="bg-[#082b1b] text-white py-6 border-t border-[#e5ca7b]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <BrandLogo variant="light" />
          <p className="text-sm font-medium text-[#e5ca7b]">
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
