import type { Metadata, Viewport } from "next";
import { Books } from "@/components/softbill/Books";
import { Brain } from "@/components/softbill/Brain";
import { Counter } from "@/components/softbill/Counter";
import { DesktopApp } from "@/components/softbill/DesktopApp";
import { Dues } from "@/components/softbill/Dues";
import { SOFTBILL_FEATURES } from "@/components/softbill/features";
import { InvoiceStudio } from "@/components/softbill/InvoiceStudio";
import { OfflineSync } from "@/components/softbill/OfflineSync";
import { SoftbillClose } from "@/components/softbill/SoftbillClose";
import { SoftbillHero } from "@/components/softbill/SoftbillHero";
import { VaultPad } from "@/components/softbill/VaultPad";
import { FeatureIndex } from "@/components/ui/FeatureIndex";
import "@/styles/softbill.css";

export const metadata: Metadata = {
  title: {
    absolute:
      "SoftBill by Sailpilot — invoicing, dues and accounts that work offline",
  },
  description:
    "Make invoices by typing or speaking one sentence in Bangla, Banglish or English. Follow dues, stock and cash, with or without internet.",
};
export const viewport: Viewport = { themeColor: "#f7e900" };

export default function SoftbillPage() {
  return (
    <main id="main">
      <SoftbillHero />
      <Brain />
      <InvoiceStudio />
      <Counter />
      <Dues />
      <OfflineSync />
      <Books />
      <VaultPad />
      <DesktopApp />
      <FeatureIndex
        id="allTitle"
        title="Everything in SoftBill"
        groups={SOFTBILL_FEATURES}
      />
      <SoftbillClose />
    </main>
  );
}
