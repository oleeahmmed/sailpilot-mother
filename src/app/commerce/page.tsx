import type { Metadata, Viewport } from "next";
import { CommerceClose } from "@/components/commerce/CommerceClose";
import { CommerceHero } from "@/components/commerce/CommerceHero";
import { GrowShelf } from "@/components/commerce/GrowShelf";
import { LaunchForm } from "@/components/commerce/LaunchForm";
import { OrderJourney } from "@/components/commerce/OrderJourney";
import { PointOfSale } from "@/components/commerce/PointOfSale";
import { StockSection } from "@/components/commerce/StockSection";
import { TeamSection } from "@/components/commerce/TeamSection";
import { ThemeStudio } from "@/components/commerce/ThemeStudio";
import { FeatureIndex } from "@/components/ui/FeatureIndex";
import { COMMERCE_FEATURES } from "@/components/commerce/features";
import "@/styles/commerce.css";

export const metadata: Metadata = {
  title: {
    absolute:
      "Sailpilot Commerce — online store and point of sale for Bangladeshi merchants",
  },
  description:
    "A themeable online store with point of sale, orders, courier posting, stock, marketing and staff controls in one admin.",
};
export const viewport: Viewport = { themeColor: "#0a2150" };

export default function CommercePage() {
  return (
    <main id="main">
      <CommerceHero />
      <ThemeStudio />
      <OrderJourney />
      <PointOfSale />
      <StockSection />
      <GrowShelf />
      <TeamSection />
      <LaunchForm />
      <FeatureIndex
        id="allTitle"
        title="Everything in Commerce"
        groups={COMMERCE_FEATURES}
      />
      <CommerceClose />
    </main>
  );
}
