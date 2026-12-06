"use client";

import NavBar from "@/components/NavBar";
import OkizaHeroSection from "@/components/OkizaHeroSection";
import ReportShowcaseSections from "@/components/ReportShowcaseSections";
import PricingSection from "@/components/PricingSection";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import { useTheme } from "@/context/ThemeContext";

export default function HomePage() {
  const { theme } = useTheme();

  return (
    <div
      className={`min-h-screen relative transition-colors duration-200 ${
        theme === "light"
          ? "bg-[#ffffff] text-[#09090b] selection:bg-[#09090b] selection:text-[#ffffff]"
          : "bg-[#000000] text-[#ffffff] selection:bg-[#ffffff] selection:text-[#000000]"
      }`}
    >
      <NavBar />

      <main className="relative z-10 flex flex-col w-full">
        {/* 1. Hero & Sample Report Excerpt */}
        <OkizaHeroSection />

        {/* 2. SEO & AEO Findings, 3. Prompt Tracking & Citations, 4. Competitor & Keyword Analysis */}
        <ReportShowcaseSections />

        {/* 5. Two-Plan Pricing (Intern & Manager) */}
        <PricingSection />

        {/* 6. Buying FAQ & Final CTA */}
        <FAQSection />
        <CTASection />
      </main>

      <Footer />
    </div>
  );
}
