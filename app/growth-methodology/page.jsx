"use client";

import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import SampleReportPreview from "@/components/SampleReportPreview";
import { useTheme } from "@/context/ThemeContext";

export default function GrowthMethodologyPage() {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const muted = isLight ? "text-zinc-600" : "text-[#a1a1aa]";
  const card = isLight ? "bg-white border-zinc-200" : "bg-[#09090b] border-[#27272a]";

  return (
    <div className={`min-h-screen flex flex-col ${isLight ? "bg-white text-zinc-950" : "bg-black text-white"}`}>
      <NavBar />

      <main className="flex-1 max-w-5xl mx-auto w-full px-6 sm:px-10 py-16 space-y-12">
        <div className="max-w-3xl">
          <p className={`text-xs font-mono uppercase tracking-[0.18em] mb-3 ${muted}`}>
            Methodology
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight mb-4">
            Evidence-first visibility across search and AI answers.
          </h1>
          <p className={`text-base sm:text-lg leading-relaxed ${muted}`}>
            Okiza separates what we directly observe on your site and in AI answers from recommendations for
            your team—so every finding ties back to a specific page, prompt, or competitor.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className={`rounded-2xl border p-6 space-y-2.5 ${card}`}>
            <h2 className="text-base font-semibold">Search Engine Optimization (SEO)</h2>
            <p className={`text-sm leading-relaxed ${muted}`}>
              Crawls inspect technical signals—canonical tags, status codes, internal links, and page metadata—and
              pair each issue with the affected URL and a clear recommendation.
            </p>
          </div>
          <div className={`rounded-2xl border p-6 space-y-2.5 ${card}`}>
            <h2 className="text-base font-semibold">Answer Engine Optimization (AEO)</h2>
            <p className={`text-sm leading-relaxed ${muted}`}>
              Evaluates page structure, heading hierarchy, and answer clarity so search and AI systems can
              extract accurate information from your target pages.
            </p>
          </div>
          <div className={`rounded-2xl border p-6 space-y-2.5 ${card}`}>
            <h2 className="text-base font-semibold">Generative Engine Optimization (GEO)</h2>
            <p className={`text-sm leading-relaxed ${muted}`}>
              Tracks real buyer prompts across supported AI engines, recording check dates, brand mentions,
              competitor appearances, and linked citation sources.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-bold tracking-tight">Inspect the methodology in practice</h2>
          <SampleReportPreview mode="full" />
        </div>
      </main>

      <CTASection />
      <Footer />
    </div>
  );
}
