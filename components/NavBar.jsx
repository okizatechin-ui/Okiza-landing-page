"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import OkizaLogo from "./OkizaLogo";
import { APP_LOGIN_URL, APP_REGISTER_URL } from "@/lib/config";
import { useTheme } from "@/context/ThemeContext";

const NAV_LINKS = [
  { label: "Product", href: "/#seo-aeo" },
  { label: "Sample report", href: "/#sample-report" },
  { label: "Pricing", href: "/pricing" },
];

export default function NavBar() {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b backdrop-blur-xl transition-colors ${
        isLight
          ? "bg-white/90 border-zinc-200 text-zinc-950"
          : "bg-black/85 border-[#1f1f23] text-white"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="max-w-7xl mx-auto px-6 sm:px-10 h-16 flex items-center justify-between gap-6"
      >
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <OkizaLogo size={24} variant={isLight ? "black" : "white"} />
          <span className="font-bold text-lg tracking-tight">okiza</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`text-sm font-medium transition-colors ${
                isLight
                  ? "text-zinc-600 hover:text-zinc-950"
                  : "text-[#a1a1aa] hover:text-white"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          <a
            href={APP_LOGIN_URL}
            className={`px-3.5 py-2 text-sm font-medium rounded-lg transition-colors ${
              isLight
                ? "text-zinc-700 hover:text-zinc-950 hover:bg-zinc-100"
                : "text-[#d4d4d8] hover:text-white hover:bg-[#18181b]"
            }`}
          >
            Login
          </a>
          <a
            href={APP_REGISTER_URL}
            className={`px-4 py-2 text-sm font-semibold rounded-full transition-colors ${
              isLight
                ? "bg-zinc-950 text-white hover:bg-black"
                : "bg-white text-black hover:bg-zinc-200"
            }`}
          >
            Get started
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          className={`md:hidden p-2 rounded-lg border transition-colors cursor-pointer ${
            isLight
              ? "border-zinc-200 text-zinc-900 hover:bg-zinc-100"
              : "border-[#27272a] text-white hover:bg-[#18181b]"
          }`}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className={`md:hidden border-t px-6 py-5 space-y-3 ${
            isLight
              ? "bg-white border-zinc-200 text-zinc-950"
              : "bg-[#09090b] border-[#1f1f23] text-white"
          }`}
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`block py-2 text-sm font-medium ${
                isLight ? "text-zinc-700 hover:text-black" : "text-[#d4d4d8] hover:text-white"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-3 border-t border-zinc-800/40 flex flex-col gap-2.5">
            <a
              href={APP_LOGIN_URL}
              onClick={() => setMobileOpen(false)}
              className={`w-full text-center py-2.5 text-sm font-medium rounded-full border ${
                isLight
                  ? "border-zinc-300 text-zinc-900"
                  : "border-[#27272a] text-white"
              }`}
            >
              Login
            </a>
            <a
              href={APP_REGISTER_URL}
              onClick={() => setMobileOpen(false)}
              className={`w-full text-center py-2.5 text-sm font-semibold rounded-full ${
                isLight ? "bg-zinc-950 text-white" : "bg-white text-black"
              }`}
            >
              Get started
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
