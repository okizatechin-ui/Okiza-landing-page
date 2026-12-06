"use client";

import NavBar from "@/components/NavBar";
import PricingSection from "@/components/PricingSection";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import { useTheme } from "@/context/ThemeContext";
import { MARKETING_PLANS } from "@/lib/plans";

export default function PricingPage() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  const comparisonPlans = MARKETING_PLANS.filter((p) => !p.comingSoon);

  const comparisonRows = [
    { feature: "Prompts & target pages", intern: "10", manager: "20" },
    { feature: "Keywords tracked", intern: "200", manager: "500" },
    { feature: "Monitored competitors", intern: "10", manager: "20" },
    { feature: "Brand mention & citation tracking", intern: "Included", manager: "Included" },
    { feature: "SEO, AEO & GEO scorecard", intern: "Included", manager: "Included" },
    { feature: "Tracking run frequency", intern: "Daily runs", manager: "Daily runs" },
    { feature: "Audit report delivery", intern: "1 report / week", manager: "2 reports / week" },
    { feature: "Personalized blogs", intern: "—", manager: "15 personalized blogs" },
    { feature: "Technical SEO fixes agent", intern: "—", manager: "Included" },
    { feature: "Dedicated manager", intern: "—", manager: "Included" },
  ];

  return (
    <div
      className={`min-h-screen flex flex-col ${
        isLight ? "bg-white text-zinc-950" : "bg-black text-white"
      }`}
    >
      <NavBar />

      <main className="flex-1">
        <PricingSection />

        {/* Clean Plan Comparison Table */}
        <section className="max-w-5xl mx-auto px-6 sm:px-10 pb-16">
          <div
            className={`rounded-2xl border overflow-hidden ${
              isLight ? "border-zinc-200 bg-white" : "border-[#27272a] bg-[#09090b]"
            }`}
          >
            <div className={`px-6 py-4 border-b ${isLight ? "border-zinc-200 bg-zinc-50" : "border-[#1f1f23] bg-[#111114]"}`}>
              <h2 className="text-lg font-semibold text-left">Plan comparison</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className={`border-b ${isLight ? "border-zinc-200 text-zinc-500" : "border-[#1f1f23] text-[#a1a1aa]"}`}>
                    <th className="py-3.5 px-6 font-medium">Deliverable</th>
                    {comparisonPlans.map((plan) => (
                      <th key={plan.id} className="py-3.5 px-6 font-semibold">
                        {plan.name} ({plan.priceLabel}/mo)
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row) => (
                    <tr
                      key={row.feature}
                      className={`border-b last:border-b-0 ${
                        isLight ? "border-zinc-100" : "border-[#1f1f23]"
                      }`}
                    >
                      <td className="py-3.5 px-6 font-medium">{row.feature}</td>
                      <td className={`py-3.5 px-6 ${isLight ? "text-zinc-600" : "text-[#d4d4d8]"}`}>
                        {row.intern}
                      </td>
                      <td className={`py-3.5 px-6 ${isLight ? "text-zinc-900 font-medium" : "text-white font-medium"}`}>
                        {row.manager}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <FAQSection />
        <CTASection />
      </main>

      <Footer />
    </div>
  );
}
