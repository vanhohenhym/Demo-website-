import React from "react";
import type { Metadata } from "next";
import { Mail, Phone, MapPin, Clock, Building2 } from "lucide-react";
import { constructMetadata } from "@/lib/seo/metadata";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = constructMetadata({
  title: "Contact Us",
  description:
    "Contact City Computer Nabinagar customer care for product inquiries, warranty support, store location, and custom PC consultation.",
  path: "/contact",
  canonicalPath: "/contact",
});

interface BranchLocation {
  name: string;
  city: string;
  address: string;
  hours: string;
  services: string;
  mapUrl?: string;
}

const BRANCH_LOCATIONS: readonly BranchLocation[] = [
  {
    name: "City Computer Nabinagar — Main Showroom",
    city: "Nabinagar, Savar",
    address: "Nabinagar, Savar, Dhaka, Bangladesh",
    hours: "Sat – Thu: 9:00 AM – 8:00 PM",
    services: "Sales, Custom PC Assembly, Upgrades & Official Warranty Support",
    mapUrl: "https://share.google/lW1dRTzl4SEHZahKz",
  },
] as const;

export default function ContactPage() {
  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: "Contact Us" }]} />

      <div className="bg-white p-6 rounded-lg border border-brand-border shadow-card">
        {/* Exactly ONE h1 */}
        <h1 className="text-2xl font-bold text-brand-textMain">Contact Us</h1>
        <p className="text-xs text-brand-textMuted mt-1">
          Have a question about a product, warranty, or order? Reach out to our customer care team.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Contact Information Cards */}
        <div className="space-y-4">
          <div className="bg-white p-5 rounded-lg border border-brand-border shadow-card text-xs space-y-2">
            <div className="h-9 w-9 rounded-full bg-brand-orange/10 text-brand-orange flex items-center justify-center">
              <Phone className="h-4 w-4" aria-hidden="true" />
            </div>
            <h2 className="font-bold text-sm text-brand-textMain">Call Center</h2>
            <p className="text-brand-textMuted">
              Hotline:{" "}
              <a
                href="tel:+8801818149011"
                className="font-semibold text-brand-orange hover:underline tabular-nums"
              >
                01818-149011
              </a>
            </p>
            <p className="text-brand-textMuted">Hours: 9 AM - 8 PM</p>
          </div>

          <div className="bg-white p-5 rounded-lg border border-brand-border shadow-card text-xs space-y-2">
            <div className="h-9 w-9 rounded-full bg-brand-blue/10 text-brand-blue flex items-center justify-center">
              <Mail className="h-4 w-4" aria-hidden="true" />
            </div>
            <h2 className="font-bold text-sm text-brand-textMain">Customer Support</h2>
            <p className="text-brand-textMuted">City Computer Nabinagar</p>
            <p className="text-brand-textMuted">Response time: within 24 hours</p>
          </div>

          <div className="bg-white p-5 rounded-lg border border-brand-border shadow-card text-xs space-y-2">
            <div className="h-9 w-9 rounded-full bg-brand-navy/10 text-brand-navy flex items-center justify-center">
              <MapPin className="h-4 w-4" aria-hidden="true" />
            </div>
            <h2 className="font-bold text-sm text-brand-textMain">Store Location</h2>
            <p className="text-brand-textMuted leading-relaxed">
              City Computer Nabinagar — Nabinagar, Savar, Dhaka, Bangladesh
            </p>
            <a
              href="https://share.google/lW1dRTzl4SEHZahKz"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center font-semibold text-brand-blue hover:text-brand-orange hover:underline"
            >
              Open in Google Maps →
            </a>
          </div>
        </div>

        {/* Contact Form with Zod validation and honeypot */}
        <ContactForm />
      </div>

      {/* Our Branch Locations Directory */}
      <section
        aria-labelledby="branch-locations-heading"
        className="bg-white p-6 rounded-lg border border-brand-border shadow-card space-y-4"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-brand-border pb-3">
          <div>
            <h2
              id="branch-locations-heading"
              className="text-base font-bold text-brand-textMain flex items-center gap-2"
            >
              <Building2 className="h-4 w-4 text-brand-blue" aria-hidden="true" />
              <span>Our Branch Locations</span>
            </h2>
            <p className="text-xs text-brand-textMuted mt-0.5">
              Visit any showroom for in-person pickup, PC build assembly, or warranty assistance.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {BRANCH_LOCATIONS.map((branch) => (
            <article
              key={branch.name}
              className="rounded-card border border-brand-border bg-brand-grayBg/40 p-4 text-xs space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-bold text-sm text-brand-textMain">{branch.name}</h3>
                <span className="rounded-control bg-white border border-brand-border px-2 py-0.5 text-[10px] font-semibold text-brand-blue">
                  {branch.city}
                </span>
              </div>
              <p className="text-brand-textMuted leading-relaxed flex items-start gap-1.5">
                <MapPin className="h-3.5 w-3.5 mt-0.5 flex-shrink-0 text-brand-orange" aria-hidden="true" />
                <span>{branch.address}</span>
              </p>
              <p className="text-brand-textMuted flex items-start gap-1.5">
                <Clock className="h-3.5 w-3.5 mt-0.5 flex-shrink-0 text-brand-blue" aria-hidden="true" />
                <span>{branch.hours}</span>
              </p>
              <p className="text-[11px] font-medium text-brand-textMain pt-1 border-t border-brand-border/70">
                {branch.services}
              </p>
              {branch.mapUrl ? (
                <a
                  href={branch.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center font-semibold text-brand-orange hover:underline"
                >
                  Open Store on Google Maps →
                </a>
              ) : null}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
