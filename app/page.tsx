import React from "react";
import { getCmsAdapter } from "@/lib/cms";
import { HeroSection } from "@/components/home/HeroSection";
import { AnnouncementBar } from "@/components/home/AnnouncementBar";
import { QuickServiceBar } from "@/components/home/QuickServiceBar";
import { FeaturedCategories } from "@/components/home/FeaturedCategories";
import { StoreLocatorBanner } from "@/components/home/StoreLocatorBanner";
import { FlashSaleSection } from "@/components/home/FlashSaleSection";
import { MegaDealSection } from "@/components/home/MegaDealSection";
import { EditorialSeoSection } from "@/components/home/EditorialSeoSection";

const DEFAULT_MEGA_DEAL_END_ISO = "2026-12-15T23:59:59+06:00";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const megaDealTargetIso =
    process.env.NEXT_PUBLIC_MEGA_DEAL_END_ISO?.trim() ||
    DEFAULT_MEGA_DEAL_END_ISO;
  const adapter = getCmsAdapter();
  const [featuredPool, flashDeals, allProducts] = await Promise.all([
    adapter.getFeaturedProducts(12),
    adapter.getFlashDeals(),
    adapter.getAllProducts(),
  ]);

  // Band 1 — Featured Products (4 items): prioritize featured items, falling back to allProducts.
  const featuredProducts: typeof allProducts = [];
  const seenFeatured = new Set<string>();
  for (const item of [...featuredPool, ...allProducts]) {
    if (!seenFeatured.has(item.id) && featuredProducts.length < 4) {
      featuredProducts.push(item);
      seenFeatured.add(item.id);
    }
  }

  // Band 2 — New Arrival (4 items): newest-first by createdAt (falling back to reverse catalog order),
  // excluding IDs already shown in Band 1.
  const indexedNewArrivalPool = allProducts
    .map((product, index) => {
      const parsed = product.createdAt ? Date.parse(product.createdAt) : Number.NaN;
      return {
        product,
        index,
        timestamp: Number.isFinite(parsed) ? parsed : -Infinity,
      };
    })
    .filter(({ product }) => !seenFeatured.has(product.id))
    .sort((a, b) => {
      if (a.timestamp !== b.timestamp) {
        return b.timestamp - a.timestamp;
      }
      return b.index - a.index;
    });

  const newArrivalProducts: typeof allProducts = [];
  const seenNewArrival = new Set<string>();
  for (const { product } of indexedNewArrivalPool) {
    if (!seenNewArrival.has(product.id) && newArrivalProducts.length < 4) {
      newArrivalProducts.push(product);
      seenNewArrival.add(product.id);
    }
  }

  // Band 3 — Sale Offer (15 items, 3 full 5-col rows): prioritize flash deals & discounted items,
  // excluding IDs already shown in Bands 1–2, falling back to remaining catalog items.
  const usedInUpperBands = new Set([...seenFeatured, ...seenNewArrival]);
  const discountedProducts = allProducts.filter(
    (p) =>
      typeof p.price === "number" &&
      typeof p.salePrice === "number" &&
      p.salePrice < p.price
  );
  const saleOfferPool = [
    ...flashDeals.filter((item) => !usedInUpperBands.has(item.id)),
    ...discountedProducts.filter((item) => !usedInUpperBands.has(item.id)),
    ...allProducts.filter((item) => !usedInUpperBands.has(item.id)),
  ];
  const seenSaleOffer = new Set<string>();
  const saleOfferProducts: typeof allProducts = [];
  for (const item of saleOfferPool) {
    if (!seenSaleOffer.has(item.id) && saleOfferProducts.length < 15) {
      saleOfferProducts.push(item);
      seenSaleOffer.add(item.id);
    }
  }

  return (
    <div className="space-y-9">
      {/* Exactly ONE h1 on the page */}
      <h1 className="sr-only">
        City Computer Nabinagar - Leading Computer, Laptop &amp; Electronics Retail &amp; Online Shop in Bangladesh
      </h1>

      {/* Hero Grid, Announcement Bar & Quick Service Cards */}
      <div className="space-y-5">
        <HeroSection />
        <AnnouncementBar />
        <QuickServiceBar />
      </div>

      {/* Featured Category Grid & Store Locator Banner */}
      <div className="space-y-8">
        <FeaturedCategories />
        <StoreLocatorBanner />
      </div>

      {/* Band 1: Featured Products */}
      <FlashSaleSection
        title="Featured Products"
        subtitle="Handpicked Top-Rated PC Components & Hardware"
        showAllHref="/category/component"
        products={featuredProducts}
        posterVariant="blue"
        posterTitle="Featured Products"
        posterSubtitle="Top-Rated Genuine Tech & Hardware"
        posterBadge="FEATURED PICKS"
      />

      {/* Band 2: New Arrival */}
      <FlashSaleSection
        title="New Arrival"
        subtitle="Just Landed — Latest Tech, Peripherals & Upgrades"
        showAllHref="/category/gaming"
        products={newArrivalProducts}
        posterVariant="orange"
        posterTitle="Explore New Gear"
        posterSubtitle="Freshly Stocked PC Gear & Upgrades"
        posterBadge="NEW ARRIVAL"
      />

      {/* Band 3: Sale Offer */}
      <MegaDealSection
        title="Sale Offer"
        subtitle="Enjoy Exciting Discounts on Your Desired Products!"
        products={saleOfferProducts}
        targetDateIso={megaDealTargetIso}
        showAllHref="/category/component"
        showAllLabel="Show all"
      />

      {/* Editorial SEO Intro, Body & Closing Sections */}
      <EditorialSeoSection includeMiddleSections includeClosingSection />
    </div>
  );
}
