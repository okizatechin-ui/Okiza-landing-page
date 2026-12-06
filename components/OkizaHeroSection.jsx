"use client";

import { ArrowRight } from "lucide-react";
import { APP_REGISTER_URL } from "@/lib/config";
import SampleReportPreview from "./SampleReportPreview";

export default function OkizaHeroSection() {
  return (
    <section className="w-full bg-black text-white pt-14 pb-16 sm:pt-20 sm:pb-24 px-6 sm:px-10 border-b border-[#1f1f23]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: Headline, Supporting Copy & CTAs */}
        <div className="lg:col-span-5 text-left">
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#a1a1aa] mb-5">
            SEO · AEO · AI Prompt &amp; Citation Tracking
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-[-0.03em] leading-[1.06] text-white mb-6">
            When buyers search, does your brand show up?
          </h1>

          <p className="text-base sm:text-lg text-[#a1a1aa] leading-relaxed mb-8 max-w-xl">
            See what your SEO and AEO reports uncover. Track the questions buyers ask AI,
            see which sources get cited, and compare your visibility with competitors.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#sample-report"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-semibold text-sm hover:bg-zinc-200 transition-colors"
            >
              <span>View a sample report</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={APP_REGISTER_URL}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#3f3f46] text-white font-semibold text-sm hover:bg-[#18181b] transition-colors"
            >
              <span>Get started</span>
            </a>
          </div>
        </div>

        {/* Right (Desktop) / Below (Mobile): Legible Light Report Excerpt */}
        <div className="lg:col-span-7">
          <SampleReportPreview mode="excerpt" />
        </div>
      </div>
    </section>
  );
}
