"use client";

import { useState } from "react";
import { ArrowRight, Calendar, Check } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { MARKETING_PLANS, WALKTHROUGH_CTA } from "@/lib/plans";

export default function PricingSection() {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const [annual, setAnnual] = useState(true);

  return (
    <section id="pricing" className="w-full px-6 sm:px-10 py-20 bg-transparent">
      <div className={`max-w-5xl mx-auto border-t pt-16 ${isLight ? "border-zinc-200" : "border-[#1f1f23]"}`}>
        <div className="flex flex-col items-center text-center mb-12">
          <p
            className={`text-xs font-mono uppercase tracking-[0.18em] mb-3 ${
              isLight ? "text-zinc-500" : "text-[#a1a1aa]"
            }`}
          >
            Specialized AI agents for audits, tracking, and analysis
          </p>
          <h2
            className={`font-bold mb-4 tracking-tight text-3xl sm:text-4xl leading-[1.1] ${
              isLight ? "text-zinc-950" : "text-white"
            }`}
          >
            Choose the plan that fits your team.
          </h2>
          <p className={`text-base max-w-xl mb-8 ${isLight ? "text-zinc-600" : "text-[#a1a1aa]"}`}>
            Start with self-serve visibility monitoring on Intern, or add personalized blogs, technical SEO
            support, and a dedicated manager on Manager.
          </p>

          {/* Billing Toggle */}
          <div
            className={`inline-flex items-center p-1 rounded-full border ${
              isLight ? "bg-zinc-100 border-zinc-200" : "bg-[#111114] border-[#27272a]"
            }`}
          >
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                !annual
                  ? isLight
                    ? "bg-white text-zinc-950 shadow-xs"
                    : "bg-white text-black"
                  : isLight
                  ? "text-zinc-600"
                  : "text-[#a1a1aa]"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                annual
                  ? isLight
                    ? "bg-white text-zinc-950 shadow-xs"
                    : "bg-white text-black"
                  : isLight
                  ? "text-zinc-600"
                  : "text-[#a1a1aa]"
              }`}
            >
              Annual (Save 20%)
            </button>
          </div>
        </div>

        {/* Two-column Plan Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {MARKETING_PLANS.map((plan) => {
            const displayPrice = annual ? plan.annualMonthlyPrice : plan.monthlyPrice;
            return (
              <div
                key={plan.id}
                className={`rounded-2xl border p-7 sm:p-8 flex flex-col justify-between text-left ${
                  plan.highlight
                    ? isLight
                      ? "bg-zinc-950 text-white border-zinc-950 shadow-xl"
                      : "bg-[#111114] text-white border-white/25 shadow-2xl"
                    : isLight
                    ? "bg-white text-zinc-950 border-zinc-200 shadow-sm"
                    : "bg-[#09090b] text-white border-[#27272a]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <h3 className="text-2xl font-bold">{plan.name}</h3>
                    <span
                      className={`text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full border ${
                        plan.highlight
                          ? "border-white/20 bg-white/10 text-white"
                          : isLight
                          ? "border-zinc-200 bg-zinc-100 text-zinc-700"
                          : "border-[#27272a] bg-[#18181b] text-[#a1a1aa]"
                      }`}
                    >
                      {plan.badge}
                    </span>
                  </div>

                  <p
                    className={`text-sm leading-relaxed mb-6 ${
                      plan.highlight
                        ? "text-zinc-300"
                        : isLight
                        ? "text-zinc-600"
                        : "text-[#a1a1aa]"
                    }`}
                  >
                    {plan.description}
                  </p>

                  <div className="mb-6">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-4xl font-bold">${displayPrice}</span>
                      <span
                        className={`text-sm ${
                          plan.highlight
                            ? "text-zinc-300"
                            : isLight
                            ? "text-zinc-500"
                            : "text-[#a1a1aa]"
                        }`}
                      >
                        / month
                      </span>
                    </div>
                    {annual && (
                      <p
                        className={`text-xs mt-1 ${
                          plan.highlight
                            ? "text-zinc-400"
                            : isLight
                            ? "text-zinc-500"
                            : "text-[#71717a]"
                        }`}
                      >
                        {plan.annualTotalNote}
                      </p>
                    )}
                  </div>

                  <ul className="space-y-3 mb-8 text-sm">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            plan.highlight
                              ? "text-white"
                              : isLight
                              ? "text-zinc-900"
                              : "text-white"
                          }`}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={plan.ctaHref}
                  className={`w-full py-3 px-5 rounded-xl font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors ${
                    plan.highlight
                      ? "bg-white text-black hover:bg-zinc-200"
                      : isLight
                      ? "bg-zinc-950 text-white hover:bg-black"
                      : "bg-white text-black hover:bg-zinc-200"
                  }`}
                >
                  <span>{plan.ctaText}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            );
          })}
        </div>

        {/* Walkthrough link near pricing */}
        <div className="mt-8 text-center">
          <a
            href={WALKTHROUGH_CTA.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 text-sm font-medium underline underline-offset-4 transition-colors ${
              isLight ? "text-zinc-700 hover:text-black" : "text-[#d4d4d8] hover:text-white"
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span>{WALKTHROUGH_CTA.label}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
