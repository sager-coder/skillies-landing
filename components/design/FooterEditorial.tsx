"use client";

/**
 * Compact estate footer for the older Skillies pages that still share this
 * application (tools, demos, guides and the retained portal surfaces).
 *
 * The previous footer was a second full-screen sales page. That made small
 * utility and demo routes feel unrelated to the company, and left a large
 * black void below otherwise warm paper pages. This version uses the same
 * cream / forest / clay system as Skillies, Agents, Voice and School.
 */
export default function FooterEditorial() {
  return (
    <footer className="border-t border-[#FAF6EE]/15 bg-[#1F3A2E] text-[#FAF6EE]">
      <section className="bg-[#C4442A]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-7 px-5 py-12 sm:flex-row sm:items-center sm:px-8">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#FAF6EE]/65">
              One Skillies · three useful surfaces
            </p>
            <h2 className="mt-3 max-w-3xl font-[family-name:var(--font-instrument-serif)] text-4xl leading-none tracking-[-0.035em] sm:text-5xl">
              Agents for the work. Voice for the words. School for the craft.
            </h2>
          </div>
          <a
            href="https://agents.skillies.ai/login?next=%2Fdashboard%2Fagents%2Fonboarding"
            className="shrink-0 rounded-lg bg-[#FAF6EE] px-5 py-3 text-sm font-semibold text-[#1F3A2E] shadow-[4px_4px_0_#1F3A2E] transition-transform hover:-translate-y-0.5"
          >
            Build a Skillie ↗
          </a>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-[1.4fr_1fr_1fr_1fr] sm:px-8">
        <div>
          <a href="https://skillies.ai" className="flex items-center gap-2.5" aria-label="Skillies company home">
            <span className="relative block h-6 w-[5.25rem] overflow-hidden brightness-0 invert">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/skillies-logo-transparent.png" alt="Skillies.AI" className="absolute left-0 top-0 h-auto w-[5.25rem]" />
            </span>
          </a>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#FAF6EE]/58">
            Useful AI and practical learning, built from Malappuram for work that happens here.
          </p>
        </div>

        <FooterColumn
          title="Products"
          links={[
            ["Skillies Agents", "https://agents.skillies.ai"],
            ["Skillies Voice", "https://voice.skillies.ai"],
            ["Skillies School", "/skillies-school"],
            ["Skillies Tools", "/tools"],
          ]}
        />
        <FooterColumn
          title="Explore"
          links={[
            ["Company", "https://skillies.ai"],
            ["Agents pricing", "https://agents.skillies.ai/pricing"],
            ["Voice playground", "https://voice.skillies.ai/playground"],
            ["Student sign in", "/login"],
          ]}
        />
        <FooterColumn
          title="Company"
          links={[
            ["Email Ehsan", "mailto:ehsan@skillies.ai"],
            ["Privacy", "/privacy"],
            ["Terms", "/terms"],
            ["Refund policy", "/refund"],
          ]}
        />
      </div>

      <div className="border-t border-[#FAF6EE]/14">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-3 px-5 py-5 text-xs text-[#FAF6EE]/42 sm:px-8">
          <span>© {new Date().getFullYear()} Skillies AI</span>
          <span>Made in Malappuram, Kerala</span>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: Array<[string, string]>;
}) {
  return (
    <div>
      <div className="text-sm font-semibold">{title}</div>
      <div className="mt-4 grid gap-2.5 text-sm text-[#FAF6EE]/58">
        {links.map(([label, href]) => (
          <a key={href} href={href} className="transition-colors hover:text-[#FAF6EE]">
            {label}
          </a>
        ))}
      </div>
    </div>
  );
}
