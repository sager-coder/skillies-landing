import { Schibsted_Grotesk, Hanken_Grotesk } from "next/font/google";
import { AnimatedPose } from "@/components/design/AnimatedPose";
import { AGENTS_SIGNUP_URL, BOOKING_URL, PUBLIC_WHATSAPP_URL } from "@/lib/links";

/**
 * The Skillie "Glass" design system, ported from the agents app
 * (agents.skillies.ai/edtech — the brand reference page). One character,
 * one look across skillies.ai, agents.skillies.ai and voice.skillies.ai.
 * Class names match the agents app's g-* system on purpose: same design,
 * same vocabulary, two repos.
 */
const display = Schibsted_Grotesk({ subsets: ["latin"], variable: "--g-display" });
const body = Hanken_Grotesk({ subsets: ["latin"], variable: "--g-body" });

const ANIM = "/landing-assets/brand/anim/";

const HERO_CHIPS = [
  { title: "Speaks in your voice", sub: "Cloned from one short clip" },
  { title: "Lives on WhatsApp", sub: "Where your customers already message" },
  { title: "Never off duty", sub: "Midnight, festival rush — he's on" },
];

const STATS = [
  { value: "Seconds", label: "to first reply, any hour" },
  { value: "24/7", label: "on duty, festival days included" },
  { value: "3+", label: "languages — Malayalam, Manglish, English" },
  { value: "₹0", label: "setup fee, no contract" },
];

function Star({ s = 22 }: { s?: number }) {
  return <svg width={s} height={s} viewBox="0 0 24 24" aria-hidden><path d="M12 0c.6 6.2 5.2 10.8 12 12-6.8 1.2-11.4 5.8-12 12-.6-6.2-5.2-10.8-12-12C6.8 10.8 11.4 6.2 12 0Z" fill="currentColor" /></svg>;
}
function Arrow({ s = 17 }: { s?: number }) {
  return <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
}
function WhatsAppGlyph({ s = 22 }: { s?: number }) {
  return (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}
function VoicePill() {
  return (
    <span className="g-vpill g-vpill-hero" aria-hidden>
      <span className="g-vpill-play"><svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg></span>
      <span className="g-vpill-bars">
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (<span key={i} style={{ animationDelay: `${i * 0.12}s` }} />))}
      </span>
      <span className="g-vpill-time">0:24</span>
    </span>
  );
}

export function GlassHero() {
  return (
    <div className={`${display.variable} ${body.variable} gh`}>
      <style>{glassHomeStyles}</style>
      <header className="g-hero">
        <div className="g-hero-grid">
          <div className="g-hero-copy">
            <div className="g-badge"><Star s={14} /> From the house that built the most natural Malayalam AI voice</div>
            <h1 className="g-h1">Chatbots don&apos;t sell. <span className="g-chip">Skillies</span> do.</h1>
            <p className="g-hero-sub">
              Hire an AI employee for your WhatsApp — fluent in Malayalam, Manglish and
              English, speaking in your own cloned voice. He answers in seconds,
              qualifies, follows up and books, while you run the business.
            </p>
            <div className="g-cta-row">
              <a href={AGENTS_SIGNUP_URL} className="g-cta g-cta-primary">Build my Skillie — free <Arrow /></a>
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="g-cta g-cta-ghost">Book a 30-min demo</a>
            </div>
            <a href={PUBLIC_WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="g-demo-link">
              Or message the live agent on WhatsApp →
            </a>
          </div>

          <div className="g-stage">
            <span aria-hidden className="g-stage-glow" />
            <AnimatedPose
              className="g-skillie"
              still={`${ANIM}skillie-hero-wave-still.webp`}
              anim={`${ANIM}skillie-hero-wave.webp`}
              alt="Skillie, the AI sales employee, waving hello"
              width={702}
              height={1209}
              fetchPriority="high"
              decoding="async"
            />
            <span className="g-wa-badge" aria-hidden><WhatsAppGlyph /></span>
            <VoicePill />
            {HERO_CHIPS.map((c, i) => (
              <span key={c.title} className={`g-chipf g-chipf-${i + 1}`}>
                <b>{c.title}</b>
                <i>{c.sub}</i>
              </span>
            ))}
          </div>
        </div>

        <ul className="g-stats" aria-label="What hiring a Skillie gets you">
          {STATS.map((s) => (
            <li key={s.label}><b>{s.value}</b><span>{s.label}</span></li>
          ))}
        </ul>
      </header>
    </div>
  );
}

export function GlassFinalCTA() {
  return (
    <div className={`${display.variable} ${body.variable} gh`}>
      <style>{glassHomeStyles}</style>
      <section className="g-section g-final">
        <span aria-hidden className="g-final-glow" />
        <div className="g-final-inner">
          <AnimatedPose
            className="g-cta-pose"
            still={`${ANIM}skillie-cta-playful-still.webp`}
            anim={`${ANIM}skillie-cta-playful.webp`}
            alt="Skillie doing a happy little dance"
            loading="lazy"
            decoding="async"
          />
          <span className="g-chipf g-chipf-sm g-cs-offer" aria-hidden><b>Offer letter</b><i>accepted ✓</i></span>
          <h2 className="g-h2 g-center">Your smartest hire is waiting for the offer letter.</h2>
          <p className="g-sub-center">
            No interviews, no notice period, no salary negotiation. He learns your
            business in an afternoon and answers your WhatsApp forever. The offer
            letter is one click.
          </p>
          <div className="g-cta-row g-center-row">
            <a href={AGENTS_SIGNUP_URL} className="g-cta g-cta-primary">Hire your Skillie <Arrow /></a>
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="g-cta g-cta-ghost">Book a call</a>
          </div>
        </div>
      </section>
    </div>
  );
}

// Ported subset of the agents app's glassStyles — hero + final CTA only,
// scoped under .gh so nothing leaks into the landing's other sections.
// Exported so sibling Glass surfaces (pricing) reuse the same vocabulary.
export const glassHomeStyles = `
.gh{
  --accent:#d9342b;--accent-ink:#9c231b;--aura-glow:rgba(217,52,43,0.42);--play:running;
  position:relative;color:#1a1714;font-family:var(--g-body),system-ui,sans-serif;
}
.gh h1,.gh h2{font-family:var(--g-display),system-ui,sans-serif;}
@media (prefers-reduced-motion: reduce){ .gh{--play:paused;} }
@keyframes g-bob{0%,100%{transform:translateY(0);}50%{transform:translateY(-12px);}}
@keyframes g-glow{0%,100%{transform:translate(-50%,-50%) scale(1);opacity:.8;}50%{transform:translate(-50%,-52%) scale(1.1);opacity:1;}}
@keyframes g-enter{from{opacity:0;transform:translateY(26px);}to{opacity:1;transform:translateY(0);}}
@keyframes g-chipfloat{0%,100%{transform:translateY(0);}50%{transform:translateY(-9px);}}
@keyframes g-eq{0%,100%{transform:scaleY(0.45);}50%{transform:scaleY(1.7);}}

.gh .g-hero{position:relative;z-index:10;padding:120px 24px 40px;max-width:1180px;margin:0 auto;}
.gh .g-hero-grid{display:grid;grid-template-columns:1.08fr .92fr;gap:clamp(24px,4vw,56px);align-items:center;}
.gh .g-hero-copy{animation:g-enter .7s ease-out both;animation-play-state:var(--play);}
.gh .g-badge{display:inline-flex;align-items:center;gap:8px;padding:7px 15px;border-radius:999px;background:rgba(255,255,255,0.75);border:1px solid rgba(255,255,255,0.9);box-shadow:0 8px 22px rgba(40,28,20,0.07);font:600 13px var(--g-body);color:var(--accent-ink);margin-bottom:24px;}
.gh .g-badge svg{color:var(--accent);}
.gh .g-h1{margin:0;font:800 clamp(38px,4.6vw,66px)/1.04 var(--g-display);letter-spacing:-0.035em;color:#1a1714;text-wrap:balance;}
.gh .g-chip{display:inline-block;padding:0 .24em .04em;border-radius:.32em;background:rgba(255,255,255,0.55);border:1px solid rgba(255,255,255,0.8);box-shadow:0 10px 30px var(--aura-glow);color:var(--accent);}
.gh .g-hero-sub{max-width:54ch;margin:20px 0 0;font:400 clamp(15.5px,1.5vw,18.5px)/1.55 var(--g-body);color:#5e564d;text-wrap:pretty;}
.gh .g-cta-row{display:flex;align-items:center;gap:14px;margin-top:30px;flex-wrap:wrap;}
.gh .g-cta{display:inline-flex;align-items:center;gap:9px;border-radius:999px;text-decoration:none;font-weight:600;transition:transform .2s ease, box-shadow .2s ease;}
.gh .g-cta-primary{padding:15px 26px;background:var(--accent);border:1px solid rgba(217,52,43,0.4);box-shadow:0 16px 36px var(--aura-glow);font-size:16px;color:#fff;}
.gh .g-cta-primary:hover{transform:translateY(-2px);box-shadow:0 22px 46px var(--aura-glow);}
.gh .g-cta-ghost{padding:15px 24px;background:rgba(255,255,255,0.75);border:1px solid rgba(0,0,0,0.08);box-shadow:0 10px 26px rgba(40,28,20,0.08);font-size:16px;color:#1a1714;}
.gh .g-cta-ghost:hover{transform:translateY(-2px);}
.gh .g-demo-link{display:inline-block;margin-top:16px;font:600 14px var(--g-body);color:var(--accent-ink);text-decoration:none;}
.gh .g-demo-link:hover{color:var(--accent);}

.gh .g-stage{position:relative;display:flex;justify-content:center;min-height:420px;}
.gh .g-stage-glow{position:absolute;left:50%;top:54%;width:130%;aspect-ratio:1/0.72;transform:translate(-50%,-50%);pointer-events:none;z-index:0;border-radius:50%;
  background:
    radial-gradient(42% 40% at 50% 46%, rgba(217,52,43,0.34) 0%, rgba(217,52,43,0.14) 42%, transparent 68%),
    radial-gradient(30% 26% at 38% 36%, rgba(255,208,202,0.8) 0%, transparent 60%),
    radial-gradient(26% 24% at 62% 58%, rgba(158,36,27,0.20) 0%, transparent 62%);
  animation:g-glow 9s ease-in-out infinite;animation-play-state:var(--play);}
.gh .g-skillie{position:relative;z-index:1;width:min(360px,78%);height:auto;filter:drop-shadow(0 26px 34px rgba(120,30,20,0.20));animation:g-enter .8s ease-out both, g-bob 7s ease-in-out 1s infinite;animation-play-state:var(--play);}
.gh .g-chipf{position:absolute;z-index:2;display:flex;flex-direction:column;gap:2px;padding:10px 14px;border-radius:16px;background:rgba(255,255,255,0.88);border:1px solid rgba(255,255,255,0.95);box-shadow:0 14px 34px rgba(40,28,20,0.13);animation:g-chipfloat 6s ease-in-out infinite;animation-play-state:var(--play);}
.gh .g-chipf b{font:700 13.5px var(--g-display);color:#1a1714;letter-spacing:-0.01em;}
.gh .g-chipf i{font:500 11.5px var(--g-body);font-style:normal;color:#75706a;}
.gh .g-chipf-1{left:-6%;top:13%;animation-delay:.4s;}
.gh .g-chipf-2{right:-5%;top:38%;animation-delay:1.6s;}
.gh .g-chipf-3{left:-3%;bottom:12%;animation-delay:2.6s;}
.gh .g-chipf-sm{padding:8px 12px;border-radius:13px;z-index:3;}
.gh .g-wa-badge{position:absolute;z-index:2;right:6%;top:8%;display:grid;place-items:center;width:46px;height:46px;border-radius:50%;background:#25D366;color:#fff;box-shadow:0 12px 28px rgba(37,211,102,0.4);animation:g-chipfloat 5.4s ease-in-out .9s infinite;animation-play-state:var(--play);}
.gh .g-vpill{display:inline-flex;align-items:center;gap:7px;padding:7px 11px;border-radius:999px;background:var(--accent);color:#fff;box-shadow:0 12px 28px var(--aura-glow);}
.gh .g-vpill-play{display:grid;place-items:center;width:20px;height:20px;border-radius:50%;background:rgba(255,255,255,0.25);}
.gh .g-vpill-bars{display:flex;align-items:center;gap:2.5px;height:14px;}
.gh .g-vpill-bars span{width:2.5px;height:100%;border-radius:2px;background:#fff;transform:scaleY(0.4);transform-origin:center;animation:g-eq 1.15s ease-in-out infinite;animation-play-state:var(--play);}
.gh .g-vpill-time{font:600 10.5px var(--g-body);}
.gh .g-vpill-hero{position:absolute;z-index:2;right:0%;bottom:22%;animation:g-chipfloat 6.4s ease-in-out 2s infinite;animation-play-state:var(--play);}

.gh .g-stats{list-style:none;display:grid;grid-template-columns:repeat(4,1fr);gap:0;max-width:1000px;margin:44px auto 0;padding:6px;border-radius:24px;background:rgba(255,255,255,0.6);border:1px solid rgba(255,255,255,0.85);box-shadow:0 24px 60px rgba(40,28,20,0.10);}
.gh .g-stats li{display:flex;flex-direction:column;gap:3px;align-items:center;text-align:center;padding:18px 12px;}
.gh .g-stats li+li{border-left:1px solid rgba(0,0,0,0.07);}
.gh .g-stats b{font:800 clamp(20px,2.2vw,28px)/1 var(--g-display);letter-spacing:-0.03em;color:var(--accent);}
.gh .g-stats span{font:500 12.5px/1.35 var(--g-body);color:#75706a;max-width:16ch;}

.gh .g-section{position:relative;z-index:10;padding:48px 24px;max-width:1140px;margin:0 auto;}
.gh .g-h2{margin:0;font:800 clamp(28px,3.8vw,48px)/1.07 var(--g-display);letter-spacing:-0.03em;color:#1a1714;text-wrap:balance;}
.gh .g-center{text-align:center;}
.gh .g-sub-center{margin:16px auto 0;max-width:52ch;font:400 clamp(16px,1.6vw,19px)/1.5 var(--g-body);color:#75706a;}
.gh .g-final{text-align:center;padding-top:24px;padding-bottom:96px;}
.gh .g-final-glow{position:absolute;left:50%;top:44%;width:min(720px,92vw);height:420px;transform:translate(-50%,-50%);z-index:0;pointer-events:none;border-radius:50%;
  background:radial-gradient(50% 46% at 50% 50%, rgba(217,52,43,0.22) 0%, rgba(217,52,43,0.08) 48%, transparent 70%);}
.gh .g-center-row{justify-content:center;}
.gh .g-final-inner{position:relative;z-index:2;max-width:760px;margin:0 auto;}
.gh .g-cta-pose{display:block;margin:0 auto 20px;height:clamp(150px,22vw,215px);width:auto;filter:drop-shadow(0 18px 26px rgba(120,30,20,0.18));}
.gh .g-cs-offer{position:absolute;top:30px;right:14%;}

@media (max-width:980px){
  .gh .g-hero-grid{grid-template-columns:1fr;gap:36px;}
  .gh .g-hero-copy{text-align:center;}
  .gh .g-hero-sub{margin-inline:auto;}
  .gh .g-cta-row{justify-content:center;}
  .gh .g-stage{min-height:0;max-width:460px;margin:0 auto;}
  .gh .g-stats{grid-template-columns:repeat(2,1fr);}
  .gh .g-stats li:nth-child(3){border-left:none;}
  .gh .g-stats li:nth-child(1),.gh .g-stats li:nth-child(2){border-bottom:1px solid rgba(0,0,0,0.07);}
}
@media (max-width:760px){
  .gh .g-cs-offer{position:static;display:inline-flex;margin:0 auto 14px;}
}
@media (max-width:480px){
  .gh{--aura-glow:rgba(217,52,43,0.30);}
  .gh .g-hero{padding:96px 18px 40px;}
  .gh .g-badge{padding:5px 11px;font-size:11px;line-height:1.3;margin-bottom:14px;}
  .gh .g-h1{font:800 clamp(30px,8.6vw,38px)/1.06 var(--g-display);letter-spacing:-0.025em;}
  .gh .g-chip{padding:0 .2em .03em;box-shadow:0 6px 18px var(--aura-glow);}
  .gh .g-hero-sub{font-size:14.5px;line-height:1.5;margin-top:14px;max-width:42ch;}
  .gh .g-cta-row{margin-top:18px;gap:10px;}
  .gh .g-cta-primary{padding:13px 20px;font-size:14.5px;}
  .gh .g-cta-ghost{padding:13px 18px;font-size:14.5px;}
  .gh .g-stage{max-width:330px;}
  .gh .g-skillie{width:min(250px,72%);}
  .gh .g-chipf{padding:8px 11px;border-radius:13px;}
  .gh .g-chipf b{font-size:12px;}
  .gh .g-chipf i{font-size:10.5px;}
  .gh .g-chipf-1{left:-2%;top:9%;}
  .gh .g-chipf-2{right:-2%;top:40%;}
  .gh .g-chipf-3{left:0;bottom:8%;}
  .gh .g-wa-badge{width:38px;height:38px;right:4%;top:5%;}
  .gh .g-vpill-hero{bottom:26%;}
  .gh .g-stats{margin-top:30px;border-radius:18px;}
  .gh .g-stats li{padding:13px 8px;}
  .gh .g-stats span{font-size:11px;}
  .gh .g-section{padding:32px 18px;}
  .gh .g-h2{font-size:26px;line-height:1.12;}
  .gh .g-sub-center{font-size:14.5px;margin-top:12px;}
  .gh .g-final{padding-top:24px;padding-bottom:48px;}
  .gh .g-final .g-cta-row{flex-direction:column;align-items:stretch;gap:10px;}
  .gh .g-final .g-cta{width:100%;justify-content:center;}
}
`;
