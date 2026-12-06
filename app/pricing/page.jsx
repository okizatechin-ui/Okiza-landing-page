"use client";

import { useState, Fragment } from "react";
import Link from "next/link";
import { APP_REGISTER_URL, CALENDLY_URL } from "@/lib/config";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import {
  Check,
  ArrowRight,
  ShieldCheck,
  Zap,
  Sparkles,
  HelpCircle,
  ChevronDown,
  Building2,
  Lock,
  Bot,
} from "lucide-react";

export default function PricingPage() {
  const [openFaq, setOpenFaq] = useState(0);

  const plans = [
    {
      id: "intern",
      name: "Intern",
      subtitle: "Self-serve monitoring",
      badge: "Entry-level",
      price: "$79",
      period: "per month, billed monthly",
      desc: "For teams that want to monitor visibility and act on their own reports.",
      highlight: false,
      ctaText: "Get started",
      ctaHref: APP_REGISTER_URL,
      features: [
        "50 prompts and target pages",
        "200 keywords",
        "10 monitored competitors",
        "Brand mentions and citations",
        "SEO, AEO, and GEO scorecard",
        "Daily runs",
        "One audit report per week",
      ],
    },
    {
      id: "manager",
      name: "Manager",
      subtitle: "Guided visibility & content",
      badge: "MOST POPULAR",
      price: "$179",
      period: "per month, billed monthly",
      desc: "For teams that also want personalized content, technical SEO support, and a dedicated manager.",
      highlight: true,
      ctaText: "Get started",
      ctaHref: APP_REGISTER_URL,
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
    },
  ];

  const comparisonFeatures = [
    {
      category: "Foundations: SEO, AEO & GEO",
      items: [
        { name: "Prompts & Target Pages", intern: "50", manager: "20" },
        { name: "Tracked Keywords", intern: "200", manager: "500" },
        { name: "Monitored Competitors", intern: "10", manager: "20" },
        { name: "Brand Mentions & Citations", intern: true, manager: true },
        { name: "SEO, AEO & GEO Scorecard", intern: true, manager: true },
        { name: "Tracking Run Frequency", intern: "Daily runs", manager: "Daily runs" },
        { name: "Audit Report Delivery", intern: "1 per week", manager: "2 per week" },
      ],
    },
    {
      category: "Content, Technical SEO & Support",
      items: [
        { name: "Personalized Blogs", intern: false, manager: "15 personalized blogs" },
        { name: "Technical SEO Fixes Agent", intern: false, manager: true },
        { name: "Dedicated Manager", intern: false, manager: true },
      ],
    },
  ];

  const faqs = [
    {
      q: "What is the difference between Intern and Manager?",
      a: "Intern ($79/mo) gives you 50 prompts and target pages, 200 keywords, 10 monitored competitors, daily runs, and one audit report per week. Manager ($179/mo) includes 20 prompts and target pages, 500 keywords, 20 monitored competitors, 15 personalized blogs, the Technical SEO fixes agent, two audit reports per week, and a dedicated manager.",
    },
    {
      q: "Are Google Analytics or Google Search Console connections required?",
      a: "No. Okiza runs website crawls, SEO and AEO checks, prompt tracking, and competitor analysis without requiring Google Analytics or Google Search Console access.",
    },
    {
      q: "How do brand mentions differ from citations?",
      a: "A brand mention means an AI answer named your business or a competitor. A citation is a source URL linked in that answer.",
    },
    {
      q: "Can I book a walkthrough before choosing a plan?",
      a: "Yes. Use the Book a walkthrough link to schedule time with our team before subscribing.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#000000] text-[#ededed] font-sans antialiased selection:bg-[#262626] selection:text-white">
      <NavBar />

      <main className="relative pt-12 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
        {/* Top Header Badge */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#1c1917] border border-[#383332] shadow-sm">
            <span className="text-[11px] font-mono tracking-widest text-[#a8a29e] uppercase font-bold">
              OKIZA PLANS
            </span>
            <span className="text-[#57534e]">•</span>
            <span className="inline-flex items-center gap-1.5 text-xs text-white font-medium">
              <Bot className="w-3.5 h-3.5 text-[#38bdf8]" />
              Subscription Plans
            </span>
          </div>
        </div>

        {/* Title & Subheading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">
            Choose between Intern and Manager
          </h1>
          <p className="text-base text-[#a1a1aa] leading-relaxed">
            Self-serve SEO, AEO, and AI visibility tracking on Intern, or add personalized blogs,
            technical SEO support, and a dedicated manager on Manager.
          </p>
        </div>

        {/* Pricing Cards Grid (2 Plans: Intern, Manager) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-24 max-w-4xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`rounded-2xl border p-6 md:p-8 flex flex-col justify-between relative transition-all duration-300 ${
                plan.highlight
                  ? "bg-[#141414] border-white shadow-[0_0_40px_rgba(255,255,255,0.12)] md:-translate-y-2 z-10"
                  : "bg-[#111111]/80 border-[#262626] hover:border-[#404040]"
              }`}
            >
              {plan.badge && (
                <div
                  className={`absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-[10px] font-bold font-mono tracking-widest uppercase flex items-center gap-1 shadow-md ${
                    plan.highlight
                      ? "bg-white text-black"
                      : "bg-[#262626] text-[#a1a1aa] border border-[#3f3f46]"
                  }`}
                >
                  {plan.highlight && <Sparkles className="w-3 h-3 fill-black" />}
                  <span>{plan.badge}</span>
                </div>
              )}

              <div>
                <div className="mb-2">
                  <h3 className="text-xl font-bold text-white tracking-tight">
                    {plan.name}
                  </h3>
                  <span className="text-xs text-[#38bdf8] font-mono font-medium block mt-0.5">
                    {plan.subtitle}
                  </span>
                </div>

                {plan.comingSoon ? (
                  <div className="py-24 flex items-center justify-center text-center">
                    <span className="text-3xl sm:text-4xl font-bold tracking-tight coming-soon-sweep select-none">
                      Coming Soon
                    </span>
                  </div>
                ) : (
                  <>
                    <p className="text-xs text-[#a1a1aa] mb-6 leading-relaxed">
                      {plan.desc}
                    </p>

                    {/* Price Display */}
                    <div className="mb-6 pb-6 border-b border-[#262626]">
                      <div className="flex items-baseline gap-1">
                        <span className="text-4xl md:text-5xl font-extrabold text-white tracking-tight font-mono">
                          {plan.price}
                        </span>
                        <span className="text-xs text-[#a1a1aa]">/ month</span>
                      </div>
                      <span className="text-[11px] text-[#71717a] block mt-1">
                        {plan.period}
                      </span>
                    </div>

                    {/* Features List */}
                    <div className="space-y-3 mb-8">
                      <span className="text-[11px] font-bold text-white uppercase tracking-wider block font-mono">
                        Features Included:
                      </span>
                      {plan.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-2.5">
                          <div className="w-4 h-4 rounded-full bg-white/10 flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-2.5 h-2.5 text-white stroke-[3]" />
                          </div>
                          <span className="text-xs text-[#d4d4d8] leading-snug">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* Card Action CTA */}
              {plan.comingSoon ? (
                <div>
                  <div className="w-full py-3.5 rounded-xl font-medium text-xs flex items-center justify-center bg-[#161616] text-[#71717a] border border-[#262626] select-none">
                    Available soon
                  </div>
                  <span className="text-[10px] text-center text-[#52525b] block mt-2">
                    Early access opening soon
                  </span>
                </div>
              ) : (
                <div>
                  <a
                    href={plan.ctaHref}
                    {...(plan.ctaNewTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className={`w-full py-3.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg ${
                      plan.highlight
                        ? "bg-white hover:bg-[#e4e4e7] text-black shadow-[0_0_20px_rgba(255,255,255,0.25)]"
                        : "bg-[#262626] hover:bg-[#333333] text-white"
                    }`}
                  >
                    <span>{plan.ctaText}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                  <span className="text-[10px] text-center text-[#71717a] block mt-2">
                    Cancel anytime
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Feature Comparison Matrix */}
        <section className="mb-24">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
              Full Plan Feature Comparison
            </h2>
            <p className="text-sm text-[#a1a1aa]">
              Compare capabilities across Intern and Manager.{" "}
              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 text-white"
              >
                Book a walkthrough
              </a>
            </p>
          </div>

          <div className="border border-[#262626] rounded-2xl overflow-hidden bg-[#111111]/80 backdrop-blur-md shadow-2xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs md:text-sm table-fixed">
                <thead>
                  <tr className="border-b border-[#262626] bg-[#141414]">
                    <th className="p-4 md:p-5 font-semibold text-white w-[50%]">
                      Features &amp; Capabilities
                    </th>
                    <th className="p-4 md:p-5 font-semibold text-white text-center w-[25%]">
                      Intern ($79/mo)
                    </th>
                    <th className="p-4 md:p-5 font-semibold text-white text-center w-[25%] bg-white/[0.03]">
                      Manager ($179/mo)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#262626]/70">
                  {comparisonFeatures.map((cat, catIdx) => (
                    <Fragment key={catIdx}>
                      <tr className="bg-[#18181b]/70 border-y border-[#262626]">
                        <td
                          colSpan={3}
                          className="px-4 md:px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-[#a1a1aa]"
                        >
                          {cat.category}
                        </td>
                      </tr>
                      {cat.items.map((item, itemIdx) => (
                        <tr key={itemIdx} className="hover:bg-white/[0.02] transition-colors">
                          <td className="p-4 md:p-5 text-[#d4d4d8] font-medium">
                            {item.name}
                          </td>
                          <td className="p-4 md:p-5 text-center">
                            {typeof item.intern === "boolean" ? (
                              item.intern ? (
                                <div className="flex justify-center">
                                  <div className="w-5 h-5 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
                                    <Check className="w-3.5 h-3.5 text-emerald-400 stroke-[2.5]" />
                                  </div>
                                </div>
                              ) : (
                                <span className="text-[#3f3f46] text-base select-none">—</span>
                              )
                            ) : (
                              <span className="text-xs text-white font-mono font-medium">
                                {item.intern}
                              </span>
                            )}
                          </td>
                          <td className="p-4 md:p-5 text-center bg-white/[0.03]">
                            {typeof item.manager === "boolean" ? (
                              item.manager ? (
                                <div className="flex justify-center">
                                  <div className="w-5 h-5 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
                                    <Check className="w-3.5 h-3.5 text-emerald-400 stroke-[2.5]" />
                                  </div>
                                </div>
                              ) : (
                                <span className="text-[#3f3f46] text-base select-none">—</span>
                              )
                            ) : (
                              <span className="text-xs text-white font-mono font-medium">
                                {item.manager}
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Pricing FAQs Accordion */}
        <section className="max-w-3xl mx-auto mb-20">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-white mb-2">
              Frequently Asked Questions About Billing
            </h2>
            <p className="text-xs text-[#a1a1aa]">
              Everything you need to know about our subscription tiers and free trials.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-xl border border-[#262626] bg-[#141414] overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-4 md:p-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="text-sm font-semibold text-white">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#a1a1aa] shrink-0 transition-transform ${
                        isOpen ? "rotate-180 text-white" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 md:px-5 pb-5 pt-0 border-t border-[#262626]/50">
                      <p className="text-xs text-[#a1a1aa] leading-relaxed mt-3">
                        {faq.a}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Bottom CTA Banner */}
        <div className="p-8 md:p-12 rounded-2xl border border-[#262626] bg-gradient-to-b from-[#141414] to-[#0a0a0a] text-center max-w-2xl mx-auto shadow-2xl">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
            Ready to test Okiza?
          </h2>
          <p className="text-sm text-[#a1a1aa] mb-6">
            Get your instant SEO & GEO audit and start with your 7-day free trial today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/#analyze"
              className="w-full sm:w-auto px-6 py-3 rounded-full bg-white text-black font-semibold text-xs hover:bg-[#e4e4e7] transition-all shadow-[0_0_20px_rgba(255,255,255,0.25)]"
            >
              Analyze Your Website Free
            </Link>
            <Link
              href="/faq"
              className="w-full sm:w-auto px-6 py-3 rounded-full bg-[#18181b] border border-[#262626] text-white font-medium text-xs hover:border-[#383332] transition-all"
            >
              Help Center & FAQ
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
