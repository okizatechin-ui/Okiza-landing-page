"use client";

import { useState } from "react";
import OkizaLogo from "./OkizaLogo";
import { useTheme } from "@/context/ThemeContext";
import { APP_REGISTER_URL } from "@/lib/config";
import {
  LayoutDashboard,
  Lightbulb,
  Sparkles,
  SearchCheck,
  Swords,
  PenLine,
  FileBarChart,
  Settings,
} from "lucide-react";

export default function DashboardMockup() {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const [activeTab, setActiveTab] = useState("overview");

  const navItems = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "opportunities", label: "Opportunities", icon: Lightbulb },
    { id: "ai-visibility", label: "AI Visibility", icon: Sparkles },
    { id: "seo-intelligence", label: "SEO Intelligence", icon: SearchCheck },
    { id: "competitors", label: "Competitors", icon: Swords },
    { id: "blog-studio", label: "Blog Studio", icon: PenLine },
    { id: "reports", label: "Reports", icon: FileBarChart },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  const cardBg = isLight ? "border-zinc-200 bg-zinc-50/70" : "border-[#1f1f23] bg-[#0e0e11]";
  const innerCardBg = isLight ? "bg-white border-zinc-200" : "bg-[#141417] border-[#26262a]";
  const mutedText = isLight ? "text-zinc-500" : "text-[#a1a1aa]";
  const subtleText = isLight ? "text-zinc-500" : "text-[#71717a]";

  return (
    <div
      className={`w-full rounded-xl border overflow-hidden shadow-2xl transition-all ${
        isLight ? "border-zinc-200 bg-white" : "border-[#262626] bg-[#09090b]"
      }`}
      style={{ fontSize: "12px" }}
      data-component="@components/DashboardMockup.jsx"
    >
      {/* Top Browser Chrome */}
      <div
        className={`h-9 border-b flex items-center justify-between px-4 transition-colors ${
          isLight ? "border-zinc-200 bg-zinc-50" : "border-[#262626] bg-[#141414]"
        }`}
      >
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
        </div>
        <div
          className={`flex items-center gap-1.5 px-3 py-1 rounded text-[11px] font-medium border ${
            isLight
              ? "bg-white border-zinc-200 text-zinc-500"
              : "bg-[#000000] border-[#262626] text-[#a1a1aa]"
          }`}
        >
          <span className="text-emerald-500">🔒</span>
          <span>app.okiza.live/dashboard</span>
        </div>
        <div className="w-12" />
      </div>

      {/* Dashboard Shell */}
      <div className="flex flex-col md:flex-row min-h-[480px]">
        {/* Left Sidebar */}
        <div
          className={`w-full md:w-44 border-b md:border-b-0 md:border-r py-3 md:py-4 flex flex-col gap-1 shrink-0 ${
            isLight ? "border-zinc-200 bg-zinc-50/70" : "border-[#262626] bg-[#0e0e11]"
          }`}
        >
          <div className="px-4 pb-3 mb-1 hidden md:flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div
                className={`w-5 h-5 rounded flex items-center justify-center ${
                  isLight ? "bg-white border border-zinc-200" : "bg-[#18181b]"
                }`}
              >
                <OkizaLogo size={16} variant={isLight ? "black" : "white"} />
              </div>
              <span className={`font-semibold text-[13px] ${isLight ? "text-zinc-950" : "text-[#ffffff]"}`}>
                okiza
              </span>
            </div>
          </div>

          <div className="flex flex-row md:flex-col overflow-x-auto md:overflow-visible gap-0.5 px-2 md:px-0">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2.5 px-3 md:px-4 py-2 transition-all cursor-pointer whitespace-nowrap text-left w-full ${
                    isActive
                      ? isLight
                        ? "text-zinc-950 bg-zinc-100 font-semibold md:border-l-2 md:border-zinc-950"
                        : "text-[#ffffff] bg-[#ffffff]/[0.08] md:border-l-2 md:border-[#ffffff]"
                      : isLight
                      ? "text-zinc-600 hover:text-black hover:bg-zinc-100/60 md:border-l-2 md:border-transparent"
                      : "text-[#a1a1aa] hover:text-[#ffffff] hover:bg-[#18181b]/60 md:border-l-2 md:border-transparent"
                  }`}
                >
                  <Icon
                    className={`w-3.5 h-3.5 shrink-0 ${
                      isActive
                        ? isLight ? "text-zinc-950" : "text-[#ffffff]"
                        : isLight ? "text-zinc-400" : "text-[#71717a]"
                    }`}
                  />
                  <span className="text-[11px]">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Content View */}
        <div
          className={`flex-1 flex flex-col p-4 sm:p-6 overflow-hidden text-left ${
            isLight ? "bg-white text-zinc-900" : "bg-[#09090b] text-white"
          }`}
        >
          {activeTab === "overview" && (
            <>
              <div className="mb-5">
                <h3 className={`font-semibold text-base sm:text-lg mb-0.5 ${isLight ? "text-zinc-950" : "text-white"}`}>
                  Growth overview
                </h3>
                <p className={`text-xs ${mutedText}`}>
                  Track how customers find you and review work proposed by your agents.
                </p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
                {[
                  { label: "SITE HEALTH (SEO)", value: "74 / 100", sub: "SEO audit of Dec 5, 2026" },
                  { label: "ANSWER READINESS (AEO)", value: "—", sub: "10 sampled pages" },
                  { label: "AI MENTION RATE (GEO)", value: "—", sub: "No GEO run yet" },
                  { label: "AI CITATION RATE (GEO)", value: "—", sub: "Answers that link to your site" },
                ].map((card) => (
                  <div key={card.label} className={`flex flex-col justify-between p-3.5 rounded-xl border ${cardBg}`}>
                    <span className={`text-[10px] font-mono uppercase tracking-wider ${subtleText}`}>{card.label}</span>
                    <span className={`font-bold text-xl my-2 ${isLight ? "text-zinc-950" : "text-white"}`}>{card.value}</span>
                    <span className={`text-[11px] ${subtleText}`}>{card.sub}</span>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 flex-1">
                {/* SEO Card */}
                <div className={`rounded-xl border p-4 flex flex-col justify-between ${cardBg}`}>
                  <div>
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-500 block">SEO</span>
                        <h4 className="text-sm font-semibold">Technical &amp; On-Page</h4>
                      </div>
                      <span className="text-sm font-bold font-mono">74 / 100</span>
                    </div>

                    <div className="space-y-2.5 mb-4">
                      {[
                        { name: "Technical", pct: 79 },
                        { name: "OnPage", pct: 88 },
                        { name: "Aeo", pct: 38 },
                      ].map((bar) => (
                        <div key={bar.name}>
                          <div className="flex justify-between text-[11px] mb-1">
                            <span className={mutedText}>{bar.name}</span>
                            <span className="font-mono font-medium">{bar.pct}%</span>
                          </div>
                          <div className={`w-full h-1.5 rounded-full overflow-hidden ${isLight ? "bg-zinc-200" : "bg-[#1f1f23]"}`}>
                            <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${bar.pct}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>

                    <span className={`text-[10px] font-mono uppercase tracking-wider block mb-2 ${subtleText}`}>
                      TOP SEO FINDINGS
                    </span>
                    <div className="space-y-1.5">
                      {[
                        "Heading structure needs review",
                        "Supported structured data absent",
                        "Canonical signals need review",
                      ].map((finding) => (
                        <div key={finding} className={`flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg border text-[11px] ${innerCardBg}`}>
                          <span className="truncate">{finding}</span>
                          <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-400 shrink-0">
                            MEDIUM
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveTab("seo-intelligence")}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold mt-4 hover:underline cursor-pointer text-left"
                  >
                    Open SEO Intelligence →
                  </button>
                </div>

                {/* AEO Card */}
                <div className={`rounded-xl border p-4 flex flex-col justify-between ${cardBg}`}>
                  <div>
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-sky-400 block">AEO</span>
                        <h4 className="text-sm font-semibold">Answer Engine Readiness</h4>
                      </div>
                      <span className="text-sm font-bold font-mono">—</span>
                    </div>

                    <div className="grid grid-cols-2 gap-1.5 mb-4">
                      {[
                        { name: "Answerability", val: "—" },
                        { name: "Structure", val: "58" },
                        { name: "Entity", val: "—" },
                        { name: "Trust", val: "—" },
                        { name: "Schema", val: "—" },
                        { name: "Access", val: "100" },
                      ].map((tile) => (
                        <div key={tile.name} className={`flex items-center justify-between px-2.5 py-1.5 rounded-lg border text-[11px] ${innerCardBg}`}>
                          <span className={mutedText}>{tile.name}</span>
                          <span className="font-mono font-semibold">{tile.val}</span>
                        </div>
                      ))}
                    </div>

                    <span className={`text-[10px] font-mono uppercase tracking-wider block mb-2 ${subtleText}`}>
                      TOP AEO FINDINGS
                    </span>
                    <div className="space-y-1.5">
                      {[
                        "Long main content includes a table, list or described...",
                        "Heading levels follow a local hierarchy",
                        "Prose avoids runs of short fragments",
                      ].map((finding) => (
                        <div key={finding} className={`flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg border text-[11px] ${innerCardBg}`}>
                          <span className="truncate">{finding}</span>
                          <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-sky-500/15 text-sky-400 shrink-0">
                            LOW
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveTab("ai-visibility")}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold mt-4 hover:underline cursor-pointer text-left"
                  >
                    Open AEO Audits →
                  </button>
                </div>

                {/* GEO Card */}
                <div className={`rounded-xl border p-4 flex flex-col justify-between ${cardBg}`}>
                  <div>
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-purple-400 block">GEO</span>
                        <h4 className="text-sm font-semibold">AI Engine Visibility</h4>
                      </div>
                      <span className={`text-[11px] font-mono ${subtleText}`}>Avg pos: —</span>
                    </div>

                    <p className={`text-xs leading-relaxed ${mutedText}`}>
                      Run a GEO visibility check to measure ChatGPT &amp; Perplexity mentions.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveTab("ai-visibility")}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold mt-4 hover:underline cursor-pointer text-left"
                  >
                    Open GEO Visibility →
                  </button>
                </div>
              </div>
            </>
          )}

          {activeTab === "opportunities" && (
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-base sm:text-lg">Growth opportunities</h3>
                <p className={`text-xs ${mutedText}`}>Prioritized SEO and AEO recommendations from your latest crawl.</p>
              </div>
              <div className="space-y-2.5">
                {[
                  { title: "Add self-referencing canonical tags on product pages", severity: "MEDIUM", page: "/pricing · /seo-agent" },
                  { title: "Fix H2 to H4 heading jump on target landing pages", severity: "MEDIUM", page: "/use-cases/saas" },
                  { title: "Add structured FAQ and Organization schema markup", severity: "LOW", page: "/" },
                ].map((op) => (
                  <div key={op.title} className={`rounded-xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${innerCardBg}`}>
                    <div>
                      <p className="text-sm font-semibold">{op.title}</p>
                      <p className={`text-xs font-mono mt-0.5 ${subtleText}`}>{op.page}</p>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/15 text-amber-400 self-start sm:self-center">
                      {op.severity}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "ai-visibility" && (
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-base sm:text-lg">AI Visibility &amp; Prompt Tracking</h3>
                <p className={`text-xs ${mutedText}`}>Monitor buyer questions, brand mentions, and linked citations.</p>
              </div>
              <div className="space-y-2.5">
                {[
                  { q: "Which SEO and AI visibility tools track brand citations?", engine: "Perplexity", mention: "Tracked", source: "Independent guide cited" },
                  { q: "Best answer engine optimization software for B2B teams", engine: "ChatGPT", mention: "Competitor named", source: "No source cited" },
                  { q: "How to audit website readiness for AI answers", engine: "Gemini", mention: "Tracked", source: "Product page cited" },
                ].map((row) => (
                  <div key={row.q} className={`rounded-xl border p-3.5 space-y-1.5 ${innerCardBg}`}>
                    <div className="flex items-center justify-between text-[11px] font-mono">
                      <span className={mutedText}>{row.engine}</span>
                      <span className="text-emerald-400">{row.mention}</span>
                    </div>
                    <p className="text-xs sm:text-sm font-semibold">&ldquo;{row.q}&rdquo;</p>
                    <p className={`text-[11px] ${subtleText}`}>Citation: {row.source}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "seo-intelligence" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-base sm:text-lg">SEO Intelligence</h3>
                  <p className={`text-xs ${mutedText}`}>Site health breakdown across crawled pages.</p>
                </div>
                <span className="text-lg font-bold font-mono">74 / 100</span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: "Technical", val: "79%" },
                  { label: "OnPage", val: "88%" },
                  { label: "AEO Signals", val: "38%" },
                ].map((s) => (
                  <div key={s.label} className={`rounded-xl border p-3 ${cardBg}`}>
                    <span className={`text-[10px] font-mono uppercase ${subtleText}`}>{s.label}</span>
                    <p className="text-xl font-bold font-mono mt-1">{s.val}</p>
                  </div>
                ))}
              </div>
              <div className={`rounded-xl border p-4 space-y-2 ${innerCardBg}`}>
                <p className="text-xs font-semibold">Recommended next steps</p>
                <p className={`text-xs ${mutedText}`}>1. Review canonical signals on crawled landing routes.</p>
                <p className={`text-xs ${mutedText}`}>2. Resolve skipped heading levels (H2 → H4) for clearer extraction.</p>
              </div>
            </div>
          )}

          {activeTab === "competitors" && (
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-base sm:text-lg">Competitor Analysis</h3>
                <p className={`text-xs ${mutedText}`}>Compare site health and AI prompt appearances against tracked rivals.</p>
              </div>
              <div className="space-y-2">
                {[
                  { name: "Your Site", seo: "74 / 100", status: "Active audit" },
                  { name: "Competitor A", seo: "81 / 100", status: "Named in 3 prompts" },
                  { name: "Competitor B", seo: "69 / 100", status: "Named in 2 prompts" },
                ].map((c) => (
                  <div key={c.name} className={`rounded-xl border p-3.5 flex items-center justify-between ${innerCardBg}`}>
                    <div>
                      <p className="text-sm font-semibold">{c.name}</p>
                      <p className={`text-xs ${subtleText}`}>{c.status}</p>
                    </div>
                    <span className="text-sm font-mono font-semibold">{c.seo}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "blog-studio" && (
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-base sm:text-lg">Personalized Blog Generation</h3>
                <p className={`text-xs ${mutedText}`}>15 personalized blogs included on the Manager plan, linked to audit findings.</p>
              </div>
              <div className={`rounded-xl border p-4 space-y-2 ${innerCardBg}`}>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400">
                  Manager Plan Deliverable
                </span>
                <p className="text-sm font-semibold pt-1">Drafts anchored to your tracked prompts and SEO gaps</p>
                <p className={`text-xs leading-relaxed ${mutedText}`}>
                  Each personalized blog is prepared with your dedicated manager around the buyer questions and
                  competitor gaps surfaced in your workspace.
                </p>
              </div>
            </div>
          )}

          {activeTab === "reports" && (
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-base sm:text-lg">Audit Reports</h3>
                <p className={`text-xs ${mutedText}`}>Delivered once per week on Intern and twice per week on Manager.</p>
              </div>
              <div className="space-y-2">
                {[
                  { title: "Weekly SEO, AEO & GEO Audit Report", date: "Dec 5, 2026", score: "74 / 100" },
                  { title: "Prioritized Technical & Content Findings", date: "Nov 28, 2026", score: "71 / 100" },
                ].map((rep) => (
                  <div key={rep.title} className={`rounded-xl border p-3.5 flex items-center justify-between ${innerCardBg}`}>
                    <div>
                      <p className="text-sm font-semibold">{rep.title}</p>
                      <p className={`text-xs ${subtleText}`}>{rep.date}</p>
                    </div>
                    <span className="text-xs font-mono font-semibold">{rep.score}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "settings" && (
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-base sm:text-lg">Workspace Settings</h3>
                <p className={`text-xs ${mutedText}`}>Manage your tracked domain, prompts, and plan.</p>
              </div>
              <div className={`rounded-xl border p-4 space-y-3 ${innerCardBg}`}>
                <div className="flex items-center justify-between text-xs">
                  <span className={mutedText}>Tracked domain</span>
                  <span className="font-mono font-semibold">yourcompany.com</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className={mutedText}>Tracking cadence</span>
                  <span className="font-mono font-semibold">Daily runs</span>
                </div>
                <a
                  href={APP_REGISTER_URL}
                  className="inline-flex items-center gap-1 text-xs font-semibold underline underline-offset-4 pt-1"
                >
                  Create your workspace →
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
