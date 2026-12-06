"use client";

import Link from "next/link";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import { useTheme } from "@/context/ThemeContext";
import { APP_REGISTER_URL } from "@/lib/config";
import { Check, X, ArrowRight } from "lucide-react";

export default function WhyOkizaPage() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  const okizaPillars = [
    {
      num: "01",
      title: "Direct execution on every listed LLM",
      desc: "Each of your 10 prompts is tested directly inside ChatGPT, Perplexity, Claude, Gemini, and Google AI Overviews—never approximated through a generic wrapper.",
    },
    {
      num: "02",
      title: "Zero third-party prompt tracking",
      desc: "We don't outsource prompt runs to external tracking vendors or buy resold datasets. Every data point comes straight from the source.",
    },
    {
      num: "03",
      title: "Verified by Okiza's own agents",
      desc: "Our proprietary agents inspect full responses, extract cited URLs, measure brand positioning, and surface competitor mentions natively.",
    },
    {
      num: "04",
      title: "Precision over prompt bloat",
      desc: "Ten high-intent buyer prompts give you actionable signal you can actually act on—instead of 50 noisy variations that obscure what matters.",
    },
  ];

  const thirdPartyFlaws = [
    "Inflated 50-prompt quotas padded with near-duplicate, low-intent queries",
    "Routed through third-party prompt-tracking APIs and middleman scrapers",
    "Cached or sampled snapshots instead of direct, native LLM checks",
    "No proprietary agent layer to verify citations or turn gaps into fixes",
  ];

  const comparisonRows = [
    {
      dimension: "Execution Path",
      okiza: "Direct to listed LLMs via Okiza agents",
      thirdParty: "Third-party proxy / middleman API",
    },
    {
      dimension: "Prompt Selection",
      okiza: "10 high-intent, precision-tested prompts",
      thirdParty: "50+ padded, repetitive variations",
    },
    {
      dimension: "Data Ownership",
      okiza: "100% first-party (0 external trackers)",
      thirdParty: "Resold or aggregated tracking data",
    },
    {
      dimension: "Citation Accuracy",
      okiza: "Verified directly from native model output",
      thirdParty: "Approximate string matching on cached runs",
    },
    {
      dimension: "Downstream Action",
      okiza: "Feeds SEO, AEO & GEO scorecard + fixes",
      thirdParty: "Passive dashboard with no execution",
    },
  ];

  const listedLlms = [
    "ChatGPT",
    "Perplexity",
    "Claude",
    "Gemini",
    "Google AI Overviews",
  ];

  return (
    <div
      className={`min-h-screen flex flex-col transition-colors duration-200 ${
        isLight
          ? "bg-white text-zinc-950 selection:bg-zinc-950 selection:text-white"
          : "bg-[#000000] text-[#ffffff] selection:bg-white selection:text-black"
      }`}
    >
      <NavBar />

      <main className="flex-1 w-full max-w-6xl mx-auto px-6 sm:px-10 pt-32 pb-24">
        {/* Hero Header */}
        <header className="max-w-3xl mb-16">
          <span
            className={`text-xs font-mono font-semibold uppercase tracking-widest block mb-4 ${
              isLight ? "text-zinc-500" : "text-[#a1a1aa]"
            }`}
          >
            Why Okiza · Direct Prompt Architecture
          </span>
          <h1
            className={`text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.1] mb-6 ${
              isLight ? "text-zinc-950" : "text-white"
            }`}
          >
            Why tracking 10 direct prompts beats 50 from a third-party tool.
          </h1>
          <p
            className={`text-base sm:text-lg leading-relaxed mb-8 ${
              isLight ? "text-zinc-600" : "text-[#a1a1aa]"
            }`}
          >
            Most platforms sell you 50 or 100 prompts to make their plans look
            larger—while running them through third-party tracking APIs. At
            Okiza, our 10 prompts are direct quality prompts, tested natively
            across all listed LLMs by our own agents.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={APP_REGISTER_URL}
              className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-semibold transition-all ${
                isLight
                  ? "bg-zinc-950 text-white hover:bg-black"
                  : "bg-white text-black hover:bg-[#e4e4e7]"
              }`}
            >
              <span>Start Tracking Directly</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
            <Link
              href="/pricing"
              className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-semibold border transition-all ${
                isLight
                  ? "bg-zinc-50 text-zinc-900 border-zinc-200 hover:bg-zinc-100"
                  : "bg-[#111111] text-white border-[#262626] hover:border-[#404040]"
              }`}
            >
              <span>View Pricing Plans</span>
            </Link>
          </div>
        </header>

        {/* Core 4 Pillars */}
        <section className="mb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {okizaPillars.map((pillar) => (
              <div
                key={pillar.num}
                className={`rounded-2xl border p-7 transition-colors ${
                  isLight
                    ? "bg-white border-zinc-200"
                    : "bg-[#111111]/80 border-[#262626]"
                }`}
              >
                <span
                  className={`text-xs font-mono font-bold block mb-3 ${
                    isLight ? "text-zinc-400" : "text-[#71717a]"
                  }`}
                >
                  {pillar.num}
                </span>
                <h2
                  className={`text-lg font-semibold mb-2 tracking-tight ${
                    isLight ? "text-zinc-950" : "text-white"
                  }`}
                >
                  {pillar.title}
                </h2>
                <p
                  className={`text-sm leading-relaxed ${
                    isLight ? "text-zinc-600" : "text-[#a1a1aa]"
                  }`}
                >
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Side-by-Side Contrast */}
        <section className="mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div
              className={`lg:col-span-7 rounded-2xl border p-7 sm:p-9 flex flex-col justify-between ${
                isLight
                  ? "bg-white border-zinc-900 shadow-sm"
                  : "bg-[#111111] border-[#3f3f46]"
              }`}
            >
              <div>
                <span
                  className={`text-[11px] font-mono uppercase tracking-widest font-semibold block mb-1 ${
                    isLight ? "text-zinc-500" : "text-[#a1a1aa]"
                  }`}
                >
                  Okiza Native Approach
                </span>
                <h3
                  className={`text-2xl font-semibold tracking-tight mb-6 ${
                    isLight ? "text-zinc-950" : "text-white"
                  }`}
                >
                  10 Direct Quality Prompts
                </h3>

                <div className="space-y-4">
                  {[
                    "Every prompt is tested directly across all listed LLMs",
                    "Zero third-party prompt tracking or external data resellers",
                    "Own proprietary agents capture citations and brand mentions",
                    "Focused on the 10 buyer queries that actually drive pipeline",
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div
                        className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                          isLight
                            ? "bg-zinc-950 text-white"
                            : "bg-white text-black"
                        }`}
                      >
                        <Check className="w-3 h-3" strokeWidth={3} />
                      </div>
                      <span
                        className={`text-sm leading-relaxed ${
                          isLight ? "text-zinc-700" : "text-[#d4d4d8]"
                        }`}
                      >
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className={`mt-8 pt-6 border-t flex flex-wrap items-center gap-2 ${
                  isLight ? "border-zinc-200" : "border-[#262626]"
                }`}
              >
                <span
                  className={`text-[11px] font-mono uppercase tracking-wider mr-1 ${
                    isLight ? "text-zinc-500" : "text-[#71717a]"
                  }`}
                >
                  Listed LLMs:
                </span>
                {listedLlms.map((llm) => (
                  <span
                    key={llm}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-mono border ${
                      isLight
                        ? "bg-zinc-50 text-zinc-700 border-zinc-200"
                        : "bg-[#18181b] text-[#d4d4d8] border-[#27272a]"
                    }`}
                  >
                    {llm}
                  </span>
                ))}
              </div>
            </div>

            <div
              className={`lg:col-span-5 rounded-2xl border p-7 sm:p-9 flex flex-col justify-between ${
                isLight
                  ? "bg-zinc-50 border-zinc-200"
                  : "bg-[#0a0a0a] border-[#262626]"
              }`}
            >
              <div>
                <span
                  className={`text-[11px] font-mono uppercase tracking-widest font-semibold block mb-1 ${
                    isLight ? "text-zinc-400" : "text-[#71717a]"
                  }`}
                >
                  Third-Party Trackers
                </span>
                <h3
                  className={`text-2xl font-semibold tracking-tight mb-6 ${
                    isLight ? "text-zinc-600" : "text-[#a1a1aa]"
                  }`}
                >
                  50+ Proxied Prompts
                </h3>

                <div className="space-y-4">
                  {thirdPartyFlaws.map((flaw, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div
                        className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 border ${
                          isLight
                            ? "bg-zinc-100 border-zinc-300 text-zinc-400"
                            : "bg-[#18181b] border-[#27272a] text-[#52525b]"
                        }`}
                      >
                        <X className="w-3 h-3" strokeWidth={2.5} />
                      </div>
                      <span
                        className={`text-sm leading-relaxed ${
                          isLight ? "text-zinc-500" : "text-[#71717a]"
                        }`}
                      >
                        {flaw}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className={`mt-8 pt-5 border-t text-xs font-mono ${
                  isLight
                    ? "border-zinc-200 text-zinc-500"
                    : "border-[#262626] text-[#71717a]"
                }`}
              >
                Quantity can&apos;t compensate for indirect data.
              </div>
            </div>
          </div>
        </section>

        {/* Architectural Comparison Table */}
        <section className="mb-20">
          <h2
            className={`text-xl sm:text-2xl font-semibold tracking-tight mb-6 ${
              isLight ? "text-zinc-950" : "text-white"
            }`}
          >
            Direct vs. Third-Party Prompt Tracking
          </h2>

          <div
            className={`rounded-2xl border overflow-hidden ${
              isLight
                ? "border-zinc-200 bg-white"
                : "border-[#262626] bg-[#111111]/80"
            }`}
          >
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr
                    className={`border-b ${
                      isLight
                        ? "border-zinc-200 bg-zinc-50"
                        : "border-[#262626] bg-[#141414]"
                    }`}
                  >
                    <th className="p-4 sm:p-5 font-semibold w-[28%]">
                      Dimension
                    </th>
                    <th className="p-4 sm:p-5 font-semibold w-[36%]">
                      Okiza (10 Direct Prompts)
                    </th>
                    <th
                      className={`p-4 sm:p-5 font-semibold w-[36%] ${
                        isLight ? "text-zinc-500" : "text-[#71717a]"
                      }`}
                    >
                      Third-Party Tools (50+ Prompts)
                    </th>
                  </tr>
                </thead>
                <tbody
                  className={`divide-y ${
                    isLight ? "divide-zinc-200" : "divide-[#262626]/70"
                  }`}
                >
                  {comparisonRows.map((row) => (
                    <tr key={row.dimension}>
                      <td className="p-4 sm:p-5 font-medium">
                        {row.dimension}
                      </td>
                      <td
                        className={`p-4 sm:p-5 font-medium ${
                          isLight ? "text-zinc-950" : "text-white"
                        }`}
                      >
                        {row.okiza}
                      </td>
                      <td
                        className={`p-4 sm:p-5 ${
                          isLight ? "text-zinc-500" : "text-[#71717a]"
                        }`}
                      >
                        {row.thirdParty}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section
          className={`rounded-2xl border p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6 ${
            isLight
              ? "bg-zinc-50 border-zinc-200"
              : "bg-[#111111] border-[#262626]"
          }`}
        >
          <div>
            <h2
              className={`text-xl sm:text-2xl font-semibold tracking-tight mb-2 ${
                isLight ? "text-zinc-950" : "text-white"
              }`}
            >
              Ready for direct AI visibility tracking?
            </h2>
            <p
              className={`text-sm ${
                isLight ? "text-zinc-600" : "text-[#a1a1aa]"
              }`}
            >
              Start with 10 direct prompts on the Intern Plan or scale to 20 with
              a Dedicated Marketing Manager.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/pricing"
              className={`px-5 py-3 rounded-xl text-xs font-semibold border transition-all ${
                isLight
                  ? "bg-white text-zinc-900 border-zinc-200 hover:bg-zinc-100"
                  : "bg-[#1a1a1a] text-white border-[#333333] hover:border-[#52525b]"
              }`}
            >
              Compare Plans
            </Link>
            <a
              href={APP_REGISTER_URL}
              className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-semibold transition-all ${
                isLight
                  ? "bg-zinc-950 text-white hover:bg-black"
                  : "bg-white text-black hover:bg-[#e4e4e7]"
              }`}
            >
              <span>Get Started</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
