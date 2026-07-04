/**
 * The cross-surface switcher — same spine as on agents.skillies.ai and
 * voice.skillies.ai (one component per repo, one visual language): every
 * surface keeps its own nav, but flipping between the company's three
 * surfaces is always one click, from anywhere.
 */

const SURFACES = [
  { id: "skillies", name: "Skillies.ai", desc: "The company — every product", href: "https://skillies.ai" },
  { id: "agents", name: "WhatsApp Agents", desc: "Hire a Skillie for your business", href: "https://agents.skillies.ai" },
  { id: "voice", name: "Voice", desc: "Malayalam & Indic TTS API", href: "https://voice.skillies.ai" },
] as const;

const styles = `
.sw{position:relative;display:inline-block;}
.sw summary{list-style:none;cursor:pointer;display:inline-flex;align-items:center;gap:5px;border-radius:999px;background:rgba(224,52,43,0.09);color:#e0342b;font-weight:700;font-size:11px;letter-spacing:0.08em;text-transform:uppercase;padding:4px 10px;user-select:none;}
.sw summary::-webkit-details-marker{display:none;}
.sw summary:hover{background:rgba(224,52,43,0.15);}
.sw-chev{font-size:8px;}
.sw[open] .sw-chev{transform:rotate(180deg);}
.sw-menu{position:absolute;left:0;top:calc(100% + 8px);z-index:80;min-width:250px;border-radius:16px;border:1px solid rgba(0,0,0,0.08);background:#fffdfb;box-shadow:0 22px 48px -20px rgba(23,21,18,0.32);padding:6px;text-align:left;}
.sw-menu a{display:block;border-radius:11px;padding:9px 11px;text-decoration:none;}
.sw-menu a:hover{background:rgba(224,52,43,0.06);}
.sw-menu b{display:block;font-weight:600;font-size:13.5px;color:#1a1714;letter-spacing:0;text-transform:none;}
.sw-menu i{display:block;font-size:11.5px;font-style:normal;color:#8a837e;margin-top:1px;letter-spacing:0;text-transform:none;}
.sw-menu .sw-now b{color:#e0342b;}
`;

export function SurfaceSwitcher({ current = "skillies" }: { current?: (typeof SURFACES)[number]["id"] }) {
  const short = current === "agents" ? "Agents" : current === "voice" ? "Voice" : "Skillies";
  return (
    <details className="sw">
      <style>{styles}</style>
      <summary aria-label="Switch product">
        {short} <span className="sw-chev" aria-hidden>▼</span>
      </summary>
      <div className="sw-menu">
        {SURFACES.map((s) => (
          <a key={s.id} href={s.href} className={s.id === current ? "sw-now" : undefined}>
            <b>{s.name}{s.id === current ? " ·" : ""}</b>
            <i>{s.desc}</i>
          </a>
        ))}
      </div>
    </details>
  );
}
