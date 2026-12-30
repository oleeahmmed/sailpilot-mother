import type { Metadata, Viewport } from "next";
import { Compare } from "@/components/home/Compare";
import { CommerceTeaser } from "@/components/home/CommerceTeaser";
import { HomeClose } from "@/components/home/HomeClose";
import { HomeHero } from "@/components/home/HomeHero";
import { SoftbillTeaser } from "@/components/home/SoftbillTeaser";
import { Voyage } from "@/components/home/Voyage";
import "@/styles/home.css";

export const metadata: Metadata = {
  title: { absolute: "Sailpilot — online store, point of sale and billing for shops in Bangladesh" },
  description: "Sailpilot makes two products: Commerce, an online store with a point of sale, and SoftBill, billing and accounts that keep working offline.",
};
export const viewport: Viewport = { themeColor: "#eef2ef" };

export default function HomePage() {
  return (
    <main id="main">
      <HomeHero />
      <Voyage />
      <CommerceTeaser />
      <SoftbillTeaser />
      <Compare />
      <HomeClose />
    </main>
  );
}
