"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export type PromoBannerTheme = "blue" | "orange";

export interface InteractivePromoBannerProps {
  /** Destination route when clicking anywhere on the banner card. */
  href: string;
  /** Visual accent theme (`blue` = #2460E8, `orange` = #FF7900). */
  theme: PromoBannerTheme;
  /** Path to the promo artwork under `/images/hero/`. */
  imageSrc: string;
  /** Uppercase eyebrow label displayed above the heading. */
  label: string;
  /** Primary promotional headline. */
  heading: string;
  /** Concise supporting copy. */
  description: string;
  /** Call-to-action pill label. */
  ctaLabel: string;
}

const MAX_TILT_DEG = 3.5;
const MAX_PARALLAX_PX = 8;

const THEME_STYLES: Record<
  PromoBannerTheme,
  {
    baseBg: string;
    scrimGradient: string;
    hoverTint: string;
    spotlight: string;
    hoverShadow: string;
    labelClass: string;
    ctaClass: string;
    focusRingClass: string;
    borderHoverClass: string;
  }
> = {
  blue: {
    baseBg: "bg-[#0d1b3e]",
    scrimGradient:
      "linear-gradient(100deg, rgba(10, 22, 54, 0.94) 0%, rgba(16, 39, 98, 0.84) 48%, rgba(36, 96, 232, 0.30) 78%, rgba(36, 96, 232, 0.06) 100%)",
    hoverTint:
      "linear-gradient(135deg, rgba(36, 96, 232, 0.24) 0%, rgba(36, 96, 232, 0.06) 55%, rgba(96, 165, 250, 0.18) 100%)",
    spotlight:
      "radial-gradient(240px circle at var(--mx, 50%) var(--my, 50%), rgba(36, 96, 232, 0.45), rgba(96, 165, 250, 0.14) 45%, transparent 72%)",
    hoverShadow:
      "0 18px 36px -10px rgba(36, 96, 232, 0.38), 0 6px 16px -6px rgba(15, 23, 42, 0.28)",
    labelClass: "text-blue-200",
    ctaClass:
      "bg-[#2460E8] border-white/25 text-white shadow-[0_4px_14px_rgba(36,96,232,0.4)] group-hover:bg-[#1d4ed8] group-hover:shadow-[0_6px_20px_rgba(36,96,232,0.55)]",
    focusRingClass: "focus-visible:ring-[#2460E8]",
    borderHoverClass: "border-white/10 hover:border-blue-400/40",
  },
  orange: {
    baseBg: "bg-[#1e1008]",
    scrimGradient:
      "linear-gradient(100deg, rgba(24, 12, 6, 0.94) 0%, rgba(62, 26, 8, 0.84) 48%, rgba(255, 121, 0, 0.30) 78%, rgba(255, 121, 0, 0.06) 100%)",
    hoverTint:
      "linear-gradient(135deg, rgba(255, 121, 0, 0.24) 0%, rgba(255, 121, 0, 0.06) 55%, rgba(251, 146, 60, 0.18) 100%)",
    spotlight:
      "radial-gradient(240px circle at var(--mx, 50%) var(--my, 50%), rgba(255, 121, 0, 0.45), rgba(251, 146, 60, 0.14) 45%, transparent 72%)",
    hoverShadow:
      "0 18px 36px -10px rgba(255, 121, 0, 0.38), 0 6px 16px -6px rgba(15, 23, 42, 0.28)",
    labelClass: "text-orange-200",
    ctaClass:
      "bg-[#FF7900] border-white/25 text-white shadow-[0_4px_14px_rgba(255,121,0,0.4)] group-hover:bg-[#e56d00] group-hover:shadow-[0_6px_20px_rgba(255,121,0,0.55)]",
    focusRingClass: "focus-visible:ring-[#FF7900]",
    borderHoverClass: "border-white/10 hover:border-orange-400/40",
  },
};

export function InteractivePromoBanner({
  href,
  theme,
  imageSrc,
  label,
  heading,
  description,
  ctaLabel,
}: InteractivePromoBannerProps) {
  const cardRef = useRef<HTMLAnchorElement | null>(null);
  const artRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const pointerPosRef = useRef<{ x: number; y: number; width: number; height: number } | null>(
    null
  );

  const [interactiveEnabled, setInteractiveEnabled] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const styles = THEME_STYLES[theme];

  const resetTransforms = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    pointerPosRef.current = null;

    const card = cardRef.current;
    if (card) {
      card.style.transform = "";
      card.style.boxShadow = "";
      card.style.removeProperty("--mx");
      card.style.removeProperty("--my");
    }

    const art = artRef.current;
    if (art) {
      art.style.transform = "";
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");

    const updateCapability = () => {
      const enabled = !reducedMotionQuery.matches && finePointerQuery.matches;
      setInteractiveEnabled(enabled);
      if (!enabled) {
        setIsHovered(false);
        resetTransforms();
      }
    };

    updateCapability();

    reducedMotionQuery.addEventListener?.("change", updateCapability);
    finePointerQuery.addEventListener?.("change", updateCapability);

    return () => {
      reducedMotionQuery.removeEventListener?.("change", updateCapability);
      finePointerQuery.removeEventListener?.("change", updateCapability);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [resetTransforms]);

  const flushFrame = useCallback(() => {
    rafRef.current = null;
    const card = cardRef.current;
    const pos = pointerPosRef.current;
    if (!card || !pos) return;

    const normX = Math.max(-1, Math.min(1, (pos.x / pos.width) * 2 - 1));
    const normY = Math.max(-1, Math.min(1, (pos.y / pos.height) * 2 - 1));

    const rotateY = Number((normX * MAX_TILT_DEG).toFixed(2));
    const rotateX = Number((-normY * MAX_TILT_DEG).toFixed(2));
    const parallaxX = Number((-normX * MAX_PARALLAX_PX).toFixed(2));
    const parallaxY = Number((-normY * MAX_PARALLAX_PX).toFixed(2));

    card.style.setProperty("--mx", `${pos.x.toFixed(1)}px`);
    card.style.setProperty("--my", `${pos.y.toFixed(1)}px`);
    card.style.transform = `perspective(900px) translateY(-6px) scale(1.02) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    card.style.boxShadow = styles.hoverShadow;

    const art = artRef.current;
    if (art) {
      art.style.transform = `translate3d(${parallaxX}px, ${parallaxY}px, 0) scale(1.1)`;
    }
  }, [styles.hoverShadow]);

  const handleMouseEnter = useCallback(
    (event: React.MouseEvent<HTMLAnchorElement>) => {
      if (!interactiveEnabled) return;
      const card = cardRef.current;
      if (!card) return;

      const rect = card.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      setIsHovered(true);
      pointerPosRef.current = {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
        width: rect.width,
        height: rect.height,
      };

      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(flushFrame);
      }
    },
    [interactiveEnabled, flushFrame]
  );

  const handleMouseMove = useCallback(
    (event: React.MouseEvent<HTMLAnchorElement>) => {
      if (!interactiveEnabled) return;
      const card = cardRef.current;
      if (!card) return;

      const rect = card.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      pointerPosRef.current = {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
        width: rect.width,
        height: rect.height,
      };

      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(flushFrame);
      }
    },
    [interactiveEnabled, flushFrame]
  );

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
    resetTransforms();
  }, [resetTransforms]);

  return (
    <Link
      ref={cardRef}
      href={href}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-promo-theme={theme}
      style={{
        transition:
          "transform 400ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 400ms cubic-bezier(0.22, 1, 0.36, 1), border-color 400ms cubic-bezier(0.22, 1, 0.36, 1)",
        willChange: interactiveEnabled ? "transform" : undefined,
      }}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-card border ${styles.baseBg} ${styles.borderHoverClass} p-5 text-white shadow-card min-h-[210px] focus-visible:outline-none focus-visible:ring-2 ${styles.focusRingClass} focus-visible:ring-offset-2 focus-visible:ring-offset-brand-grayBg`}
    >
      {/* Background Artwork Layer: outer parallax+zoom wrapper + inner ambient float */}
      <div
        ref={artRef}
        aria-hidden="true"
        style={{
          transition: "transform 400ms cubic-bezier(0.22, 1, 0.36, 1)",
          willChange: interactiveEnabled ? "transform" : undefined,
        }}
        className="pointer-events-none absolute inset-0"
      >
        <div
          className="promo-banner-float relative h-full w-full"
          data-paused={isHovered ? "true" : "false"}
        >
          <Image
            src={imageSrc}
            alt=""
            fill
            unoptimized
            sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 340px"
            className="object-cover object-right select-none"
          />
        </div>
      </div>

      {/* Left Dark Contrast Scrim */}
      <div
        aria-hidden="true"
        style={{ background: styles.scrimGradient }}
        className="pointer-events-none absolute inset-0"
      />

      {/* Subtle Hover Gradient Transition Layer */}
      <div
        aria-hidden="true"
        style={{
          background: styles.hoverTint,
          transition: "opacity 400ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        className={`pointer-events-none absolute inset-0 ${
          interactiveEnabled && isHovered ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Cursor-Following Radial Spotlight Overlay (desktop fine pointer + motion-safe only) */}
      {interactiveEnabled && (
        <div
          aria-hidden="true"
          style={{
            background: styles.spotlight,
            transition: "opacity 400ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
          className={`pointer-events-none absolute inset-0 ${
            isHovered ? "opacity-100" : "opacity-0"
          }`}
        />
      )}

      {/* Foreground Content */}
      <div className="relative z-10 flex h-full max-w-[74%] flex-col justify-between gap-3">
        <div>
          <span
            className={`inline-block text-[10px] font-bold uppercase tracking-[0.12em] ${styles.labelClass}`}
          >
            {label}
          </span>
          <h2 className="mt-1 text-xl font-extrabold leading-tight tracking-tight text-white drop-shadow-sm transition-transform duration-300 ease-out motion-safe:group-hover:-translate-y-0.5">
            {heading}
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-100/90 drop-shadow-sm">
            {description}
          </p>
        </div>

        <div className="pt-1">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-bold transition-all duration-300 ease-out ${styles.ctaClass}`}
          >
            <span>{ctaLabel}</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-300 ease-out motion-safe:group-hover:translate-x-1"
              aria-hidden="true"
            />
          </span>
        </div>
      </div>
    </Link>
  );
}
