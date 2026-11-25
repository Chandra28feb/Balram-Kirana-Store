"use client";

import React, { useState } from "react";
import { CategoryItem, PRODUCT_CATEGORIES, STORE_INFO } from "@/data/store";
import { Reveal } from "./Reveal";
import { CategoryIcon, LocationPinIcon } from "./StoreIcons";

export function CategoryGrid() {
  const [selected, setSelected] = useState<CategoryItem | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
        {PRODUCT_CATEGORIES.map((category, idx) => (
          <Reveal key={category.id} delayMs={(idx % 4) * 80}>
            <button
              type="button"
              onClick={() => setSelected(category)}
              className="group relative w-full text-left bg-white rounded-2xl overflow-hidden shadow-[0_6px_22px_rgba(18,52,25,0.07)] border border-[#e8e0cc] hover:shadow-[0_14px_34px_rgba(18,52,25,0.15)] hover:-translate-y-1.5 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#144722]"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#e9e2d0] relative">
                <img
                  src={category.image}
                  alt={category.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              <div className="px-4 py-3.5 flex items-center justify-between gap-2 bg-[#f6f1e5] border-t border-[#ebe3d0]">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-8 h-8 rounded-full bg-white text-[#1e5c2c] shadow-xs flex items-center justify-center shrink-0 group-hover:bg-[#144722] group-hover:text-[#eed58e] transition-colors duration-300">
                    <CategoryIcon name={category.iconName} className="w-4 h-4" />
                  </span>
                  <span className="font-semibold text-[15px] text-[#18261a] leading-snug truncate">
                    {category.title}
                  </span>
                </div>
                <span className="text-[#c29f46] text-sm font-semibold opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 shrink-0">
                  →
                </span>
              </div>

              {/* Subtle gold bottom bar on hover */}
              <div className="h-[3px] w-0 group-hover:w-full bg-gradient-to-r from-[#144722] via-[#d4af37] to-[#144722] transition-all duration-500" />
            </button>
          </Reveal>
        ))}
      </div>

      {/* Luxury Category Info Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-[#fcfaf5] rounded-2xl max-w-md w-full overflow-hidden shadow-2xl border border-[#dfd5bc] animate-hero-enter"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-[16/10] w-full relative">
              <img
                src={selected.image}
                alt={selected.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 transition-colors"
                aria-label="Close details"
              >
                ✕
              </button>
            </div>
            <div className="p-6">
              <div className="flex items-center gap-2.5 text-[#144722] mb-2">
                <span className="w-9 h-9 rounded-full bg-[#eef4eb] flex items-center justify-center">
                  <CategoryIcon name={selected.iconName} className="w-5 h-5" />
                </span>
                <h3 className="font-serif text-xl font-bold text-[#144722]">
                  {selected.title}
                </h3>
              </div>
              <p className="text-[#3d4d40] text-sm leading-relaxed mb-4">
                {selected.description}
              </p>
              <div className="rounded-xl bg-[#eef4eb] border border-[#cde0c7] px-3.5 py-2.5 text-xs text-[#1c4624] flex items-start gap-2 mb-5">
                <LocationPinIcon className="w-4 h-4 shrink-0 mt-0.5" />
                <span>
                  Available in-store at <strong>{STORE_INFO.fullName}</strong>,{" "}
                  {STORE_INFO.shortAddress}.
                </span>
              </div>
              <div className="flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="px-4 py-2 rounded-full text-sm font-medium text-[#3d4d40] hover:bg-[#ece5d3] transition-colors"
                >
                  Close
                </button>
                <a
                  href="#contact"
                  onClick={() => setSelected(null)}
                  className="px-5 py-2 rounded-full text-sm font-semibold bg-[#144722] text-white hover:bg-[#1b5c2d] shadow-sm transition-colors"
                >
                  Visit Store
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
