"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { InteractivePromoBanner } from "./InteractivePromoBanner";

export interface HeroSectionProps {
  /** Path to the looping hero WebM video asset. Defaults to `/videos/hero-gaming-setup.webm`. */
  videoSrc?: string;
}

export function HeroSection({
  videoSrc = "/videos/hero-gaming-setup.webm",
}: HeroSectionProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || typeof window === "undefined") return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) {
      video.pause();
      return;
    }

    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        // Ignore browser autoplay policy rejections
      });
    }
  }, [videoSrc]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_310px] xl:grid-cols-[minmax(0,1fr)_340px] gap-4 lg:gap-5 items-stretch">
      {/* Main Hero Video Banner (Left ~74%) */}
      <section
        aria-label="Featured custom gaming PC banner"
        className="relative rounded-card overflow-hidden shadow-card bg-[#0f172a] min-h-[300px] sm:min-h-[380px] lg:min-h-[450px] flex items-center p-6 sm:p-10 lg:p-12 text-white"
      >
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center pointer-events-none select-none"
        >
          <source src={videoSrc} type="video/webm" />
        </video>

        {/* Deep Royal-Blue & Slate Gradient Scrim for Text Contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0f172a]/90 via-[#1e3a8a]/55 to-transparent pointer-events-none"
        />

        {/* Overlay Headline, Subtitle & Primary CTA */}
        <div className="relative z-10 max-w-md space-y-3.5">
          <span className="inline-block rounded-full bg-brand-orange/20 border border-brand-orange/50 px-3 py-1 text-[11px] font-bold text-orange-100 backdrop-blur-sm">
            Verified Compatibility Engine
          </span>
          <h2 className="text-2xl sm:text-4xl font-black leading-tight tracking-tight drop-shadow-sm">
            Build Your Next-Gen Custom Gaming Rig
          </h2>
          <p className="text-xs sm:text-sm text-slate-200/95 leading-relaxed drop-shadow-sm">
            Pair processors, motherboards, DDR5 memory, and high-wattage PSUs with
            real-time socket, clearance, and wattage checks.
          </p>
          <div className="pt-1">
            <Link
              href="/pc-builder"
              className="inline-flex items-center gap-2 rounded-control bg-brand-orange hover:bg-brand-orangeHover text-white text-xs sm:text-sm font-bold px-5 py-2.5 shadow-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f172a]"
            >
              <span>Build Your PC</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Right Column: 2 Stacked Promotional Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 lg:gap-5">
        <InteractivePromoBanner
          theme="blue"
          href="/category/laptop"
          imageSrc="/images/hero/promo-laptop-collection.webp"
          label="EXPLORE OUR COLLECTION"
          heading="Power Meets Portability"
          description="Discover laptops for work, study and gaming."
          ctaLabel="Shop Laptops"
        />

        <InteractivePromoBanner
          theme="orange"
          href="/category/gaming"
          imageSrc="/images/hero/promo-gaming-accessories.webp"
          label="LEVEL UP YOUR EXPERIENCE"
          heading="Upgrade Your Gaming Setup"
          description="Discover keyboards, mice, headsets and more."
          ctaLabel="Explore Gaming"
        />
      </div>
    </div>
  );
}
