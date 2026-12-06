"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

export const BUYING_FAQS = [
  {
    q: "What is a tracked prompt?",
    a: "A tracked prompt is a real buyer question—such as \"Which running shoes are good for wide feet under ₹5,000?\"—that Okiza checks across supported AI answer engines to record whether your brand or a competitor appeared and which sources were cited.",
  },
  {
    q: "How are target pages counted?",
    a: "Each URL you designate for keyword, SEO, and Answer Engine Optimization (AEO) tracking counts toward your plan limit (10 on Intern, 20 on Manager) alongside your tracked prompts.",
  },
  {
    q: "How do brand mentions differ from citations?",
    a: "A brand mention means the AI answer named your business or a competitor in its response. A citation is a source URL linked in that answer. An engine can name a brand while citing an independent buying guide—or mention a brand with no citation at all.",
  },
  {
    q: "When do checks run, and when do reports arrive?",
    a: "Tracking checks run daily. Compiled audit reports are delivered once each week on Intern and twice each week on Manager.",
  },
  {
    q: "What does the Manager plan deliver?",
    a: "Manager includes 20 prompts and target pages, 500 keywords, 20 monitored competitors, brand mention and citation insights, the SEO/AEO/GEO scorecard, 15 personalized blogs, the Technical SEO fixes agent, two audit reports each week, and a dedicated manager.",
  },
  {
    q: "Are Google Analytics or Google Search Console connections required?",
    a: "No. Okiza runs website crawls, SEO and AEO checks, prompt tracking, and competitor analysis without requiring Google Analytics or Google Search Console access.",
  },
  {
    q: "Can I see a walkthrough before choosing a plan?",
    a: "Yes. You can inspect the sample report on this page or book a live walkthrough with our team to review your site and questions before subscribing.",
  },
];

export default function FAQSection() {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section id="faq" className="w-full px-6 sm:px-10 py-20 bg-transparent">
      <div className={`border-t pt-16 max-w-4xl mx-auto ${isLight ? "border-zinc-200" : "border-[#1f1f23]"}`}>
        <div className="flex flex-col items-center text-center mb-12">
          <p
            className={`text-xs font-mono uppercase tracking-[0.18em] mb-3 ${
              isLight ? "text-zinc-500" : "text-[#a1a1aa]"
            }`}
          >
            Buying questions
          </p>
          <h2
            className={`font-bold mb-3 tracking-tight text-3xl sm:text-4xl leading-[1.1] ${
              isLight ? "text-zinc-950" : "text-white"
            }`}
          >
            Frequently Asked Questions
          </h2>
          <p className={`text-sm max-w-lg ${isLight ? "text-zinc-600" : "text-[#a1a1aa]"}`}>
            Clear answers on prompts, target pages, mentions vs. citations, report cadence, and plans.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {BUYING_FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={faq.q}
                className={`rounded-xl border overflow-hidden transition-all ${
                  isLight
                    ? "border-zinc-200 bg-white shadow-xs"
                    : "border-[#27272a] bg-[#09090b]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className={`w-full flex items-center justify-between p-5 text-left cursor-pointer transition-colors ${
                    isLight ? "hover:bg-zinc-50" : "hover:bg-[#111114]"
                  }`}
                >
                  <span className={`font-semibold text-sm sm:text-base pr-4 ${isLight ? "text-zinc-950" : "text-white"}`}>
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
                    className={`px-5 pb-5 text-sm leading-relaxed border-t pt-3.5 text-left ${
                      isLight ? "text-zinc-600 border-zinc-100" : "text-[#a1a1aa] border-[#1f1f23]"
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
