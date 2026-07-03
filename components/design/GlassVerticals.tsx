import { Schibsted_Grotesk, Hanken_Grotesk } from "next/font/google";
import { glassHomeStyles } from "@/components/design/GlassSkillie";
import { agentUrlForVertical, agentAddressForVertical, AGENTS_BASE } from "@/lib/links";

/**
 * Homepage vertical focus — the Skillie Glass block that replaces the old
 * 8-card editorial grid. We lead with the THREE verticals with real demand
 * today (EdTech/Courses, Retail, Agencies/Services); the rest live on the app
 * and are one muted line away, so the homepage reads as one focused platform
 * instead of a directory.
 */
const display = Schibsted_Grotesk({ subsets: ["latin"], variable: "--g-display" });
const body = Hanken_Grotesk({ subsets: ["latin"], variable: "--g-body" });

type Card = {
  n: string;
  eyebrow: string;
  slug: string;
  title: string;
  body: string;
  icon: React.ReactNode;
};

const cap = (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M22 10 12 5 2 10l10 5 10-5Z" /><path d="M6 12v5c0 1 2.7 2.5 6 2.5s6-1.5 6-2.5v-5" />
  </svg>
);
const store = (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M3 9 4.5 4h15L21 9" /><path d="M4 9v10h16V9" /><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0" /><path d="M9 19v-5h6v5" />
  </svg>
);
const briefcase = (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <rect x="2" y="7" width="20" height="14" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /><path d="M2 13h20" />
  </svg>
);

const CARDS: Card[] = [
  {
    n: "01",
    eyebrow: "Lead capture",
    slug: "edtech",
    title: "EdTech & Courses",
    body: "Answers fees, batches and course questions in Malayalam, qualifies students, and books demo classes — results day included.",
    icon: cap,
  },
  {
    n: "02",
    eyebrow: "Order capture",
    slug: "retail",
    title: "Retail & Stores",
    body: "Takes orders from your catalogue, answers stock and price questions 24/7, and sends your own UPI link — money settles to you.",
    icon: store,
  },
  {
    n: "03",
    eyebrow: "Run for clients",
    slug: "agencies",
    title: "Agencies & Services",
    body: "Run Skillies for your clients — one console, many brands, every enquiry answered before your competitor picks up the phone.",
    icon: briefcase,
  },
];

function Arrow() {
  return (
    <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function GlassVerticals() {
  return (
    <div className={`${display.variable} ${body.variable} gh`}>
      <style>{glassHomeStyles}</style>
      <style>{verticalStyles}</style>

      <section id="for-business" className="g-section gv-wrap">
        <div className="g-head">
          <h2 className="g-h2 g-center">One platform. Start with what sells today.</h2>
          <p className="g-sub-center">
            The same Skillie brain, trained for your business and how it sells. These
            three are live and proven right now — more verticals roll out from the
            same brain.
          </p>
        </div>

        <div className="gv-grid">
          {CARDS.map((c) => (
            <a key={c.slug} href={agentUrlForVertical(c.slug)} className="gv-card">
              <div className="gv-top">
                <span className="gv-icon">{c.icon}</span>
                <span className="gv-eyebrow">{c.eyebrow}</span>
                <span className="gv-num" aria-hidden>{c.n}</span>
              </div>
              <h3 className="gv-title">{c.title}</h3>
              <p className="gv-body">{c.body}</p>
              <span className="gv-addr">
                {agentAddressForVertical(c.slug)} <Arrow />
              </span>
            </a>
          ))}
        </div>

        <p className="gv-more">
          Also live for real estate, e-commerce, study abroad, salons, clinics, home
          services, auto and more —{" "}
          <a href={`${AGENTS_BASE}`} className="gv-more-link">see every vertical →</a>
        </p>
      </section>
    </div>
  );
}

const verticalStyles = `
.gh .gv-wrap{padding-top:24px;}
.gh .gv-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:18px;max-width:1140px;margin:0 auto;}
.gh .gv-card{display:flex;flex-direction:column;border-radius:26px;padding:26px 24px;background:rgba(255,255,255,0.72);border:1px solid rgba(255,255,255,0.9);box-shadow:0 24px 60px rgba(40,28,20,0.09);text-decoration:none;transition:transform .22s ease, box-shadow .22s ease, border-color .22s ease;}
.gh .gv-card:hover{transform:translateY(-4px);border-color:rgba(217,52,43,0.28);box-shadow:0 34px 74px rgba(40,28,20,0.14);}
.gh .gv-top{display:flex;align-items:center;gap:12px;margin-bottom:16px;}
.gh .gv-icon{display:grid;place-items:center;width:44px;height:44px;border-radius:13px;background:rgba(217,52,43,0.10);color:var(--accent);flex-shrink:0;}
.gh .gv-eyebrow{font:700 11px var(--g-body);letter-spacing:.1em;text-transform:uppercase;color:var(--accent);}
.gh .gv-num{margin-left:auto;font:800 15px var(--g-display);color:rgba(217,52,43,0.35);}
.gh .gv-title{margin:0 0 8px;font:800 21px var(--g-display);letter-spacing:-0.02em;color:#1a1714;}
.gh .gv-body{margin:0 0 20px;flex:1;font:400 14.5px/1.55 var(--g-body);color:#5e564d;}
.gh .gv-addr{display:inline-flex;align-items:center;gap:7px;font:600 12.5px var(--g-body);letter-spacing:.02em;color:#75706a;text-transform:uppercase;}
.gh .gv-card:hover .gv-addr{color:var(--accent);}
.gh .gv-more{max-width:760px;margin:26px auto 0;text-align:center;font:400 14px/1.6 var(--g-body);color:#75706a;}
.gh .gv-more-link{color:var(--accent-ink);font-weight:600;text-decoration:none;white-space:nowrap;}
.gh .gv-more-link:hover{color:var(--accent);}
`;
