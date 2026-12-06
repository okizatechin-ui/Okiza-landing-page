"use client";

import { Check, X } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

export default function WhyOkizaSection() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  const okizaPoints = [
    {
      title: "Directly tested across listed LLMs",
      desc: "Every prompt runs natively against each listed model rather than relying on estimated or cached outputs.",
    },
    {
      title: "Zero third-party prompt tracking",
      desc: "We never outsource prompt execution or buy resold tracking data from external aggregators.",
    },
    {
      title: "Powered by our own agents",
      desc: "Okiza's proprietary agents query platforms directly to verify citations, rankings, and brand mentions.",
    },
    {
      title: "Signal over prompt bloat",
      desc: "Ten high-intent, precision-tested prompts surface real buyer visibility instead of vanity metrics.",
    },
  ];

  const legacyPoints = [
    "Inflated 50–100 prompt quotas padded with low-intent variations",
    "Relies on third-party prompt tracking and scraped middleman APIs",
    "Sampled or delayed snapshots instead of direct platform checks",
    "No proprietary agent verification behind the reported numbers",
  ];

  const listedLlms = [
    "ChatGPT",
    "Perplexity",
    "Claude",
    "Gemini",
    "Google AI Overviews",
  ];

  return (
    <section
      id="why-okiza"
      className="w-full px-6 sm:px-12 md:px-20 py-20 bg-transparent"
      data-component="@components/WhyOkizaSection.jsx"
    >
      <div className={`border-t pt-20 ${isLight ? "border-zinc-200" : "border-[#262626]"}`}>
        {/* Header */}
        <div className="max-w-3xl mb-14">
          <p
            className={`text-xs font-mono font-semibold tracking-widest uppercase mb-4 ${isLight ? "text-zinc-500" : "text-[#a1a1aa]"
              }`}
          >
            Why Okiza
          </p>
          <h2
            className={`font-semibold mb-5 tracking-tight text-3xl sm:text-4xl md:text-[42px] leading-[1.12] ${isLight ? "text-zinc-950" : "text-[#ffffff]"
              }`}
          >
            Our 10 prompts outperform 100 from anyone else.
          </h2>
          <p
            className={`text-base sm:text-[17px] leading-relaxed ${isLight ? "text-zinc-600" : "text-[#a1a1aa]"
              }`}
          >
            Other tools advertise 50 or 100 prompts routed through third-party trackers.
            At Okiza, every prompt is a direct quality prompt—tested natively across all
            listed LLMs by our own agents.
          </p>
        </div>

        {/* Comparison Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Okiza Direct Approach (7 cols) */}
          <div
            className={`lg:col-span-7 rounded-2xl border p-7 sm:p-9 flex flex-col justify-between ${isLight
              ? "bg-white border-zinc-900 shadow-sm"
              : "bg-[#111111]/90 border-[#3f3f46]"
              }`}
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-7 border-b border-dashed border-zinc-200 dark:border-[#262626]">
                <div>
                  <span
                    className={`text-[11px] font-mono uppercase tracking-widest font-semibold block mb-1 ${isLight ? "text-zinc-500" : "text-[#a1a1aa]"
                      }`}
                  >
                    Okiza Native Architecture
                  </span>
                  <h3
                    className={`text-xl sm:text-2xl font-semibold tracking-tight ${isLight ? "text-zinc-950" : "text-white"
                      }`}
                  >
                    10 Direct Quality Prompts
                  </h3>
                </div>
                <div
                  className={`px-3 py-1.5 rounded-lg border text-xs font-mono font-semibold ${isLight
                    ? "bg-zinc-950 text-white border-zinc-950"
                    : "bg-white text-black border-white"
                    }`}
                >
                  Own Agents · Direct Execution
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                {okizaPoints.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${isLight
                        ? "bg-zinc-950 text-white"
                        : "bg-white text-black"
                        }`}
                    >
                      <Check className="w-3 h-3" strokeWidth={3} />
                    </div>
                    <div>
                      <h4
                        className={`text-sm font-semibold mb-1 ${isLight ? "text-zinc-950" : "text-white"
                          }`}
                      >
                        {item.title}
                      </h4>
                      <p
                        className={`text-xs leading-relaxed ${isLight ? "text-zinc-600" : "text-[#a1a1aa]"
                          }`}
                      >
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Listed LLMs Footer */}
            <div
              className={`mt-8 pt-6 border-t flex flex-wrap items-center gap-2 ${isLight ? "border-zinc-200" : "border-[#262626]"
                }`}
            >
              <span
                className={`text-[11px] font-mono uppercase tracking-wider mr-1 ${isLight ? "text-zinc-500" : "text-[#71717a]"
                  }`}
              >
                Tested directly on:
              </span>
              {listedLlms.map((llm) => (
                <span
                  key={llm}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-mono border ${isLight
                    ? "bg-zinc-50 text-zinc-700 border-zinc-200"
                    : "bg-[#18181b] text-[#d4d4d8] border-[#27272a]"
                    }`}
                >
                  {llm}
                </span>
              ))}
            </div>
          </div>

          {/* Typical Tools Contrast (5 cols) */}
          <div
            className={`lg:col-span-5 rounded-2xl border p-7 sm:p-9 flex flex-col justify-between ${isLight
              ? "bg-zinc-50/70 border-zinc-200"
              : "bg-[#0a0a0a] border-[#262626]"
              }`}
          >
            <div>
              <div className="pb-6 mb-7 border-b border-dashed border-zinc-200 dark:border-[#262626]">
                <span
                  className={`text-[11px] font-mono uppercase tracking-widest font-semibold block mb-1 ${isLight ? "text-zinc-400" : "text-[#71717a]"
                    }`}
                >
                  Conventional Platforms
                </span>
                <h3
                  className={`text-xl sm:text-2xl font-semibold tracking-tight ${isLight ? "text-zinc-600" : "text-[#a1a1aa]"
                    }`}
                >
                  50–100 Third-Party Prompts
                </h3>
              </div>

              <div className="space-y-4">
                {legacyPoints.map((point, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 border ${isLight
                        ? "bg-zinc-100 border-zinc-300 text-zinc-400"
                        : "bg-[#18181b] border-[#27272a] text-[#52525b]"
                        }`}
                    >
                      <X className="w-3 h-3" strokeWidth={2.5} />
                    </div>
                    <p
                      className={`text-xs sm:text-[13px] leading-relaxed ${isLight ? "text-zinc-500" : "text-[#71717a]"
                        }`}
                    >
                      {point}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div
              className={`mt-8 pt-5 border-t text-xs font-mono ${isLight
                ? "border-zinc-200 text-zinc-500"
                : "border-[#262626] text-[#71717a]"
                }`}
            >
              More prompts don&apos;t help if the underlying data isn&apos;t direct.
            </div>
          </div>
        </div>

        {/* Bottom Proof Strip */}
        <div
          className={`mt-8 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x rounded-xl border ${isLight
            ? "border-zinc-200 divide-zinc-200 bg-white"
            : "border-[#262626] divide-[#262626] bg-[#0c0c0c]/80"
            }`}
        >
          <div className="px-6 py-5 flex items-baseline justify-between sm:block">
            <span
              className={`text-2xl font-bold font-mono tracking-tight ${isLight ? "text-zinc-950" : "text-white"
                }`}
            >
              10x
            </span>
            <span
              className={`text-xs block sm:mt-1 ${isLight ? "text-zinc-600" : "text-[#a1a1aa]"
                }`}
            >
              Higher signal per prompt than 100-prompt plans
            </span>
          </div>
          <div className="px-6 py-5 flex items-baseline justify-between sm:block">
            <span
              className={`text-2xl font-bold font-mono tracking-tight ${isLight ? "text-zinc-950" : "text-white"
                }`}
            >
              0
            </span>
            <span
              className={`text-xs block sm:mt-1 ${isLight ? "text-zinc-600" : "text-[#a1a1aa]"
                }`}
            >
              Third-party prompt tracking services used
            </span>
          </div>
          <div className="px-6 py-5 flex items-baseline justify-between sm:block">
            <span
              className={`text-2xl font-bold font-mono tracking-tight ${isLight ? "text-zinc-950" : "text-white"
                }`}
            >
              100%
            </span>
            <span
              className={`text-xs block sm:mt-1 ${isLight ? "text-zinc-600" : "text-[#a1a1aa]"
                }`}
            >
              Executed directly by Okiza&apos;s own agents
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
