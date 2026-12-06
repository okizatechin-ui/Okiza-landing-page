"use client";

import { useState } from "react";
import { ArrowRight, ExternalLink, FileText, Search, MessageSquare, BarChart3 } from "lucide-react";
import { SAMPLE_REPORT } from "@/lib/sampleReport";

const TABS = [
  { id: "seo-aeo", label: "SEO & AEO findings", icon: Search },
  { id: "prompts", label: "Prompt tracking & citations", icon: MessageSquare },
  { id: "competitors", label: "Competitor & keyword analysis", icon: BarChart3 },
  { id: "delivery", label: "Audit delivery", icon: FileText },
];

/**
 * Single reusable sample report component used in both:
 * - mode="excerpt" (Hero centerpiece card: light surface against dark hero)
 * - mode="full" (Interactive tabbed walkthrough with keyboard navigation)
 */
export default function SampleReportPreview({ mode = "full", initialTab = "seo-aeo" }) {
  const [activeTab, setActiveTab] = useState(initialTab);
  const { centerpiecePrompt, scorecard, seoAeoFindings, promptTracking, competitorKeywords, auditDelivery } =
    SAMPLE_REPORT;

  const handleTabKeyDown = (e, idx) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      const next = TABS[(idx + 1) % TABS.length];
      setActiveTab(next.id);
      document.getElementById(`tab-${next.id}`)?.focus();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const prev = TABS[(idx - 1 + TABS.length) % TABS.length];
      setActiveTab(prev.id);
      document.getElementById(`tab-${prev.id}`)?.focus();
    }
  };

  if (mode === "excerpt") {
    return (
      <div className="w-full rounded-2xl bg-white text-zinc-950 border border-zinc-200 shadow-[0_24px_70px_rgba(0,0,0,0.65)] overflow-hidden text-left">
        {/* Top bar */}
        <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-zinc-200 bg-zinc-50">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-zinc-900 text-white">
              {SAMPLE_REPORT.label}
            </span>
            <span className="text-xs text-zinc-500 font-medium">
              {SAMPLE_REPORT.brandName} · {SAMPLE_REPORT.domain}
            </span>
          </div>
          <span className="text-[11px] text-zinc-500 font-mono">
            {centerpiecePrompt.engine} · {centerpiecePrompt.checkedAt}
          </span>
        </div>

        {/* Centerpiece Buyer Question */}
        <div className="p-5 sm:p-6 space-y-5">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 mb-1.5">
              Tracked buyer question
            </p>
            <p className="text-lg sm:text-xl font-semibold text-zinc-950 leading-snug">
              &ldquo;{centerpiecePrompt.question}&rdquo;
            </p>
          </div>

          {/* Observed Answer Breakdown */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-3.5">
              <p className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 mb-1">
                Your brand
              </p>
              <p className="text-sm font-semibold text-amber-700">
                {centerpiecePrompt.brandStatus}
              </p>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-3.5">
              <p className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 mb-1">
                Competitor named
              </p>
              <p className="text-sm font-semibold text-zinc-900">
                {centerpiecePrompt.competitorObserved}
              </p>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-3.5">
              <p className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 mb-1">
                Source cited
              </p>
              <p className="text-xs font-medium text-zinc-800 break-all">
                {centerpiecePrompt.citedSource}
              </p>
            </div>
          </div>

          <p className="text-xs text-zinc-600 leading-relaxed border-l-2 border-zinc-300 pl-3">
            An AI answer can name a competitor brand while linking to an independent buying guide as its citation.
          </p>

          {/* First readable finding without clicking */}
          <div className="rounded-xl border border-zinc-200 p-4 bg-white">
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">
                SEO finding · {seoAeoFindings[0].affectedPage}
              </span>
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900">
                {seoAeoFindings[0].status}
              </span>
            </div>
            <p className="text-sm font-semibold text-zinc-950 mb-1">
              {seoAeoFindings[0].check}
            </p>
            <p className="text-xs text-zinc-600 mb-2">
              <strong className="text-zinc-900">Recommendation:</strong> {seoAeoFindings[0].recommendation}
            </p>
            <a
              href="#sample-report"
              className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-950 hover:underline"
            >
              <span>Inspect full sample report</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full rounded-2xl bg-white text-zinc-950 border border-zinc-200 shadow-xl overflow-hidden text-left">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 sm:px-6 py-4 border-b border-zinc-200 bg-zinc-50">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-zinc-900 text-white">
            {SAMPLE_REPORT.label}
          </span>
          <span className="text-sm font-semibold text-zinc-900">
            {SAMPLE_REPORT.brandName} ({SAMPLE_REPORT.domain})
          </span>
          <span className="text-xs text-zinc-500">· {SAMPLE_REPORT.category}</span>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-600 font-mono">
          <span>SEO {scorecard.seoScore}</span>
          <span>·</span>
          <span>AEO {scorecard.aeoStructure}</span>
          <span>·</span>
          <span>GEO {scorecard.geoMentions}</span>
        </div>
      </div>

      {/* Keyboard-accessible Tablist */}
      <div
        role="tablist"
        aria-label="Sample report sections"
        className="flex flex-wrap gap-1.5 px-4 sm:px-6 py-3 border-b border-zinc-200 bg-white"
      >
        {TABS.map((tab, idx) => {
          const Icon = tab.icon;
          const selected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              id={`tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`panel-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 ${
                selected
                  ? "bg-zinc-950 text-white"
                  : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950"
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Panels */}
      <div className="p-5 sm:p-6">
        {activeTab === "seo-aeo" && (
          <div id="panel-seo-aeo" role="tabpanel" aria-labelledby="tab-seo-aeo" className="space-y-4">
            {seoAeoFindings.map((item) => (
              <div key={item.id} className="rounded-xl border border-zinc-200 p-4 sm:p-5 bg-zinc-50/60 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                    {item.type}
                  </span>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900">
                    {item.status}
                  </span>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <h3 className="text-base font-semibold text-zinc-950">{item.check}</h3>
                  <code className="text-xs font-mono text-zinc-600">{item.affectedPage}</code>
                </div>
                <p className="text-sm text-zinc-700 leading-relaxed">
                  <strong className="text-zinc-950">What the report found:</strong> {item.found}
                </p>
                <p className="text-sm text-zinc-700 leading-relaxed bg-white border border-zinc-200 rounded-lg p-3">
                  <strong className="text-zinc-950">Recommendation:</strong> {item.recommendation}
                </p>
              </div>
            ))}
          </div>
        )}

        {activeTab === "prompts" && (
          <div id="panel-prompts" role="tabpanel" aria-labelledby="tab-prompts" className="space-y-3">
            {promptTracking.map((row) => (
              <div key={row.id} className="rounded-xl border border-zinc-200 p-4 bg-zinc-50/60 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-zinc-500">
                  <span>{row.engine}</span>
                  <span>Checked {row.checkedAt}</span>
                </div>
                <p className="text-base font-semibold text-zinc-950">
                  &ldquo;{row.prompt}&rdquo;
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-sm">
                  <div className="rounded-lg bg-white border border-zinc-200 p-3">
                    <span className="block text-[11px] font-mono uppercase text-zinc-500 mb-0.5">
                      Observed mention
                    </span>
                    <span className="font-medium text-zinc-900">{row.mention}</span>
                  </div>
                  <div className="rounded-lg bg-white border border-zinc-200 p-3">
                    <span className="block text-[11px] font-mono uppercase text-zinc-500 mb-0.5">
                      Source cited
                    </span>
                    <span className={`font-medium break-all ${row.hasCitation ? "text-zinc-900" : "text-zinc-500"}`}>
                      {row.citedSource}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "competitors" && (
          <div id="panel-competitors" role="tabpanel" aria-labelledby="tab-competitors" className="space-y-3">
            {competitorKeywords.map((row) => (
              <div key={row.id} className="rounded-xl border border-zinc-200 p-4 sm:p-5 bg-zinc-50/60 space-y-2.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <span className="block text-[11px] font-mono uppercase text-zinc-500 mb-0.5">
                      Tracked keyword &amp; target page
                    </span>
                    <p className="text-sm font-semibold text-zinc-950">{row.keyword}</p>
                    <code className="text-xs font-mono text-zinc-600">{row.targetPage}</code>
                  </div>
                  <div>
                    <span className="block text-[11px] font-mono uppercase text-zinc-500 mb-0.5">
                      Competitor observed
                    </span>
                    <p className="text-sm font-semibold text-zinc-950">{row.competitor}</p>
                    <span className="text-xs text-zinc-600 inline-flex items-center gap-1 break-all">
                      {row.competitorUrl}
                      <ExternalLink className="w-3 h-3 shrink-0" />
                    </span>
                  </div>
                </div>
                <p className="text-sm text-zinc-700 leading-relaxed bg-white border border-zinc-200 rounded-lg p-3">
                  <strong className="text-zinc-950">Observed evidence:</strong> {row.evidence}
                </p>
              </div>
            ))}
          </div>
        )}

        {activeTab === "delivery" && (
          <div id="panel-delivery" role="tabpanel" aria-labelledby="tab-delivery" className="space-y-4">
            <div className="rounded-xl border border-zinc-200 p-4 sm:p-5 bg-zinc-50/60 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-semibold text-zinc-950">
                  What you&apos;ll see in your audit
                </h3>
                <span className="text-xs font-mono text-zinc-600">{auditDelivery.reportingPeriod}</span>
              </div>
              <p className="text-xs text-zinc-600">{auditDelivery.trackingCadence}</p>
              <div className="grid grid-cols-1 gap-2.5 text-sm">
                <div className="rounded-lg bg-white border border-zinc-200 p-3">
                  <span className="block text-[11px] font-mono uppercase text-zinc-500 mb-0.5">Site finding</span>
                  <p className="text-zinc-900">{auditDelivery.siteFinding}</p>
                </div>
                <div className="rounded-lg bg-white border border-zinc-200 p-3">
                  <span className="block text-[11px] font-mono uppercase text-zinc-500 mb-0.5">
                    Competitor &amp; prompt observation
                  </span>
                  <p className="text-zinc-900">{auditDelivery.competitorObservation}</p>
                </div>
                <div className="rounded-lg bg-white border border-zinc-200 p-3">
                  <span className="block text-[11px] font-mono uppercase text-zinc-500 mb-0.5">Next step</span>
                  <p className="text-zinc-900">{auditDelivery.nextStep}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
