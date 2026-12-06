"use client";

import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import DashboardMockup from "@/components/DashboardMockup";
import PricingSection from "@/components/PricingSection";
import CTASection from "@/components/CTASection";
import { useTheme } from "@/context/ThemeContext";
import { APP_REGISTER_URL } from "@/lib/config";
import { ArrowRight } from "lucide-react";

export default function SeoAgentPage() {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const muted = isLight ? "text-zinc-600" : "text-[#a1a1aa]";

  return (
    <div className={`min-h-screen flex flex-col ${isLight ? "bg-white text-zinc-950" : "bg-black text-white"}`}>
      <NavBar />

      <main className="flex-1 max-w-6xl mx-auto w-full px-6 sm:px-10 py-16 space-y-12">
        <div className="max-w-3xl">
          <p className={`text-xs font-mono uppercase tracking-[0.18em] mb-3 ${muted}`}>
            SEO &amp; AEO Audits
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight mb-5">
            SEO and AEO reports that show the exact page and recommendation.
          </h1>
          <p className={`text-base sm:text-lg leading-relaxed mb-8 ${muted}`}>
            Okiza crawls your site to identify Search Engine Optimization (SEO) and Answer Engine Optimization
            (AEO) issues—showing the affected URL, what the audit found, and the recommended fix.
          </p>
          <a
            href={APP_REGISTER_URL}
            className={`inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm ${
              isLight ? "bg-zinc-950 text-white hover:bg-black" : "bg-white text-black hover:bg-zinc-200"
            }`}
          >
            <span>Get started</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <DashboardMockup />
        <PricingSection />
      </main>

      <CTASection />
      <Footer />
    </div>
  );
}
