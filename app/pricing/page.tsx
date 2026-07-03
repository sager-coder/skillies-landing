/**
 * /pricing · ONE price story, two lanes.
 *
 *   Lane 1 · Self-serve  — the live agents.skillies.ai credit ladder.
 *                          1 credit = 1 AI reply = ₹1. No setup fee, no contract.
 *   Lane 2 · Done-for-you — sales-led concierge: we build, train and run your
 *                          Skillie for you. ₹25,000 founding setup + monthly by
 *                          volume (the interactive calculator below).
 *
 * The calculator's calculate_quote() server function prices the Done-for-you
 * lane only, and also powers the WhatsApp scoping agent's tool call.
 *
 * URL params · ?vertical=real-estate seeds the calculator's initial state
 * (vertical pages link here with their key prefilled).
 */
import type { Metadata } from "next";
import TopNav from "@/components/design/TopNav";
import FooterEditorial from "@/components/design/FooterEditorial";
import PricingCalculator from "@/components/pricing/PricingCalculator";
import BookCallCTA from "@/components/skillies/BookCallCTA";
import HumansVsAgent from "@/components/skillies/HumansVsAgent";
import { AGENTS_PRICING_URL, AGENTS_SIGNUP_URL } from "@/lib/links";
import type { VerticalKey } from "@/lib/pricing";

export const metadata: Metadata = {
  title: "Pricing · Skillies AI Sales Worker · self-serve or done-for-you",
  description:
    "Self-serve: build your agent free at agents.skillies.ai and pay ₹1 per AI reply — plans from ₹2,999/mo, no setup fee, no contract. Or Done-for-you: we build, train and run your Skillie — ₹25,000 founding setup, monthly from ₹9,999 by volume.",
};

const VALID_VERTICALS: VerticalKey[] = [
  "retail",
  "hajj",
  "coaching",
  "study-abroad",
  "interiors",
  "real-estate",
  "insurance",
];

/** Live self-serve credit ladder · must mirror agents.skillies.ai/pricing. */
const SELF_SERVE_PLANS: {
  name: string;
  price: string;
  per: string;
  replies: string;
  note: string;
  featured?: boolean;
}[] = [
  {
    name: "Pay-as-you-go",
    price: "₹0",
    per: "/mo",
    replies: "Build free · wallet-metered",
    note: "Top up a wallet, pay ₹1 per reply",
  },
  {
    name: "Starter",
    price: "₹2,999",
    per: "/mo",
    replies: "3,000 AI replies",
    note: "For a steady enquiry flow",
  },
  {
    name: "Growth",
    price: "₹12,999",
    per: "/mo",
    replies: "15,000 AI replies",
    note: "For serious lead volume",
    featured: true,
  },
  {
    name: "Scale",
    price: "₹29,999",
    per: "/mo",
    replies: "40,000 AI replies",
    note: "For multi-channel operations",
  },
];

type SearchParams = Promise<{ vertical?: string }>;

export default async function PricingPage(props: { searchParams: SearchParams }) {
  const params = await props.searchParams;
  const verticalParam = params?.vertical;
  const initialVertical = (
    verticalParam &&
    VALID_VERTICALS.includes(verticalParam as VerticalKey)
      ? verticalParam
      : "real-estate"
  ) as VerticalKey;

  return (
    <main className="relative">
      <TopNav />

      {/* Hero */}
      <section className="sk-section pt-32 md:pt-40">
        <div className="sk-container">
          <p
            className="sk-font-meta mb-6"
            style={{ color: "var(--sk-ink60)" }}
          >
            PRICING · ONE STORY, TWO LANES
          </p>
          <h1
            className="sk-font-display max-w-[24ch]"
            style={{
              fontSize: "var(--sk-text-display)",
              color: "var(--sk-ink)",
            }}
          >
            One agent.{" "}
            <span
              className="sk-font-display-italic"
              style={{ color: "var(--sk-red)" }}
            >
              Two ways to run it
            </span>
            .
          </h1>
          <p
            className="sk-font-body mt-6 max-w-[58ch]"
            style={{
              fontSize: "var(--sk-text-lead)",
              color: "var(--sk-ink60)",
            }}
          >
            <strong>Self-serve:</strong> sign up at agents.skillies.ai, build
            your agent free, and pay ₹1 per AI reply — no setup fee, no
            contract. <strong>Done-for-you:</strong> we build, train and run
            your Skillie for you — ₹25,000 founding setup plus a monthly that
            follows your conversation volume.
          </p>
        </div>
      </section>

      {/* Lane 1 · Self-serve credit ladder */}
      <section className="sk-section">
        <div className="sk-container">
          <p
            className="sk-font-meta mb-4"
            style={{ color: "var(--sk-ink60)" }}
          >
            LANE 1 · SELF-SERVE — AGENTS.SKILLIES.AI
          </p>
          <h2
            className="sk-font-section"
            style={{ fontSize: "var(--sk-text-h2)", color: "var(--sk-ink)" }}
          >
            Build it yourself. ₹1 per AI reply.
          </h2>
          <p
            className="sk-font-body mt-4 max-w-[58ch]"
            style={{
              fontSize: "var(--sk-text-lead)",
              color: "var(--sk-ink60)",
            }}
          >
            1 credit = 1 AI reply = ₹1. Build and test your agent free, then
            pick the plan that matches your reply volume. No setup fee, no
            contract, cancel any month.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {SELF_SERVE_PLANS.map((p) => (
              <article
                key={p.name}
                className="rounded-2xl p-7"
                style={{
                  border: p.featured
                    ? "1px solid var(--sk-ink)"
                    : "1px solid var(--sk-hairline)",
                  background: p.featured
                    ? "var(--sk-cream-dark)"
                    : "transparent",
                }}
              >
                <p
                  className="sk-font-meta mb-3"
                  style={{
                    color: p.featured ? "var(--sk-red)" : "var(--sk-ink60)",
                  }}
                >
                  {p.name.toUpperCase()}
                </p>
                <div className="flex items-baseline gap-1">
                  <span
                    className="sk-font-display"
                    style={{
                      fontSize: "clamp(2rem, 2.5vw + 1rem, 2.5rem)",
                      lineHeight: 1,
                      color: "var(--sk-ink)",
                    }}
                  >
                    {p.price}
                  </span>
                  <span
                    className="sk-font-body"
                    style={{ fontSize: "0.9375rem", color: "var(--sk-ink60)" }}
                  >
                    {p.per}
                  </span>
                </div>
                <p
                  className="sk-font-body mt-3"
                  style={{
                    fontSize: "0.9375rem",
                    fontWeight: 600,
                    color: "var(--sk-ink)",
                  }}
                >
                  {p.replies}
                </p>
                <p
                  className="sk-font-body mt-1"
                  style={{ fontSize: "0.875rem", color: "var(--sk-ink60)" }}
                >
                  {p.note}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-5">
            <a
              href={AGENTS_PRICING_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center rounded-full px-7 text-[15px] font-medium"
              style={{ background: "var(--sk-red)", color: "var(--sk-cream)" }}
            >
              See self-serve pricing →
            </a>
            <a
              href={AGENTS_SIGNUP_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center rounded-full px-7 text-[15px] font-medium"
              style={{
                border: "1px solid var(--sk-ink20)",
                color: "var(--sk-ink)",
              }}
            >
              Start free in the app
            </a>
            <p
              className="sk-font-meta"
              style={{ color: "var(--sk-ink40)" }}
            >
              NO SETUP FEE · NO CONTRACT · CANCEL ANY MONTH
            </p>
          </div>
        </div>
      </section>

      {/* Lane 2 · Done-for-you (sales-led concierge) */}
      <section className="sk-section" style={{ paddingBottom: 0 }}>
        <div className="sk-container">
          <p
            className="sk-font-meta mb-4"
            style={{ color: "var(--sk-ink60)" }}
          >
            LANE 2 · DONE-FOR-YOU — SALES-LED
          </p>
          <h2
            className="sk-font-section"
            style={{ fontSize: "var(--sk-text-h2)", color: "var(--sk-ink)" }}
          >
            Never touch a dashboard.{" "}
            <span
              className="sk-font-display-italic"
              style={{ color: "var(--sk-red)" }}
            >
              We run it for you.
            </span>
          </h2>
          <p
            className="sk-font-body mt-4 max-w-[58ch]"
            style={{
              fontSize: "var(--sk-text-lead)",
              color: "var(--sk-ink60)",
            }}
          >
            We build, train and run your Skillie for you — custom-trained on
            your inventory, monitored and tuned by our team. ₹25,000 founding
            setup (a ₹1.2 lakh build), then a monthly that follows your
            conversation volume, from ₹9,999. Configure your quote below and
            lock it on a call.
          </p>
        </div>
      </section>

      <PricingCalculator initialVertical={initialVertical} />

      <HumansVsAgent
        headline="Same job. Different physics."
        subhead="Hire 10 callers + 2 managers in Kerala for ~₹2.5 L/month. Or ship one agent that doesn't take leaves, doesn't make data-entry errors, and remembers every customer for life."
      />

      <section
        className="sk-section"
      >
        <div className="sk-container">
          <div className="mx-auto max-w-[760px]">
            <p
              className="sk-font-meta mb-4"
              style={{ color: "var(--sk-ink60)" }}
            >
              WHY QC, NOT PER-MESSAGE · DONE-FOR-YOU LANE
            </p>
            <h2
              className="sk-font-section"
              style={{
                fontSize: "var(--sk-text-h2)",
                color: "var(--sk-ink)",
              }}
            >
              Meta charges per message. We don&rsquo;t.
            </h2>
            <p
              className="sk-font-body mt-6"
              style={{
                fontSize: "var(--sk-text-lead)",
                color: "var(--sk-ink60)",
              }}
            >
              That punishes you for engagement. One serious buyer asks 50
              questions before signing. We want your agent to{" "}
              <strong>handle that buyer to closure</strong>, not nickel-and-dime
              you per reply.
            </p>
            <p
              className="sk-font-body mt-4"
              style={{
                fontSize: "var(--sk-text-lead)",
                color: "var(--sk-ink60)",
              }}
            >
              A Qualified Conversation (QC) = a complete sales conversation,
              not a tap on the screen. ≥5 inbound user messages OR a sales
              action (booking, payment link, hot-lead handoff). Window-shoppers
              with one question don&rsquo;t count against your bill.
            </p>
          </div>
        </div>
      </section>

      <BookCallCTA
        heading="Lock the Done-for-you quote in a 30-min call."
        note="The calculator gives you a live snapshot. The actual quote, signed SOW, and Razorpay link come after a quick discovery call. We never spring fees later."
        startFreeHref={AGENTS_SIGNUP_URL}
      />

      <FooterEditorial />
    </main>
  );
}
