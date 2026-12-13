"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import type { ProductImage } from "@/lib/cms/types";
import { isRenderableImageUrl } from "@/lib/cms/image-url";
import { SafeProductImage } from "@/components/catalog/SafeProductImage";

export interface ProductImageGalleryProps {
  images: readonly ProductImage[];
  productName: string;
  brand: string;
  categoryName: string;
  priority?: boolean;
  compact?: boolean;
}

function ProductGalleryFallback({
  brand,
  categoryName,
  compact = false,
}: {
  brand: string;
  categoryName: string;
  compact?: boolean;
}) {
  return (
    <div
      role="img"
      aria-label={`${brand} ${categoryName} product illustration`}
      className={`flex h-full w-full flex-col items-center justify-center rounded-md bg-gradient-to-b from-slate-50 to-slate-100 ${
        compact ? "p-4" : "p-6"
      }`}
    >
      <svg
        viewBox="0 0 180 130"
        className={
          compact
            ? "h-32 w-full max-w-[160px] drop-shadow-sm"
            : "h-44 w-full max-w-[200px] drop-shadow-sm"
        }
        aria-hidden="true"
        focusable="false"
      >
        <rect
          x="26"
          y="20"
          width="128"
          height="90"
          rx="10"
          fill="#1e293b"
          stroke="#334155"
          strokeWidth="2.5"
        />
        <rect
          x="40"
          y="34"
          width="100"
          height="62"
          rx="6"
          fill="#0f172a"
          stroke="#475569"
          strokeWidth="1.5"
        />
        <circle
          cx="90"
          cy="65"
          r="20"
          fill="#1E3A8A"
          stroke="#2563EB"
          strokeWidth="2"
        />
        <circle cx="90" cy="65" r="7" fill="#F97316" />
      </svg>
      <span
        className={`mt-2 rounded bg-white px-2.5 py-0.5 font-bold tracking-wider text-slate-600 shadow-sm ring-1 ring-slate-200 ${
          compact ? "text-[10px]" : "text-[11px]"
        }`}
      >
        {brand.toUpperCase()}
      </span>
    </div>
  );
}

/**
 * Interactive multi-image product gallery with thumbnail switcher,
 * prev/next arrow navigation, and fullscreen keyboard-accessible lightbox.
 */
export function ProductImageGallery({
  images,
  productName,
  brand,
  categoryName,
  priority = false,
  compact = false,
}: ProductImageGalleryProps) {
  const renderableImages = images.filter((img) => isRenderableImageUrl(img.url));
  const totalImages = renderableImages.length;

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const zoomTriggerRef = useRef<HTMLButtonElement | null>(null);
  const wasLightboxOpenRef = useRef(false);

  const safeIndex =
    totalImages > 0 ? Math.min(selectedIndex, totalImages - 1) : 0;
  const activeImage = renderableImages[safeIndex];
  const hasMultiple = totalImages > 1;

  const showPrev = useCallback(() => {
    if (totalImages <= 1) return;
    setSelectedIndex((prev) => (prev - 1 + totalImages) % totalImages);
  }, [totalImages]);

  const showNext = useCallback(() => {
    if (totalImages <= 1) return;
    setSelectedIndex((prev) => (prev + 1) % totalImages);
  }, [totalImages]);

  useEffect(() => {
    if (!lightboxOpen) {
      if (wasLightboxOpenRef.current) {
        wasLightboxOpenRef.current = false;
        zoomTriggerRef.current?.focus();
      }
      return;
    }

    wasLightboxOpenRef.current = true;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightboxOpen(false);
      } else if (event.key === "ArrowLeft") {
        showPrev();
      } else if (event.key === "ArrowRight") {
        showNext();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxOpen, showPrev, showNext]);

  const stageHeightClass = compact ? "h-56 p-3" : "h-72 p-4 sm:h-80";
  const thumbSizeClass = compact ? "h-12 w-12" : "h-14 w-14 sm:h-16 sm:w-16";

  return (
    <div className="space-y-2.5">
      {/* Primary Image Stage */}
      <div
        className={`group relative flex w-full items-center justify-center overflow-hidden rounded-card border border-brand-border/70 bg-brand-grayBg ${stageHeightClass}`}
      >
        {activeImage ? (
          <button
            ref={zoomTriggerRef}
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label={`Zoom ${activeImage.alt || productName} (image ${safeIndex + 1} of ${totalImages})`}
            className="relative h-full w-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
          >
            <SafeProductImage
              src={activeImage.url}
              alt={activeImage.alt || productName}
              sizes={compact ? "360px" : "(max-width: 1024px) 100vw, 40vw"}
              priority={priority}
              className={`object-contain ${compact ? "p-3" : "p-4"}`}
              fallback={
                <ProductGalleryFallback
                  brand={brand}
                  categoryName={categoryName}
                  compact={compact}
                />
              }
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-2 top-2 inline-flex items-center justify-center rounded-full border border-brand-border/80 bg-white/90 p-1.5 text-brand-textMuted opacity-80 shadow-sm transition-opacity group-hover:opacity-100"
            >
              <Maximize2 className="h-3.5 w-3.5" />
            </span>
          </button>
        ) : (
          <ProductGalleryFallback
            brand={brand}
            categoryName={categoryName}
            compact={compact}
          />
        )}

        {hasMultiple ? (
          <>
            <button
              type="button"
              onClick={showPrev}
              aria-label="Previous product image"
              className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full border border-brand-border bg-white/90 p-1.5 text-brand-textMain shadow-sm transition-colors hover:border-brand-blue hover:bg-brand-blue hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={showNext}
              aria-label="Next product image"
              className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full border border-brand-border bg-white/90 p-1.5 text-brand-textMain shadow-sm transition-colors hover:border-brand-blue hover:bg-brand-blue hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="pointer-events-none absolute bottom-2 right-2 rounded-full bg-brand-navy/75 px-2 py-0.5 text-[10px] font-semibold text-white tabular-nums">
              {safeIndex + 1} / {totalImages}
            </span>
          </>
        ) : null}
      </div>

      {/* Thumbnail Strip */}
      {hasMultiple ? (
        <div
          role="group"
          aria-label="Product image thumbnails"
          className="flex items-center gap-2 overflow-x-auto pb-1"
        >
          {renderableImages.map((img, idx) => {
            const isActive = idx === safeIndex;
            return (
              <button
                key={`${img.url}-${idx}`}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-label={`View image ${idx + 1} of ${totalImages}`}
                aria-pressed={isActive}
                className={`relative shrink-0 overflow-hidden rounded-control border bg-white p-1 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange ${thumbSizeClass} ${
                  isActive
                    ? "border-brand-orange ring-1 ring-brand-orange"
                    : "border-brand-border opacity-80 hover:border-brand-blue hover:opacity-100"
                }`}
              >
                <SafeProductImage
                  src={img.url}
                  alt={img.alt || `${productName} view ${idx + 1}`}
                  sizes="64px"
                  className="object-contain p-0.5"
                  fallback={
                    <span className="flex h-full w-full items-center justify-center text-[10px] font-semibold text-brand-textMuted">
                      {idx + 1}
                    </span>
                  }
                />
              </button>
            );
          })}
        </div>
      ) : null}

      {/* Fullscreen Lightbox Modal */}
      {lightboxOpen && activeImage ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${productName} image lightbox`}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-black/85 p-4 backdrop-blur-sm sm:p-6"
        >
          {/* Top Lightbox Header */}
          <div
            className="mx-auto flex w-full max-w-5xl items-center justify-between gap-3 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">
                {activeImage.alt || productName}
              </p>
              {hasMultiple ? (
                <p className="text-xs text-white/70 tabular-nums">
                  Image {safeIndex + 1} of {totalImages}
                </p>
              ) : null}
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close image viewer"
              className="rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-brand-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Center Zoomed Stage */}
          <div
            className="relative mx-auto my-4 flex h-[65vh] w-full max-w-4xl items-center justify-center rounded-card bg-white p-4 shadow-2xl sm:h-[72vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-full w-full">
              <SafeProductImage
                src={activeImage.url}
                alt={activeImage.alt || productName}
                sizes="90vw"
                priority
                className="object-contain p-2"
                fallback={
                  <ProductGalleryFallback
                    brand={brand}
                    categoryName={categoryName}
                  />
                }
              />
            </div>

            {hasMultiple ? (
              <>
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous image in viewer"
                  className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-brand-border bg-white/95 p-2 text-brand-textMain shadow-md transition-colors hover:border-brand-blue hover:bg-brand-blue hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next image in viewer"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-brand-border bg-white/95 p-2 text-brand-textMain shadow-md transition-colors hover:border-brand-blue hover:bg-brand-blue hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </>
            ) : null}
          </div>

          {/* Bottom Lightbox Thumbnails */}
          {hasMultiple ? (
            <div
              className="mx-auto flex max-w-full items-center justify-center gap-2 overflow-x-auto pb-1"
              onClick={(e) => e.stopPropagation()}
            >
              {renderableImages.map((img, idx) => {
                const isActive = idx === safeIndex;
                return (
                  <button
                    key={`lb-${img.url}-${idx}`}
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    aria-label={`View image ${idx + 1} in lightbox`}
                    aria-pressed={isActive}
                    className={`relative h-14 w-14 shrink-0 overflow-hidden rounded-control border bg-white p-1 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange ${
                      isActive
                        ? "border-brand-orange ring-2 ring-brand-orange"
                        : "border-white/30 opacity-75 hover:opacity-100"
                    }`}
                  >
                    <SafeProductImage
                      src={img.url}
                      alt={img.alt || `${productName} view ${idx + 1}`}
                      sizes="56px"
                      className="object-contain p-0.5"
                      fallback={
                        <span className="flex h-full w-full items-center justify-center text-xs font-bold text-slate-600">
                          {idx + 1}
                        </span>
                      }
                    />
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="h-2" />
          )}
        </div>
      ) : null}
    </div>
  );
}
