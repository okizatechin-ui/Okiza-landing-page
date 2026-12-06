"use client";

import SampleReportPreview from "./SampleReportPreview";
import { SAMPLE_REPORT } from "@/lib/sampleReport";
import { useTheme } from "@/context/ThemeContext";
import { CheckCircle2, FileText } from "lucide-react";

export default function ReportShowcaseSections() {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const { centerpiecePrompt, promptTracking, competitorKeywords, auditDelivery } = SAMPLE_REPORT;

  const sectionBorder = isLight ? "border-zinc-200" : "border-[#1f1f23]";
  const headingColor = isLight ? "text-zinc-950" : "text-white";
  const mutedColor = isLight ? "text-zinc-600" : "text-[#a1a1aa]";
  const cardSurface = isLight
    ? "bg-white border-zinc-200 text-zinc-950"
    : "bg-[#09090b] border-[#27272a] text-white";

  return (
    <>
      {/* 2. SEO and AEO findings + Interactive Sample Report Centerpiece */}
      <section id="sample-report" className={`w-full py-20 px-6 sm:px-10 border-b ${sectionBorder}`}>
        <div id="seo-aeo" className="max-w-6xl mx-auto">
          <div className="max-w-3xl mb-10 text-left">
            <p className={`text-xs font-mono uppercase tracking-[0.18em] mb-3 ${mutedColor}`}>
              Search Engine Optimization (SEO) · Answer Engine Optimization (AEO) · Generative Engine Optimization (GEO)
            </p>
            <h2 className={`text-3xl sm:text-4xl font-bold tracking-tight mb-4 ${headingColor}`}>
              See what an AI answer reveals about your brand.
            </h2>
            <p className={`text-base leading-relaxed ${mutedColor}`}>
              Inspect a complete sample report for {SAMPLE_REPORT.brandName} ({SAMPLE_REPORT.domain})—from
              Search Engine Optimization (SEO) and Answer Engine Optimization (AEO) page checks to
              Generative Engine Optimization (GEO) prompt tracking and weekly audit delivery.
            </p>
          </div>

          <SampleReportPreview mode="full" />
        </div>
      </section>

      {/* 3. Prompt tracking and brand citations */}
      <section id="prompt-tracking" className={`w-full py-20 px-6 sm:px-10 border-b ${sectionBorder}`}>
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 text-left">
            <p className={`text-xs font-mono uppercase tracking-[0.18em] mb-3 ${mutedColor}`}>
              Prompt tracking &amp; brand citations
            </p>
            <h2 className={`text-2xl sm:text-3xl font-bold tracking-tight mb-4 ${headingColor}`}>
              Brand mentions and source citations are tracked separately.
            </h2>
            <p className={`text-sm sm:text-base leading-relaxed mb-4 ${mutedColor}`}>
              An AI engine can recommend a product by name while linking to an independent buying guide—or
              mention a brand with no citation at all. Okiza records both the observed mention and the linked
              source for each tracked buyer prompt.
            </p>
            <p className={`text-xs leading-relaxed ${mutedColor}`}>
              Finding a citation means an AI answer linked to a source; it does not mean Okiza built a backlink.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-3 text-left">
            {promptTracking.map((item) => (
              <div key={item.id} className={`rounded-xl border p-4 sm:p-5 ${cardSurface}`}>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono mb-2">
                  <span className={mutedColor}>{item.engine}</span>
                  <span className={mutedColor}>Checked {item.checkedAt}</span>
                </div>
                <p className={`text-base font-semibold mb-3 ${headingColor}`}>
                  &ldquo;{item.prompt}&rdquo;
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className={`block text-[11px] font-mono uppercase mb-0.5 ${mutedColor}`}>
                      Mention observed
                    </span>
                    <span className="font-medium">{item.mention}</span>
                  </div>
                  <div>
                    <span className={`block text-[11px] font-mono uppercase mb-0.5 ${mutedColor}`}>
                      Source cited
                    </span>
                    <span className={`font-medium break-all ${!item.hasCitation ? mutedColor : ""}`}>
                      {item.citedSource}
                    </span>
                  </div>
                </div>
              </div>
            ))}
            <p className={`text-xs ${mutedColor}`}>
              Sample prompt centerpiece: &ldquo;{centerpiecePrompt.question}&rdquo;
            </p>
          </div>
        </div>
      </section>

      {/* 4. Competitor and keyword analysis + Audit delivery */}
      <section id="competitors" className={`w-full py-20 px-6 sm:px-10 border-b ${sectionBorder}`}>
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 text-left">
              <p className={`text-xs font-mono uppercase tracking-[0.18em] mb-3 ${mutedColor}`}>
                Competitor &amp; keyword analysis
              </p>
              <h2 className={`text-2xl sm:text-3xl font-bold tracking-tight mb-4 ${headingColor}`}>
                See which competitor appeared, on which page, and why.
              </h2>
              <p className={`text-sm sm:text-base leading-relaxed ${mutedColor}`}>
                Each tracked keyword pairs with your target page and the competitor observed in search or AI
                answers—alongside concrete page evidence you can inspect and act on.
              </p>
            </div>

            <div className="lg:col-span-7 space-y-3 text-left">
              {competitorKeywords.map((row) => (
                <div key={row.id} className={`rounded-xl border p-4 sm:p-5 ${cardSurface}`}>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2.5">
                    <div>
                      <span className={`block text-[11px] font-mono uppercase ${mutedColor}`}>
                        Keyword → Target page
                      </span>
                      <p className="text-sm font-semibold">
                        {row.keyword} <span className={`font-mono text-xs ${mutedColor}`}>({row.targetPage})</span>
                      </p>
                    </div>
                    <div className="sm:text-right">
                      <span className={`block text-[11px] font-mono uppercase ${mutedColor}`}>
                        Competitor observed
                      </span>
                      <p className="text-sm font-semibold">{row.competitor}</p>
                    </div>
                  </div>
                  <p className={`text-sm leading-relaxed ${mutedColor}`}>{row.evidence}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Audit delivery excerpt */}
          <div className={`rounded-2xl border p-6 sm:p-8 text-left ${cardSurface}`}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
              <div className="flex items-center gap-2.5">
                <FileText className="w-5 h-5 shrink-0" />
                <h3 className={`text-lg sm:text-xl font-semibold ${headingColor}`}>
                  What you&apos;ll see in your audit
                </h3>
              </div>
              <span className={`text-xs font-mono ${mutedColor}`}>
                {auditDelivery.reportingPeriod}
              </span>
            </div>

            <p className={`text-xs sm:text-sm mb-5 ${mutedColor}`}>
              {auditDelivery.trackingCadence}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className={`rounded-xl border p-4 ${isLight ? "border-zinc-200 bg-zinc-50" : "border-[#1f1f23] bg-[#111114]"}`}>
                <span className={`block text-[11px] font-mono uppercase mb-1.5 ${mutedColor}`}>
                  One site finding
                </span>
                <p>{auditDelivery.siteFinding}</p>
              </div>
              <div className={`rounded-xl border p-4 ${isLight ? "border-zinc-200 bg-zinc-50" : "border-[#1f1f23] bg-[#111114]"}`}>
                <span className={`block text-[11px] font-mono uppercase mb-1.5 ${mutedColor}`}>
                  One prompt observation
                </span>
                <p>{auditDelivery.competitorObservation}</p>
              </div>
              <div className={`rounded-xl border p-4 ${isLight ? "border-zinc-200 bg-zinc-50" : "border-[#1f1f23] bg-[#111114]"}`}>
                <span className={`block text-[11px] font-mono uppercase mb-1.5 ${mutedColor}`}>
                  One recommended next step
                </span>
                <p className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-500" />
                  <span>{auditDelivery.nextStep}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
