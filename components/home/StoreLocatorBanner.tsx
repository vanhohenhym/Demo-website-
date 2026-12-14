import React from "react";
import Link from "next/link";
import { Search } from "lucide-react";

export interface StoreLocatorBannerProps {
  heading?: string;
  subtitle?: string;
  ctaLabel?: string;
  href?: string;
}

export function StoreLocatorBanner({
  heading = "Visit City Computer Nabinagar",
  subtitle = "Find our showroom on Google Maps & get your desired IT products!",
  ctaLabel = "Find Our Store",
  href = "https://share.google/lW1dRTzl4SEHZahKz",
}: StoreLocatorBannerProps) {
  const isExternal = /^https?:\/\//i.test(href);
  const ctaClassName =
    "inline-flex items-center justify-center gap-2.5 rounded-full bg-brand-orange hover:bg-brand-orangeHover text-white text-sm font-bold px-7 py-3 shadow-md transition-colors whitespace-nowrap flex-shrink-0 focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2";

  return (
    <section className="w-full rounded-xl overflow-hidden bg-gradient-to-r from-brand-blue via-brand-blueDark to-brand-navy text-white shadow-card">
      <div className="px-6 sm:px-9 py-6 sm:py-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
        <div className="flex items-center gap-4">
          <svg
            viewBox="0 0 36 36"
            className="h-9 w-9 sm:h-10 sm:w-10 flex-shrink-0 text-white"
            fill="currentColor"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M18 3C11.37 3 6 8.37 6 15c0 8.5 10.65 17.13 11.11 17.5a1.42 1.42 0 0 0 1.78 0C19.35 32.13 30 23.5 30 15c0-6.63-5.37-12-12-12zm0 16.5a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9z" />
          </svg>

          <div>
            <h2 className="text-xl sm:text-2xl font-bold leading-tight tracking-tight text-white drop-shadow-sm">
              {heading}
            </h2>
            <p className="text-xs sm:text-sm text-blue-50 mt-1">
              {subtitle}
            </p>
          </div>
        </div>

        {isExternal ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={ctaClassName}
          >
            <span>{ctaLabel}</span>
            <Search className="h-4 w-4" strokeWidth={2.4} aria-hidden="true" />
          </a>
        ) : (
          <Link href={href} className={ctaClassName}>
            <span>{ctaLabel}</span>
            <Search className="h-4 w-4" strokeWidth={2.4} aria-hidden="true" />
          </Link>
        )}
      </div>
    </section>
  );
}
