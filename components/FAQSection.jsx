"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

export default function FAQSection() {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const [openIdx, setOpenIdx] = useState(0);

  const faqs = [
    {
      q: "What is a tracked prompt?",
      a: "A tracked prompt is a buyer question you want to monitor across supported AI engines to see whether your brand or a competitor appears and which sources are cited.",
    },
    {
      q: "How are target pages counted?",
      a: "Each URL you designate for keyword, SEO, and Answer Engine Optimization (AEO) tracking counts toward your plan allowance (10 prompts and target pages on Intern, 20 prompts and target pages on Manager).",
    },
    {
      q: "How do brand mentions differ from citations?",
      a: "A brand mention means the AI answer named your business or a competitor. A citation is a source URL linked in that answer. An engine can name a brand while citing an independent guide—or mention a brand with no source cited.",
    },
    {
      q: "When do checks run, and when do audit reports arrive?",
      a: "Tracking checks run daily across your prompts, keywords, and monitored competitors. Compiled audit reports are delivered once per week on Intern and twice per week on Manager.",
    },
    {
      q: "What does the Manager plan deliver?",
      a: "Manager includes 20 prompts and target pages, 500 keywords, 20 monitored competitors, brand mentions and citation insights, the SEO/AEO/GEO scorecard, 15 personalized blogs, the Technical SEO fixes agent, two audit reports per week, and a dedicated manager.",
    },
    {
      q: "Are Google Analytics or Google Search Console connections required?",
      a: "No. Okiza runs website crawls, SEO and AEO checks, prompt tracking, and competitor analysis without requiring Google Analytics or Google Search Console access.",
    },
  ];

  return (
    <section id="faq" className="w-full px-6 sm:px-12 md:px-20 py-20 bg-transparent">
      <div className={`border-t pt-20 max-w-4xl mx-auto ${isLight ? "border-zinc-200" : "border-[#262626]"}`}>
        <div className="flex flex-col items-center text-center mb-14">
          <p
            className={`text-xs font-semibold tracking-widest uppercase mb-4 ${
              isLight ? "text-zinc-500" : "text-[#ffffff]"
            }`}
          >
            Got Questions?
          </p>
          <h2
            className={`font-semibold mb-4 tracking-tight text-3xl sm:text-4xl leading-[1.1] ${
              isLight ? "text-zinc-950" : "text-[#ffffff]"
            }`}
          >
            Frequently Asked Questions
          </h2>
          <p className={`text-sm max-w-md ${isLight ? "text-zinc-600" : "text-[#a1a1aa]"}`}>
            Clear answers on prompts, target pages, citations, report cadence, and plans.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className={`rounded-xl border overflow-hidden transition-all ${
                  isLight
                    ? "border-zinc-200 bg-white hover:border-zinc-300 shadow-xs"
                    : "border-[#262626] bg-[#111111]"
                }`}
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className={`w-full flex items-center justify-between p-5 text-left cursor-pointer transition-colors ${
                    isLight ? "hover:bg-zinc-50" : "hover:bg-[#18181b]"
                  }`}
                >
                  <span
                    className={`font-semibold text-sm sm:text-base pr-4 ${
                      isLight ? "text-zinc-950" : "text-[#ffffff]"
                    }`}
                  >
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    } ${isLight ? "text-zinc-700" : "text-[#a1a1aa]"}`}
                  />
                </button>
                {isOpen && (
                  <div
                    className={`px-5 pb-5 pt-1 text-xs sm:text-sm leading-relaxed border-t ${
                      isLight
                        ? "text-zinc-600 border-zinc-100"
                        : "text-[#a1a1aa] border-[#262626]/60"
                    }`}
                  >
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
