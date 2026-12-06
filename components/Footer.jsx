"use client";

import Link from "next/link";
import { Sun, Moon } from "lucide-react";
import OkizaLogo from "./OkizaLogo";
import { CONTACT_EMAIL } from "@/lib/config";
import { useTheme } from "@/context/ThemeContext";

export default function Footer() {
  const { theme, setTheme } = useTheme();
  const isLight = theme === "light";

  const linkClass = isLight
    ? "text-[13px] text-zinc-600 hover:text-black transition-colors leading-relaxed"
    : "text-[13px] text-[#a1a1aa] hover:text-[#ffffff] transition-colors leading-relaxed";

  const headerClass = `text-[11px] font-mono tracking-widest uppercase font-semibold mb-4 block ${
    isLight ? "text-zinc-400" : "text-[#71717a]"
  }`;

  const headerMtClass = `text-[11px] font-mono tracking-widest uppercase font-semibold mt-8 mb-4 block ${
    isLight ? "text-zinc-400" : "text-[#71717a]"
  }`;

  return (
    <footer
      className={`relative z-10 w-full border-t transition-colors duration-200 px-6 sm:px-12 md:px-16 pt-16 pb-6 mt-6 ${
        isLight
          ? "border-zinc-200 bg-white text-zinc-600"
          : "border-[#1f1f23] bg-[#000000] text-[#a1a1aa]"
      }`}
    >
      <div className="max-w-7xl mx-auto">
        {/* Main Grid: Brand Column + 3 Link Columns */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-8 lg:gap-12 mb-12">
          {/* Brand Info (Col 1-6 on desktop) */}
          <div className="col-span-2 md:col-span-6 flex flex-col gap-5">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 group w-fit">
              <OkizaLogo size={28} variant={isLight ? "black" : "white"} />
              <span className={`font-semibold text-xl tracking-tight ${isLight ? "text-zinc-950" : "text-[#ffffff]"}`}>
                Okiza
              </span>
            </Link>

            {/* Tagline */}
            <p className={`text-sm max-w-xs leading-relaxed ${isLight ? "text-zinc-600" : "text-[#a1a1aa]"}`}>
              Okiza — the AI platform that helps you get cited in AI answers.
            </p>
          </div>

          {/* Column: USE CASES */}
          <div className="col-span-1 md:col-span-2 flex flex-col">
            <span className={headerClass}>
              USE CASES
            </span>
            <div className="flex flex-col gap-2.5">
              <Link href="/marketing-automation/saas" className={linkClass}>
                SaaS
              </Link>
              <Link href="/marketing-automation/startups" className={linkClass}>
                Startups
              </Link>
              <Link href="/marketing-automation/ecommerce" className={linkClass}>
                Ecommerce
              </Link>
              <Link href="/marketing-automation/agencies" className={linkClass}>
                Agencies
              </Link>
              <Link href="/marketing-automation/services" className={linkClass}>
                Professional Services
              </Link>
              <Link href="/marketing-automation/real-estate" className={linkClass}>
                Real Estate
              </Link>
              <Link href="/marketing-automation/financial-advisors" className={linkClass}>
                Financial Advisors
              </Link>
              <Link href="/marketing-automation/healthcare" className={linkClass}>
                Healthcare
              </Link>
              <Link href="/marketing-automation/recruiters" className={linkClass}>
                Recruiters
              </Link>
              <Link href="/marketing-automation/restaurants" className={linkClass}>
                Restaurants
              </Link>
              <Link href="/marketing-automation/law-firms" className={linkClass}>
                Law Firms
              </Link>
              <Link href="/marketing-automation/small-business" className={linkClass}>
                Small Business
              </Link>
            </div>
          </div>

          {/* Column: PRODUCT */}
          <div className="col-span-1 md:col-span-2 flex flex-col">
            <span className={headerClass}>
              PRODUCT
            </span>
            <div className="flex flex-col gap-2.5">
              <Link href="/#capabilities" className={linkClass}>
                SEO &amp; AEO Reports
              </Link>
              <Link href="/#why-okiza" className={linkClass}>
                Prompt Tracking &amp; Citations
              </Link>
              <Link href="/#competitive" className={linkClass}>
                Competitor &amp; Keyword Analysis
              </Link>
              <Link href="/#showcase" className={linkClass}>
                Sample Report
              </Link>
            </div>
          </div>

          {/* Column: COMPANY */}
          <div className="col-span-1 md:col-span-2 flex flex-col">
            <span className={headerClass}>
              COMPANY
            </span>
            <div className="flex flex-col gap-2.5">
              <Link href="/pricing" className={linkClass}>
                Pricing
              </Link>
              <Link href="/faq" className={linkClass}>
                FAQ
              </Link>
              <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
                Contact
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar (Matching Reference Image 2) */}
        <div
          className={`pt-6 pb-2 border-t flex flex-col lg:flex-row items-center justify-between gap-4 text-xs ${
            isLight ? "border-zinc-200 text-zinc-500" : "border-[#1f1f23] text-[#71717a]"
          }`}
        >
          {/* Copyright */}
          <div>
            Copyright &copy; 2026 StreamOye Pte Ltd. All rights reserved.
          </div>

          {/* Legal Links */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Link href="/privacy" className={`transition-colors ${isLight ? "hover:text-black" : "hover:text-[#ffffff]"}`}>
              Privacy Policy
            </Link>
            <span className={isLight ? "text-zinc-300" : "text-[#3f3f46]"}>&middot;</span>
            <Link href="/terms" className={`transition-colors ${isLight ? "hover:text-black" : "hover:text-[#ffffff]"}`}>
              Terms of Service
            </Link>
            <span className={isLight ? "text-zinc-300" : "text-[#3f3f46]"}>&middot;</span>
            <Link href="/data-deletion" className={`transition-colors ${isLight ? "hover:text-black" : "hover:text-[#ffffff]"}`}>
              Data deletion
            </Link>
          </div>

          {/* Theme Switcher Pill */}
          <div className="flex items-center">
            <div
              className={`inline-flex items-center rounded-full p-0.5 text-xs border transition-colors ${
                isLight
                  ? "bg-zinc-100 border-zinc-200"
                  : "bg-[#18181b] border-[#27272a]"
              }`}
            >
              <button
                type="button"
                onClick={() => setTheme("light")}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full transition-all cursor-pointer ${
                  isLight
                    ? "bg-white text-zinc-950 shadow-xs font-semibold"
                    : "text-zinc-400 hover:text-white"
                }`}
                aria-label="Light mode"
              >
                <Sun className="w-3.5 h-3.5" />
                <span>Light</span>
              </button>
              <button
                type="button"
                onClick={() => setTheme("dark")}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full transition-all cursor-pointer ${
                  !isLight
                    ? "bg-zinc-800 text-white shadow-xs font-semibold"
                    : "text-zinc-500 hover:text-black"
                }`}
                aria-label="Dark mode"
              >
                <Moon className="w-3.5 h-3.5" />
                <span>Dark</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
