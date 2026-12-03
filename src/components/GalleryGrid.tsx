"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { GALLERY_ITEMS, GalleryItem } from "@/data/store";
import { Reveal } from "./Reveal";

export function GalleryGrid() {
  const [activePhoto, setActivePhoto] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (!activePhoto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActivePhoto(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activePhoto]);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {GALLERY_ITEMS.map((item, idx) => (
          <Reveal key={item.id} delayMs={idx * 90}>
            <button
              type="button"
              onClick={() => setActivePhoto(item)}
              className="group relative w-full text-left rounded-2xl overflow-hidden shadow-[0_8px_24px_rgba(8,43,27,0.09)] border border-[#e5dfd0] bg-white focus:outline-none focus:ring-2 focus:ring-[#0a3622]"
            >
              <div className="aspect-[16/10] w-full overflow-hidden relative">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#082b1b]/88 via-[#0a3622]/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <div>
                  <p className="text-white font-semibold text-sm">
                    {item.title}
                  </p>
                  <p className="text-[#e5ca7b] text-xs mt-0.5">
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
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-xs p-4"
          onClick={() => setActivePhoto(null)}
        >
          <div
            className="relative max-w-3xl w-full rounded-2xl overflow-hidden bg-[#0a3622] shadow-2xl border border-[#e5ca7b]/35"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full aspect-[16/10] max-h-[75vh]">
              <Image
                src={activePhoto.image}
                alt={activePhoto.alt}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover"
              />
            </div>
            <div className="px-5 py-3.5 flex items-center justify-between text-white">
              <p className="font-serif font-semibold text-base sm:text-lg text-[#e5ca7b]">
                {activePhoto.title}
              </p>
              <button
                type="button"
                onClick={() => setActivePhoto(null)}
                className="min-h-[40px] px-4 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-xs font-medium transition-colors"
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
