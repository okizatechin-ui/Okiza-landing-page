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

        {/* Content View: Growth Overview matching app.okiza.live */}
        <div
          className={`flex-1 flex flex-col p-4 sm:p-6 overflow-hidden text-left ${
            isLight ? "bg-white text-zinc-900" : "bg-[#09090b] text-white"
          }`}
        >
          {/* Header */}
          <div className="mb-5">
            <h3 className={`font-semibold text-base sm:text-lg mb-0.5 ${isLight ? "text-zinc-950" : "text-white"}`}>
              Growth overview
            </h3>
            <p className={`text-xs ${isLight ? "text-zinc-500" : "text-[#a1a1aa]"}`}>
              Track how customers find you and review work proposed by your agents.
            </p>
          </div>

          {/* 4 Top Scorecard Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
            {[
              { label: "SITE HEALTH (SEO)", value: "74 / 100", sub: "SEO audit of Dec 5, 2026" },
              { label: "ANSWER READINESS (AEO)", value: "—", sub: "10 sampled pages" },
              { label: "AI MENTION RATE (GEO)", value: "—", sub: "No GEO run yet" },
              { label: "AI CITATION RATE (GEO)", value: "—", sub: "Answers that link to your site" },
            ].map((card) => (
              <div
                key={card.label}
                className={`flex flex-col justify-between p-3.5 rounded-xl border ${
                  isLight ? "border-zinc-200 bg-zinc-50/70" : "border-[#1f1f23] bg-[#0e0e11]"
                }`}
              >
                <span className={`text-[10px] font-mono uppercase tracking-wider ${isLight ? "text-zinc-500" : "text-[#71717a]"}`}>
                  {card.label}
                </span>
                <span className={`font-bold text-xl my-2 ${isLight ? "text-zinc-950" : "text-white"}`}>
                  {card.value}
                </span>
                <span className={`text-[11px] ${isLight ? "text-zinc-500" : "text-[#71717a]"}`}>
                  {card.sub}
                </span>
              </div>
            ))}
          </div>

          {/* 3 Bottom Breakdown Cards: SEO, AEO, GEO */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 flex-1">
            {/* SEO Card */}
            <div
              className={`rounded-xl border p-4 flex flex-col justify-between ${
                isLight ? "border-zinc-200 bg-zinc-50/60" : "border-[#1f1f23] bg-[#0e0e11]"
              }`}
            >
              <div>
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-500 block">
                      SEO
                    </span>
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
                        <span className={isLight ? "text-zinc-600" : "text-[#a1a1aa]"}>{bar.name}</span>
                        <span className="font-mono font-medium">{bar.pct}%</span>
                      </div>
                      <div className={`w-full h-1.5 rounded-full overflow-hidden ${isLight ? "bg-zinc-200" : "bg-[#1f1f23]"}`}>
                        <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${bar.pct}%` }} />
                      </div>
                    </div>
                  ))}
                </div>

                <span className={`text-[10px] font-mono uppercase tracking-wider block mb-2 ${isLight ? "text-zinc-500" : "text-[#71717a]"}`}>
                  TOP SEO FINDINGS
                </span>
                <div className="space-y-1.5">
                  {[
                    "Heading structure needs review",
                    "Supported structured data absent",
                    "Canonical signals need review",
                  ].map((finding) => (
                    <div
                      key={finding}
                      className={`flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg border text-[11px] ${
                        isLight ? "bg-white border-zinc-200" : "bg-[#141417] border-[#26262a]"
                      }`}
                    >
                      <span className="truncate">{finding}</span>
                      <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-400 shrink-0">
                        MEDIUM
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <a
                href={APP_REGISTER_URL}
                className="inline-flex items-center gap-1 text-[11px] font-semibold mt-4 hover:underline"
              >
                Open SEO Intelligence →
              </a>
            </div>

            {/* AEO Card */}
            <div
              className={`rounded-xl border p-4 flex flex-col justify-between ${
                isLight ? "border-zinc-200 bg-zinc-50/60" : "border-[#1f1f23] bg-[#0e0e11]"
              }`}
            >
              <div>
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-sky-400 block">
                      AEO
                    </span>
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
                    <div
                      key={tile.name}
                      className={`flex items-center justify-between px-2.5 py-1.5 rounded-lg border text-[11px] ${
                        isLight ? "bg-white border-zinc-200" : "bg-[#141417] border-[#26262a]"
                      }`}
                    >
                      <span className={isLight ? "text-zinc-500" : "text-[#a1a1aa]"}>{tile.name}</span>
                      <span className="font-mono font-semibold">{tile.val}</span>
                    </div>
                  ))}
                </div>

                <span className={`text-[10px] font-mono uppercase tracking-wider block mb-2 ${isLight ? "text-zinc-500" : "text-[#71717a]"}`}>
                  TOP AEO FINDINGS
                </span>
                <div className="space-y-1.5">
                  {[
                    "Long main content includes a table, list or described...",
                    "Heading levels follow a local hierarchy",
                    "Prose avoids runs of short fragments",
                  ].map((finding) => (
                    <div
                      key={finding}
                      className={`flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg border text-[11px] ${
                        isLight ? "bg-white border-zinc-200" : "bg-[#141417] border-[#26262a]"
                      }`}
                    >
                      <span className="truncate">{finding}</span>
                      <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-sky-500/15 text-sky-400 shrink-0">
                        LOW
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <a
                href={APP_REGISTER_URL}
                className="inline-flex items-center gap-1 text-[11px] font-semibold mt-4 hover:underline"
              >
                Open AEO Audits →
              </a>
            </div>

            {/* GEO Card */}
            <div
              className={`rounded-xl border p-4 flex flex-col justify-between ${
                isLight ? "border-zinc-200 bg-zinc-50/60" : "border-[#1f1f23] bg-[#0e0e11]"
              }`}
            >
              <div>
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-purple-400 block">
                      GEO
                    </span>
                    <h4 className="text-sm font-semibold">AI Engine Visibility</h4>
                  </div>
                  <span className={`text-[11px] font-mono ${isLight ? "text-zinc-500" : "text-[#71717a]"}`}>
                    Avg pos: —
                  </span>
                </div>

                <p className={`text-xs leading-relaxed ${isLight ? "text-zinc-600" : "text-[#a1a1aa]"}`}>
                  Run a GEO visibility check to measure ChatGPT &amp; Perplexity mentions.
                </p>
              </div>

              <a
                href={APP_REGISTER_URL}
                className="inline-flex items-center gap-1 text-[11px] font-semibold mt-4 hover:underline"
              >
                Open GEO Visibility →
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
