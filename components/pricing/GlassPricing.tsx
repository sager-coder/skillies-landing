import { Schibsted_Grotesk, Hanken_Grotesk } from "next/font/google";
import { glassHomeStyles } from "@/components/design/GlassSkillie";
import { AGENTS_SIGNUP_URL, BOOKING_URL } from "@/lib/links";

/**
 * ONE price story — the exact self-serve ladder the app charges
 * (skillies-edu migration 0067_credit_plans), so skillies.ai and
 * agents.skillies.ai can never contradict each other again. The old
 * setup-fee/QC-tier motion survives only as the "Done-for-you" lane
 * behind "Talk to us".
 *
 * If plans change in the app, change THIS list in the same PR.
 */
const display = Schibsted_Grotesk({ subsets: ["latin"], variable: "--g-display" });
const body = Hanken_Grotesk({ subsets: ["latin"], variable: "--g-body" });

const PLANS = [
  {
    name: "Start free",
    price: "₹0",
    period: "pay as you go",
    blurb: "Build your Skillie, connect WhatsApp, and pay per conversation from a prepaid wallet.",
    features: [
      "Unlimited AI agents · 1 WhatsApp number",
      "Full agent builder + sandbox",
      "Wallet top-ups via UPI / Razorpay",
      "1 credit = 1 AI reply = ₹1",
    ],
    cta: "Start free",
    href: AGENTS_SIGNUP_URL,
    highlight: false,
  },
  {
    name: "Starter",
    price: "₹2,999",
    period: "per month",
    blurb: "For one busy WhatsApp number that should never miss an enquiry.",
    features: [
      "3,000 credits included",
      "Unlimited AI agents · 1 WhatsApp number",
      "3 team seats",
      "No setup fee, no contract",
    ],
    cta: "Choose Starter",
    href: AGENTS_SIGNUP_URL,
    highlight: false,
  },
  {
    name: "Growth",
    price: "₹12,999",
    period: "per month",
    blurb: "For businesses running real volume — more agents, more numbers, the smartest brain.",
    features: [
      "15,000 credits included",
      "Unlimited agents · 3 WhatsApp numbers",
      "7 team seats",
      "Premium reasoner unlocked",
    ],
    cta: "Choose Growth",
    href: AGENTS_SIGNUP_URL,
    highlight: true,
  },
  {
    name: "Scale",
    price: "₹29,999",
    period: "per month",
    blurb: "For multi-brand operations and agencies running Skillies for clients.",
    features: [
      "40,000 credits included",
      "Unlimited agents · 10 WhatsApp numbers",
      "20 team seats",
      "Priority support",
    ],
    cta: "Choose Scale",
    href: AGENTS_SIGNUP_URL,
    highlight: false,
  },
];

function Check({ s = 13 }: { s?: number }) {
  return <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#d9342b" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M20 6 9 17l-5-5" /></svg>;
}

export function GlassPricing() {
  return (
    <div className={`${display.variable} ${body.variable} gh`}>
      <style>{glassHomeStyles}</style>
      <style>{pricingStyles}</style>

      <section className="g-section gp-head-wrap">
        <div className="g-head">
          <h1 className="g-h2 g-center">One price story. No setup fee.</h1>
          <p className="g-sub-center">
            Start free and pay per conversation — 1 credit = 1 AI reply = ₹1.
            Upgrade when your Skillie has earned it. The same prices you&apos;ll
            see inside the app, because it{" "}<em>is</em>{" "}the app&apos;s pricing.
          </p>
        </div>

        <div className="gp-grid">
          {PLANS.map((p) => (
            <div key={p.name} className={`gp-card ${p.highlight ? "gp-card-hot" : ""}`}>
              {p.highlight ? <span className="gp-tag">Most popular</span> : null}
              <h2 className="gp-name">{p.name}</h2>
              <div className="gp-price">
                <b>{p.price}</b>
                <span>{p.period}</span>
              </div>
              <p className="gp-blurb">{p.blurb}</p>
              <ul className="gp-feats">
                {p.features.map((f) => (
                  <li key={f}><span className="gp-check"><Check /></span>{f}</li>
                ))}
              </ul>
              <a
                href={p.href}
                className={`g-cta ${p.highlight ? "g-cta-primary" : "g-cta-ghost"} gp-cta`}
              >
                {p.cta}
              </a>
            </div>
          ))}
        </div>

        {/* Sales-led lane: the managed motion, priced in conversation. */}
        <div className="gp-dfy">
          <div>
            <h2 className="gp-name">Done-for-you</h2>
            <p className="gp-blurb">
              We build, train and run your Skillie for you — onboarding, knowledge
              base, voice, human-handover rules, and a manager who watches the
              numbers. For teams that want the outcome, not the tooling.
            </p>
          </div>
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="g-cta g-cta-primary gp-cta">
            Talk to us
          </a>
        </div>

        <p className="gp-note">
          Credits meter AI replies across chat and voice. Wallet top-ups and plan
          payments via UPI / Razorpay. Cancel any time — your agent, your data.
        </p>
      </section>
    </div>
  );
}

const pricingStyles = `
/* .g-section.gp-head-wrap beats the base .g-section padding even though
   GlassFinalCTA re-injects glassHomeStyles later in the document. */
.gh .g-section.gp-head-wrap{padding-top:120px;}
.gh .gp-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:18px;max-width:1140px;margin:0 auto;}
.gh .gp-card{position:relative;display:flex;flex-direction:column;border-radius:26px;padding:28px 24px;background:rgba(255,255,255,0.75);border:1px solid rgba(255,255,255,0.9);box-shadow:0 24px 60px rgba(40,28,20,0.10);}
.gh .gp-card-hot{background:rgba(255,255,255,0.92);border:1.5px solid rgba(217,52,43,0.35);box-shadow:0 30px 70px rgba(217,52,43,0.16);}
.gh .gp-tag{position:absolute;top:-12px;left:24px;padding:5px 12px;border-radius:999px;background:var(--accent);color:#fff;font:700 11px var(--g-body);letter-spacing:.06em;text-transform:uppercase;box-shadow:0 8px 20px var(--aura-glow);}
.gh .gp-name{margin:0 0 10px;font:800 20px var(--g-display);letter-spacing:-0.02em;color:#1a1714;}
.gh .gp-price{display:flex;align-items:baseline;gap:8px;margin-bottom:12px;}
.gh .gp-price b{font:800 clamp(28px,3vw,36px)/1 var(--g-display);letter-spacing:-0.03em;color:var(--accent);}
.gh .gp-price span{font:500 12.5px var(--g-body);color:#75706a;}
.gh .gp-blurb{margin:0 0 16px;font:400 14px/1.5 var(--g-body);color:#5e564d;}
.gh .gp-feats{list-style:none;margin:0 0 22px;padding:0;display:flex;flex-direction:column;gap:9px;flex:1;}
.gh .gp-feats li{display:flex;align-items:flex-start;gap:9px;font:500 13.5px/1.4 var(--g-body);color:#3a352f;}
.gh .gp-check{display:grid;place-items:center;width:20px;height:20px;border-radius:50%;background:rgba(217,52,43,0.10);flex-shrink:0;margin-top:1px;}
.gh .gp-cta{justify-content:center;font-size:15px;padding:13px 20px;}
.gh .gp-dfy{display:flex;align-items:center;justify-content:space-between;gap:24px;flex-wrap:wrap;max-width:1140px;margin:22px auto 0;border-radius:26px;padding:28px;background:rgba(26,23,20,0.96);box-shadow:0 30px 70px rgba(40,28,20,0.28);}
.gh .gp-dfy .gp-name{color:#faf6ef;}
.gh .gp-dfy .gp-blurb{color:rgba(250,246,239,0.75);max-width:62ch;margin-bottom:0;}
.gh .gp-note{max-width:760px;margin:26px auto 0;text-align:center;font:400 13px/1.6 var(--g-body);color:#75706a;}
@media (max-width:480px){
  .gh .g-section.gp-head-wrap{padding-top:96px;}
  .gh .gp-grid{gap:14px;}
  .gh .gp-card{padding:22px 18px;}
}
`;
