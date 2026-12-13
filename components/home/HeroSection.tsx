"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, MousePointerClick } from "lucide-react";

export interface HeroSectionProps {
  /** Path to the looping hero WebM video asset. Defaults to `/videos/hero-gaming-setup.webm`. */
  videoSrc?: string;
}

function PromoFeedbackArt() {
  return (
    <svg
      viewBox="0 0 340 220"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full pointer-events-none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id="fb-glow" cx="50%" cy="45%" r="65%">
          <stop offset="0%" stopColor="#0a66e0" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#001b54" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="340" height="220" fill="url(#fb-glow)" />
      <g fill="#38bdf8" opacity="0.32">
        <polygon points="36,158 46,138 56,158 76,168 56,178 46,198 36,178 16,168" />
        <polygon points="282,118 289,104 296,118 310,125 296,132 289,146 282,132 268,125" />
      </g>
      <circle cx="298" cy="42" r="42" fill="#38bdf8" opacity="0.08" />
      <circle cx="38" cy="36" r="32" fill="#60a5fa" opacity="0.08" />
    </svg>
  );
}

function LaptopGiftCollageSvg() {
  return (
    <svg
      viewBox="0 0 118 58"
      className="h-12 w-auto flex-shrink-0"
      aria-hidden="true"
      focusable="false"
    >
      <rect
        x="44"
        y="8"
        width="52"
        height="33"
        rx="3"
        fill="#0f172a"
        stroke="#334155"
        strokeWidth="1.5"
      />
      <rect x="47" y="11" width="46" height="27" rx="1.5" fill="#1d4ed8" />
      <path d="M 47 38 L 93 11 L 93 38 Z" fill="#38bdf8" opacity="0.35" />
      <path d="M 36 42 L 104 42 L 100 46 L 40 46 Z" fill="#475569" />

      <rect x="6" y="14" width="26" height="34" rx="5" fill="#1e293b" />
      <rect x="10" y="20" width="18" height="11" rx="2" fill="#334155" />
      <line
        x1="12"
        y1="24"
        x2="26"
        y2="24"
        stroke="#f97316"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      <rect
        x="94"
        y="22"
        width="16"
        height="20"
        rx="4"
        fill="#0f172a"
        stroke="#f59e0b"
        strokeWidth="1.4"
      />
      <circle cx="102" cy="32" r="4" fill="#38bdf8" opacity="0.85" />

      <rect
        x="26"
        y="34"
        width="13"
        height="18"
        rx="6.5"
        fill="#f8fafc"
        stroke="#cbd5e1"
        strokeWidth="1.2"
      />
      <line
        x1="32.5"
        y1="37"
        x2="32.5"
        y2="42"
        stroke="#ef4a23"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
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
        className="relative rounded-card overflow-hidden shadow-card bg-[#070e1c] min-h-[300px] sm:min-h-[380px] lg:min-h-[450px] flex items-center p-6 sm:p-10 lg:p-12 text-white"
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

        {/* Subtle Dark Gradient Scrim for Text Contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#070e1c]/90 via-[#070e1c]/58 to-[#070e1c]/15 pointer-events-none"
        />

        {/* Overlay Headline, Subtitle & Primary CTA */}
        <div className="relative z-10 max-w-md space-y-3.5">
          <span className="inline-block rounded-full bg-brand-orange/20 border border-brand-orange/45 px-3 py-1 text-[11px] font-bold text-orange-200 backdrop-blur-sm">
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
              className="inline-flex items-center gap-2 rounded-control bg-brand-orange hover:bg-brand-orangeHover text-white text-xs sm:text-sm font-bold px-5 py-2.5 shadow-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#070e1c]"
            >
              <span>Build Your PC</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Right Column: 2 Stacked Promotional Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 lg:gap-5">
        {/* Top Promo Card: Customer Feedback / Opinion & Complain */}
        <Link
          href="/contact"
          className="relative overflow-hidden rounded-card bg-gradient-to-br from-brand-promoBlueFrom via-[#003494] to-brand-promoBlueTo text-white p-6 flex flex-col items-center justify-center text-center shadow-card hover:shadow-cardHover transition-shadow group min-h-[210px]"
        >
          <PromoFeedbackArt />
          <div className="relative z-10 flex flex-col items-center">
            <span className="text-xs font-medium text-sky-200 tracking-wide">
              About Star Tech
            </span>
            <h2 className="mt-1.5 text-2xl font-extrabold leading-tight tracking-tight text-white">
              Feedback or
              <br />
              Complaint
            </h2>
            <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-brand-amber to-brand-amberWarm group-hover:from-brand-amber group-hover:to-brand-orange px-5 py-2 text-xs font-bold text-white shadow-md transition-all">
              <span>Share Here</span>
              <MousePointerClick className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </div>
        </Link>

        {/* Bottom Promo Card: Laptop Mela / Festival */}
        <Link
          href="/category/laptop"
          className="relative overflow-hidden rounded-card bg-gradient-to-br from-brand-promoRedFrom via-[#dc2e14] to-brand-promoRedTo text-white pt-5 px-4 pb-4 flex flex-col items-center justify-between text-center shadow-card hover:shadow-cardHover transition-shadow group min-h-[210px]"
        >
          <svg
            viewBox="0 0 340 220"
            preserveAspectRatio="xMidYMid slice"
            className="absolute inset-0 h-full w-full pointer-events-none"
            aria-hidden="true"
            focusable="false"
          >
            <g fill="#fbbf24" opacity="0.16">
              <polygon points="170,70 60,0 110,0" />
              <polygon points="170,70 230,0 280,0" />
              <polygon points="170,70 0,70 0,115" />
              <polygon points="170,70 340,65 340,110" />
            </g>
            <g fill="#fde68a" opacity="0.45">
              <polygon points="48,34 55,44 43,46" />
              <polygon points="292,28 300,38 286,40" />
              <circle cx="72" cy="72" r="2.5" />
              <circle cx="272" cy="76" r="2.5" />
            </g>
          </svg>

          <div className="relative z-10 flex flex-col items-center">
            <h2 className="text-[26px] font-black italic leading-[1.02] tracking-tight text-amber-50 drop-shadow">
              Laptop
              <span className="block text-amber-200">Mela</span>
            </h2>
            <p className="mt-1.5 text-[11px] font-medium text-amber-100">
              Exclusive offers on selected laptops
            </p>
          </div>

          <div className="relative z-10 mt-3 w-full rounded-control bg-white px-3 py-2.5 flex items-center justify-between gap-2 text-left shadow-sm group-hover:scale-[1.01] transition-transform">
            <div>
              <p className="text-xs font-extrabold text-brand-navy leading-tight">
                Exciting Tech
                <br />
                Gifts Included
              </p>
              <p className="text-[9px] text-brand-textMuted mt-0.5">
                *Terms apply
              </p>
            </div>
            <LaptopGiftCollageSvg />
          </div>
        </Link>
      </div>
    </div>
  );
}
