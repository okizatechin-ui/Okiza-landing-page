"use client";

import { APP_REGISTER_URL, CALENDLY_URL } from "@/lib/config";
import { Check, Sparkles, ArrowRight, Calendar } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

export default function PricingSection() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  const plans = [
    {
      id: "intern",
      name: "Intern",
      subtitle: "Self-serve monitoring",
      badge: "Entry-level",
      price: 79,
      desc: "For teams that want to monitor visibility and act on their own reports.",
      features: [
        "10 prompts and target pages",
        "200 keywords",
        "10 monitored competitors",
        "Brand mentions and citations",
        "SEO, AEO, and GEO scorecard",
        "Daily runs",
        "One audit report per week",
      ],
      isPopular: false,
      ctaText: "Get started",
      ctaHref: APP_REGISTER_URL,
    },
    {
      id: "manager",
      name: "Manager",
      subtitle: "Guided visibility & content",
      badge: "Most Popular",
      price: 179,
      desc: "For teams that also want personalized content, technical SEO support, and a dedicated manager.",
      features: [
        "20 prompts and target pages",
        "500 keywords",
        "20 monitored competitors",
        "Brand mentions and citation insights",
        "SEO, AEO, and GEO scorecard",
        "15 personalized blogs",
        "Technical SEO fixes agent",
        "Two audit reports per week",
        "Dedicated manager",
      ],
      isPopular: true,
      ctaText: "Get started",
      ctaHref: APP_REGISTER_URL,
    },
  ];

  return (
    <section id="pricing" className="w-full px-6 sm:px-12 md:px-20 py-24 bg-transparent">
      <div className={`border-t pt-20 ${isLight ? "border-zinc-200" : "border-[#262626]"}`}>
        <div className="flex flex-col items-center text-center mb-16">
          <div
            className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border mb-4 ${
              isLight
                ? "border-zinc-200 bg-zinc-100"
                : "border-[#383332] bg-[#1a1716]"
            }`}
          >
            <span
              className={`text-[11px] font-mono tracking-widest uppercase font-bold ${
                isLight ? "text-zinc-600" : "text-[#a8a29e]"
              }`}
            >
              OKIZA PLANS
            </span>
            <span className={isLight ? "text-zinc-400" : "text-[#57534e]"}>•</span>
            <span className={`text-xs font-semibold ${isLight ? "text-zinc-900" : "text-white"}`}>
              Subscription Plans
            </span>
          </div>

          <h2
            className={`font-semibold mb-4 tracking-tight text-3xl sm:text-4xl md:text-[44px] leading-[1.1] ${
              isLight ? "text-zinc-950" : "text-[#ffffff]"
            }`}
          >
            Predictable pricing for exponential growth.
          </h2>
          <p
            className={`text-base max-w-[560px] leading-relaxed ${
              isLight ? "text-zinc-600" : "text-[#a1a1aa]"
            }`}
          >
            Choose between Intern for self-serve visibility tracking or Manager for personalized blogs, technical SEO support, and a dedicated manager.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {plans.map((p) => (
            <div
              key={p.id}
              className={`rounded-2xl p-6 sm:p-8 flex flex-col justify-between border relative transition-all duration-300 ${
                p.isPopular
                  ? isLight
                    ? "bg-white border-zinc-900 shadow-xl scale-[1.02] z-10"
                    : "bg-[#141414] border-[#ffffff] shadow-[0_0_35px_rgba(255,255,255,0.12)] scale-[1.02] z-10"
                  : isLight
                  ? "bg-white border-zinc-200 hover:border-zinc-300 shadow-sm"
                  : "bg-[#111111]/80 border-[#262626] hover:border-[#404040]"
              }`}
            >
              {p.isPopular && (
                <div
                  className={`absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase flex items-center gap-1 shadow-md ${
                    isLight
                      ? "bg-zinc-950 text-white"
                      : "bg-[#ffffff] text-[#000000]"
                  }`}
                >
                  <Sparkles className={`w-3 h-3 ${isLight ? "fill-white" : "fill-black"}`} />
                  <span>{p.badge}</span>
                </div>
              )}

              <div>
                {!p.isPopular && (
                  <span
                    className={`text-[11px] font-mono tracking-wider uppercase font-semibold block mb-2 ${
                      isLight ? "text-zinc-400" : "text-[#71717a]"
                    }`}
                  >
                    {p.badge}
                  </span>
                )}
                <div className="flex items-baseline justify-between mb-1">
                  <h3 className={`text-xl font-bold ${isLight ? "text-zinc-950" : "text-[#ffffff]"}`}>
                    {p.name}
                  </h3>
                </div>
                <span className="text-xs text-sky-600 dark:text-sky-400 font-mono font-semibold block mb-3">
                  {p.subtitle}
                </span>

                {p.comingSoon ? (
                  <div className="py-24 flex items-center justify-center text-center">
                    <span className="text-3xl sm:text-4xl font-bold tracking-tight coming-soon-sweep select-none">
                      Coming Soon
                    </span>
                  </div>
                ) : (
                  <>
                    <p className={`text-xs mb-6 leading-relaxed ${isLight ? "text-zinc-600" : "text-[#a1a1aa]"}`}>
                      {p.desc}
                    </p>

                    <div className="flex items-baseline gap-1 mb-1">
                      <span
                        className={`text-4xl font-extrabold font-mono ${
                          isLight ? "text-zinc-950" : "text-[#ffffff]"
                        }`}
                      >
                        ${p.price}
                      </span>
                      <span className={`text-xs ${isLight ? "text-zinc-500" : "text-[#a1a1aa]"}`}>
                        / month
                      </span>
                    </div>
                    <span className={`text-[11px] block mb-6 ${isLight ? "text-zinc-500" : "text-[#71717a]"}`}>
                      Billed monthly
                    </span>

                    <div className={`flex flex-col gap-3 pt-5 border-t ${isLight ? "border-zinc-200" : "border-[#262626]"}`}>
                      <span
                        className={`text-[11px] font-semibold uppercase tracking-wider mb-1 ${
                          isLight ? "text-zinc-900" : "text-[#ffffff]"
                        }`}
                      >
                        Features included:
                      </span>
                      {p.features.map((f, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-2.5">
                          <div
                            className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                              isLight ? "bg-zinc-100 border border-zinc-200" : "bg-[#ffffff]/10"
                            }`}
                          >
                            <Check
                              className={`w-2.5 h-2.5 ${isLight ? "text-zinc-950" : "text-[#ffffff]"}`}
                              strokeWidth={3}
                            />
                          </div>
                          <span className={`text-xs leading-snug ${isLight ? "text-zinc-700" : "text-[#d4d4d8]"}`}>
                            {f}
                          </span>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>

              {p.comingSoon ? (
                <div className="mt-8 pt-4">
                  <div
                    className={`w-full py-3.5 rounded-xl font-medium text-xs text-center border select-none ${
                      isLight
                        ? "bg-zinc-50 text-zinc-400 border-zinc-200"
                        : "bg-[#161616] text-[#71717a] border-[#262626]"
                    }`}
                  >
                    Available soon
                  </div>
                  <span className={`text-[10px] text-center block mt-2 ${isLight ? "text-zinc-400" : "text-[#52525b]"}`}>
                    Early access opening soon
                  </span>
                </div>
              ) : (
                <div className="mt-8 pt-4">
                  <a
                    href={p.ctaHref}
                    {...(p.ctaNewTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className={`w-full py-3.5 rounded-xl font-semibold text-xs text-center flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      p.isPopular
                        ? isLight
                          ? "bg-zinc-950 hover:bg-black text-white shadow-md"
                          : "bg-[#ffffff] hover:bg-[#e4e4e7] text-[#000000] shadow-[0_0_20px_rgba(255,255,255,0.25)]"
                        : isLight
                        ? "bg-zinc-100 hover:bg-zinc-200 text-zinc-900 border border-zinc-200"
                        : "bg-[#262626] hover:bg-[#333333] text-[#ffffff]"
                    }`}
                  >
                    <span>{p.ctaText}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                  <span className={`text-[10px] text-center block mt-2 ${isLight ? "text-zinc-500" : "text-[#71717a]"}`}>
                    Cancel anytime
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 text-sm font-medium underline underline-offset-4 transition-colors ${
              isLight ? "text-zinc-700 hover:text-black" : "text-[#d4d4d8] hover:text-white"
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span>Book a walkthrough</span>
          </a>
        </div>
      </div>
    </section>
  );
}
