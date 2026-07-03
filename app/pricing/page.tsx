/**
 * /pricing · ONE price story, matched 1:1 to the live agents.skillies.ai
 * plan ladder (skillies-edu 0067_credit_plans). The old QC-based calculator
 * + setup-fee tiers are retired from public view — the managed motion now
 * lives in the "Done-for-you" card behind a "Talk to us" CTA.
 *
 * The ?vertical= param older /for pages pass is accepted and ignored, so
 * existing links keep working.
 */
import type { Metadata } from "next";
import TopNav from "@/components/design/TopNav";
import FooterEditorial from "@/components/design/FooterEditorial";
import { GlassPricing } from "@/components/pricing/GlassPricing";
import { GlassFinalCTA } from "@/components/design/GlassSkillie";

export const metadata: Metadata = {
  title: "Pricing · Skillies — start free, pay per conversation",
  description:
    "Start free and pay per conversation — 1 credit = 1 AI reply = ₹1. Starter ₹2,999, Growth ₹12,999, Scale ₹29,999. No setup fee, no contract. Done-for-you available.",
};

export default function PricingPage() {
  return (
    <main className="relative">
      <TopNav />
      <GlassPricing />
      <GlassFinalCTA />
      <FooterEditorial />
    </main>
  );
}
