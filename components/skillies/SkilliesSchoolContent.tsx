import type { ReactNode } from "react";

const MODULES = [
  {
    title: "Niche + keyword research",
    body: "Find KDP niches with buying demand, understand the tools, and choose between bestseller chasing and steadier earners.",
  },
  {
    title: "Book structure + outline",
    body: "Build a useful non-fiction outline, decide what deserves a chapter, and edit for readers outside your own context.",
  },
  {
    title: "Cover + title decisions",
    body: "Use the seven-second cover test, work through title options, and know when Canva is enough or a specialist is worth it.",
  },
  {
    title: "Royalty pricing + ad math",
    body: "Understand the royalty brackets, price for margin without killing volume, and judge ads by return rather than clicks.",
  },
  {
    title: "Scaling beyond one book",
    body: "Plan a small catalogue, use series and pen names thoughtfully, and learn when translating a title does or does not make sense.",
  },
  {
    title: "Founder office hours",
    body: "Bring the actual niche, cover, pricing or ad decision you are stuck on. Get a direct answer, not another discussion thread.",
  },
];

export function SchoolHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#1F3A2E]/15 bg-[#FAF6EE]/95 backdrop-blur-xl">
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="https://skillies.ai" className="flex items-center gap-2.5" aria-label="Skillies company home">
          <span className="relative block h-6 w-[5.25rem] overflow-hidden">
            {/* The source PNG has transparent canvas below the wordmark. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/skillies-logo-transparent.png" alt="Skillies.AI" className="absolute left-0 top-0 h-auto w-[5.25rem]" />
          </span>
          <span className="border-l border-[#1F3A2E]/20 pl-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#1F3A2E]/55">School</span>
        </a>
        <nav className="flex items-center gap-4 text-sm sm:gap-6" aria-label="School navigation">
          <a href="#courses" className="hidden font-medium text-[#1F3A2E]/65 hover:text-[#C4442A] sm:inline">Courses</a>
          <a href="https://agents.skillies.ai" className="hidden font-medium text-[#1F3A2E]/65 hover:text-[#C4442A] lg:inline">Agents ↗</a>
          <a href="https://voice.skillies.ai" className="hidden font-medium text-[#1F3A2E]/65 hover:text-[#C4442A] md:inline">Voice ↗</a>
          <a href="/login" className="rounded-lg border border-[#1F3A2E] bg-[#1F3A2E] px-4 py-2.5 font-semibold text-[#FAF6EE] shadow-[3px_3px_0_#C4442A] transition-transform hover:-translate-y-0.5">Student sign in</a>
        </nav>
      </div>
    </header>
  );
}

export function SchoolFooter() {
  return (
    <footer className="bg-[#1F3A2E] text-[#FAF6EE]">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-[1.5fr_1fr_1fr] sm:px-8">
        <div>
          <div className="school-editorial text-3xl">Skillies School</div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#FAF6EE]/60">Practical skills, honest expectations and founder-taught context. The original Skillies chapter, kept open.</p>
        </div>
        <div>
          <div className="text-sm font-semibold">Explore Skillies</div>
          <div className="mt-4 grid gap-2.5 text-sm text-[#FAF6EE]/60">
            <a href="https://skillies.ai" className="hover:text-[#FAF6EE]">Company</a>
            <a href="https://agents.skillies.ai" className="hover:text-[#FAF6EE]">Agents</a>
            <a href="https://voice.skillies.ai" className="hover:text-[#FAF6EE]">Voice</a>
          </div>
        </div>
        <div>
          <div className="text-sm font-semibold">School</div>
          <div className="mt-4 grid gap-2.5 text-sm text-[#FAF6EE]/60">
            <a href="#courses" className="hover:text-[#FAF6EE]">Courses</a>
            <a href="/login" className="hover:text-[#FAF6EE]">Student sign in</a>
            <a href="mailto:ehsan@skillies.ai" className="hover:text-[#FAF6EE]">ehsan@skillies.ai</a>
          </div>
        </div>
      </div>
      <div className="border-t border-[#FAF6EE]/15">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-3 px-5 py-5 text-xs text-[#FAF6EE]/45 sm:px-8"><span>© {new Date().getFullYear()} Skillies School</span><span>Made in Malappuram, Kerala</span></div>
      </div>
    </footer>
  );
}

export default function SkilliesSchoolContent({ coursesSlot }: { coursesSlot?: ReactNode } = {}) {
  return (
    <main className="school-paper min-h-screen overflow-hidden text-[#1F3A2E]">
      <SchoolHeader />

      <section className="relative border-b border-[#1F3A2E]/15">
        <div aria-hidden className="school-dots absolute -right-12 top-10 h-80 w-80 opacity-40 [mask-image:radial-gradient(circle,#000,transparent_72%)]" />
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1.1fr_.9fr] lg:py-28">
          <div>
            <span className="school-kicker">Skillies School · Amazon KDP</span>
            <h1 className="school-editorial mt-7 max-w-[12ch] text-[3.6rem] leading-[0.92] tracking-[-0.04em] sm:text-[5.4rem]">
              Learn the work behind the <em className="text-[#C4442A]">royalty.</em>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-[#1F3A2E]/65">
              The Amazon KDP method used to publish 63 books and generate ₹8,71,982 — turned into a practical, self-paced curriculum taught from Malappuram.
            </p>
            <div className="mt-9 flex flex-col items-start gap-3 sm:flex-row">
              <a href="#courses" className="rounded-lg border border-[#1F3A2E] bg-[#1F3A2E] px-6 py-3.5 font-semibold text-[#FAF6EE] shadow-[4px_4px_0_#C4442A] transition-transform hover:-translate-y-0.5">Browse current courses</a>
              <a href="/login" className="rounded-lg border border-[#1F3A2E]/25 bg-[#FFFDF8] px-6 py-3.5 font-semibold hover:border-[#1F3A2E]">I already have access</a>
            </div>
          </div>

          <div className="school-sheet relative rotate-[1deg] rounded-2xl p-6 sm:p-8">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#C4442A]">The working proof</p>
            <div className="mt-8 border-y border-[#1F3A2E]/15 py-8">
              <div className="school-editorial text-6xl leading-none text-[#1F3A2E] sm:text-7xl">₹8,71,982</div>
              <p className="mt-2 text-sm text-[#1F3A2E]/55">earned over 36 months</p>
            </div>
            <div className="grid grid-cols-2 gap-4 pt-7">
              <div><div className="school-editorial text-4xl text-[#C4442A]">63</div><p className="mt-1 text-xs leading-relaxed text-[#1F3A2E]/55">books published on Amazon KDP</p></div>
              <div><div className="school-editorial text-4xl text-[#C4442A]">1</div><p className="mt-1 text-xs leading-relaxed text-[#1F3A2E]/55">person, one ₹35,000 laptop</p></div>
            </div>
            <p className="school-hand mt-8 rotate-[-2deg] text-xl text-[#C4442A]">real work, kept honest →</p>
          </div>
        </div>
      </section>

      <section className="border-b border-[#1F3A2E]/15 bg-[#D9A13B]/15">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="school-editorial text-3xl">This is not passive income.</p>
          <p className="max-w-xl text-sm leading-relaxed text-[#1F3A2E]/62">It is a publishing skill built on research, judgement, repetition and patient improvement. If you want a shortcut, this is the wrong course.</p>
        </div>
      </section>

      {coursesSlot}

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="max-w-2xl">
          <span className="school-kicker">Inside the curriculum</span>
          <h2 className="school-editorial mt-5 text-5xl leading-none tracking-[-0.03em] sm:text-6xl">What you actually learn.</h2>
          <p className="school-hand mt-5 text-2xl text-[#C4442A]">the decisions between the tutorials</p>
        </div>
        <div className="mt-12 grid border-l border-t border-[#1F3A2E]/15 md:grid-cols-2">
          {MODULES.map((module, index) => (
            <article key={module.title} className="min-h-56 border-b border-r border-[#1F3A2E]/15 bg-[#FAF6EE] p-6 sm:p-8">
              <div className="font-mono text-[11px] font-bold uppercase tracking-[0.13em] text-[#C4442A]">Module {String(index + 1).padStart(2, "0")}</div>
              <h3 className="school-editorial mt-7 text-3xl">{module.title}</h3>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#1F3A2E]/60">{module.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-[#1F3A2E]/15 bg-[#FFFDF8]">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[.7fr_1.3fr] lg:py-20">
          <div><span className="school-kicker">One honest note</span></div>
          <blockquote className="school-editorial text-3xl leading-[1.18] tracking-[-0.02em] sm:text-4xl">
            “This is real income from real work. Skillies School teaches a publishing skill — not a get-rich shortcut.”
            <footer className="mt-6 font-sans text-sm font-semibold not-italic text-[#1F3A2E]/55">Ehsan · founder</footer>
          </blockquote>
        </div>
      </section>

      <section className="bg-[#C4442A] text-[#FAF6EE]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-5 py-16 sm:flex-row sm:items-center sm:px-8">
          <div><p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#FAF6EE]/65">Need the syllabus first?</p><h2 className="school-editorial mt-3 max-w-2xl text-5xl leading-none">Ask for the curriculum, price and a sample lesson.</h2></div>
          <a href="mailto:ehsan@skillies.ai?subject=Skillies%20School%20curriculum" className="shrink-0 rounded-lg bg-[#FAF6EE] px-6 py-3.5 font-semibold text-[#1F3A2E] shadow-[4px_4px_0_#1F3A2E] transition-transform hover:-translate-y-0.5">Email Ehsan</a>
        </div>
      </section>

      <SchoolFooter />
    </main>
  );
}
