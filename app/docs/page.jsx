"use client";

import Link from "next/link";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import { useTheme } from "@/context/ThemeContext";
import { APP_REGISTER_URL } from "@/lib/config";
import { ArrowRight, CheckCircle2, Info } from "lucide-react";

export default function DocsPage() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  const muted = isLight ? "text-zinc-600" : "text-[#a1a1aa]";
  const card = isLight
    ? "bg-white border-zinc-200 text-zinc-950"
    : "bg-[#09090b] border-[#27272a] text-white";

  return (
    <div className={`min-h-screen flex flex-col ${isLight ? "bg-white text-zinc-950" : "bg-black text-white"}`}>
      <NavBar />

      <main className="flex-1 max-w-4xl mx-auto w-full px-6 sm:px-10 py-16 space-y-10">
        <div>
          <p className={`text-xs font-mono uppercase tracking-[0.18em] mb-3 ${muted}`}>
            Documentation
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            How Okiza audits, tracks, and delivers reports
          </h1>
          <p className={`text-base leading-relaxed ${muted}`}>
            An overview of what Okiza checks on your website, how AI prompt tracking and brand citations are
            recorded, and what arrives in your weekly or twice-weekly audit report.
          </p>
        </div>

        {/* Notice on API availability */}
        <div
          className={`rounded-xl border p-4 sm:p-5 flex items-start gap-3 ${
            isLight ? "bg-zinc-50 border-zinc-200" : "bg-[#111114] border-[#27272a]"
          }`}
        >
          <Info className="w-5 h-5 shrink-0 mt-0.5" />
          <div className="text-sm space-y-1">
            <p className="font-semibold">Workspace access &amp; API availability</p>
            <p className={muted}>
              Okiza is currently used through the web workspace at{" "}
              <a href={APP_REGISTER_URL} className="underline underline-offset-2">
                app.okiza.live
              </a>
              . Public REST API keys, webhooks, and automated GitHub pull-request deployments are not currently
              available.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className={`rounded-2xl border p-6 space-y-3 ${card}`}>
            <h2 className="text-lg font-semibold">1. SEO &amp; AEO site checks</h2>
            <p className={`text-sm leading-relaxed ${muted}`}>
              Okiza crawls your website pages to inspect Search Engine Optimization (SEO) fundamentals—such as
              canonical tags, broken links, and metadata—alongside Answer Engine Optimization (AEO) structure
              signals such as heading hierarchy and extractable content blocks.
            </p>
            <p className={`text-xs ${muted}`}>
              Each finding includes the affected page, what was observed, and a recommended next step.
            </p>
          </div>

          <div className={`rounded-2xl border p-6 space-y-3 ${card}`}>
            <h2 className="text-lg font-semibold">2. Prompt tracking &amp; brand citations</h2>
            <p className={`text-sm leading-relaxed ${muted}`}>
              For each tracked buyer question, Okiza records the answer engine checked, the check date, whether
              your brand or a competitor was named, and which source URL (if any) was linked as a citation.
            </p>
            <p className={`text-xs ${muted}`}>
              If an answer names a brand without linking a source, Okiza marks it as &ldquo;No source cited.&rdquo;
            </p>
          </div>

          <div className={`rounded-2xl border p-6 space-y-3 ${card}`}>
            <h2 className="text-lg font-semibold">3. Competitor &amp; keyword analysis</h2>
            <p className={`text-sm leading-relaxed ${muted}`}>
              Pair tracked keywords with your target pages and compare them against monitored competitors
              (up to 10 on Intern, 20 on Manager) using observable page evidence.
            </p>
          </div>

          <div className={`rounded-2xl border p-6 space-y-3 ${card}`}>
            <h2 className="text-lg font-semibold">4. Tracking runs vs. report delivery</h2>
            <ul className={`text-sm space-y-2 ${muted}`}>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-500" />
                <span>Tracking checks run daily across your prompts, keywords, and monitored competitors.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-500" />
                <span>Compiled audit reports are delivered once each week on Intern and twice each week on Manager.</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <Link
            href="/#sample-report"
            className={`inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4`}
          >
            <span>Inspect the sample report</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link href="/pricing" className={`text-sm font-medium ${muted} hover:underline`}>
            Compare Intern and Manager plans
          </Link>
        </div>
      </main>

      <CTASection />
      <Footer />
    </div>
  );
}
