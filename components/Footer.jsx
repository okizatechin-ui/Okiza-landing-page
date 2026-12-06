"use client";

import Link from "next/link";
import { Sun, Moon } from "lucide-react";
import OkizaLogo from "./OkizaLogo";
import { CALENDLY_URL, CONTACT_EMAIL } from "@/lib/config";
import { useTheme } from "@/context/ThemeContext";

export default function Footer() {
  const { theme, setTheme } = useTheme();
  const isLight = theme === "light";

  const linkClass = isLight
    ? "text-[13px] text-zinc-600 hover:text-black transition-colors leading-relaxed"
    : "text-[13px] text-[#a1a1aa] hover:text-white transition-colors leading-relaxed";

  const headerClass = `text-[11px] font-mono tracking-widest uppercase font-semibold mb-4 block ${
    isLight ? "text-zinc-400" : "text-[#71717a]"
  }`;

  return (
    <footer
      className={`relative z-10 w-full border-t transition-colors duration-200 px-6 sm:px-10 pt-14 pb-8 ${
        isLight
          ? "border-zinc-200 bg-white text-zinc-600"
          : "border-[#1f1f23] bg-black text-[#a1a1aa]"
      }`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-8 lg:gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-5 flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2.5 w-fit">
              <OkizaLogo size={24} variant={isLight ? "black" : "white"} />
              <span className={`font-bold text-lg tracking-tight ${isLight ? "text-zinc-950" : "text-white"}`}>
                okiza
              </span>
            </Link>
            <p className="text-sm max-w-sm leading-relaxed">
              SEO and AEO audits, AI prompt tracking, brand citations, and competitor analysis.
            </p>
            <div className="text-xs space-y-1">
              <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
                {CONTACT_EMAIL}
              </a>
            </div>
          </div>

          {/* Product */}
          <div className="col-span-1 md:col-span-2 flex flex-col">
            <span className={headerClass}>Product</span>
            <div className="flex flex-col gap-2.5">
              <Link href="/#seo-aeo" className={linkClass}>
                SEO &amp; AEO findings
              </Link>
              <Link href="/#sample-report" className={linkClass}>
                Sample report
              </Link>
              <Link href="/#prompt-tracking" className={linkClass}>
                Prompt tracking
              </Link>
              <Link href="/#competitors" className={linkClass}>
                Competitor analysis
              </Link>
              <Link href="/pricing" className={linkClass}>
                Pricing
              </Link>
            </div>
          </div>

          {/* Capabilities & Guides */}
          <div className="col-span-1 md:col-span-3 flex flex-col">
            <span className={headerClass}>Resources</span>
            <div className="flex flex-col gap-2.5">
              <Link href="/seo-agent" className={linkClass}>
                SEO &amp; AEO Audits
              </Link>
              <Link href="/geo-agent" className={linkClass}>
                GEO Prompt Tracking
              </Link>
              <Link href="/use-cases/saas" className={linkClass}>
                SaaS Visibility
              </Link>
              <Link href="/growth-methodology" className={linkClass}>
                Methodology
              </Link>
              <Link href="/docs" className={linkClass}>
                Documentation
              </Link>
              <Link href="/faq" className={linkClass}>
                FAQ
              </Link>
              <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
                Book a walkthrough
              </a>
            </div>
          </div>

          {/* Legal */}
          <div className="col-span-2 md:col-span-2 flex flex-col">
            <span className={headerClass}>Legal</span>
            <div className="flex flex-col gap-2.5">
              <Link href="/privacy" className={linkClass}>
                Privacy Policy
              </Link>
              <Link href="/terms" className={linkClass}>
                Terms of Service
              </Link>
              <Link href="/data-deletion" className={linkClass}>
                Data Deletion
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className={`pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-4 text-xs ${
            isLight ? "border-zinc-200 text-zinc-500" : "border-[#1f1f23] text-[#71717a]"
          }`}
        >
          <p>&copy; {new Date().getFullYear()} Okiza. All rights reserved.</p>

          <button
            type="button"
            onClick={() => setTheme(isLight ? "dark" : "light")}
            aria-label={isLight ? "Switch to dark theme" : "Switch to light theme"}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium cursor-pointer transition-colors ${
              isLight
                ? "border-zinc-200 text-zinc-700 hover:bg-zinc-100"
                : "border-[#27272a] text-[#a1a1aa] hover:text-white hover:bg-[#18181b]"
            }`}
          >
            {isLight ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
            <span>{isLight ? "Dark mode" : "Light mode"}</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
