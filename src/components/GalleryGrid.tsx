"use client";

import React, { useState } from "react";
import { GALLERY_ITEMS, GalleryItem } from "@/data/store";
import { Reveal } from "./Reveal";

export function GalleryGrid() {
  const [activePhoto, setActivePhoto] = useState<GalleryItem | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {GALLERY_ITEMS.map((item, idx) => (
          <Reveal key={item.id} delayMs={idx * 90}>
            <button
              type="button"
              onClick={() => setActivePhoto(item)}
              className="group relative w-full text-left rounded-2xl overflow-hidden shadow-[0_8px_24px_rgba(16,48,22,0.1)] border border-[#e6dec9] bg-white focus:outline-none focus:ring-2 focus:ring-[#124822]"
            >
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={item.image}
                  alt={item.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d3518]/85 via-[#0d3518]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <div>
                  <p className="text-white font-semibold text-sm">
                    {item.title}
                  </p>
                  <p className="text-[#eed58e] text-xs mt-0.5">
                    Click to view photo
                  </p>
                </div>
              </div>
            </button>
          </Reveal>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-xs p-4"
          onClick={() => setActivePhoto(null)}
        >
          <div
            className="relative max-w-3xl w-full rounded-2xl overflow-hidden bg-[#124822] shadow-2xl border border-[#eed58e]/30"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activePhoto.image}
              alt={activePhoto.alt}
              className="w-full max-h-[75vh] object-cover"
            />
            <div className="px-5 py-3.5 flex items-center justify-between text-white">
              <p className="font-serif font-semibold text-base sm:text-lg text-[#eed58e]">
                {activePhoto.title}
              </p>
              <button
                type="button"
                onClick={() => setActivePhoto(null)}
                className="px-3 py-1 rounded-full bg-white/15 hover:bg-white/25 text-xs font-medium transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
