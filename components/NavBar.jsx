"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import OkizaLogo from "./OkizaLogo";
import { useTheme } from "@/context/ThemeContext";
import { APP_LOGIN_URL, APP_REGISTER_URL } from "@/lib/config";
import {
  ChevronDown,
  Menu,
  X,
  Search,
  Sparkles,
  BarChart3,
  FileText,
  HelpCircle,
  Wrench,
  PenTool,
  Swords,
  Target,
  Layers,
  Rocket,
  ShoppingBag,
  Users,
  Briefcase,
  Store,
  Building2,
  TrendingUp,
  HeartPulse,
  UserPlus,
  Utensils,
  Scale,
  ArrowRight,
} from "lucide-react";

const PRODUCT_ITEMS = [
  {
    title: "SEO Reports",
    desc: "Technical site crawls, issue breakdowns, and audit reports.",
    icon: Search,
    iconColor: "text-[#38bdf8]",
    href: "/#capabilities",
  },
  {
    title: "AEO Analysis",
    desc: "Answer Engine Optimization readiness and structure checks.",
    icon: Sparkles,
    iconColor: "text-[#4ade80]",
    href: "/#capabilities",
  },
  {
    title: "GEO & Prompt Tracking",
    desc: "Track buyer questions, brand mentions, and cited sources.",
    icon: Target,
    iconColor: "text-[#c084fc]",
    href: "/#why-okiza",
  },
  {
    title: "SEO Gaps & Opportunities",
    desc: "Prioritized keyword, content, and ranking gap findings.",
    icon: TrendingUp,
    iconColor: "text-[#fbbf24]",
    href: "/#competitive",
  },
  {
    title: "Technical SEO Fixes",
    desc: "Actionable technical recommendations and patch guidance.",
    icon: Wrench,
    iconColor: "text-[#22d3ee]",
    href: "/#capabilities",
  },
  {
    title: "Blog Generation",
    desc: "15 personalized blogs anchored to your audit findings.",
    icon: PenTool,
    iconColor: "text-[#f472b6]",
    href: "/#pricing",
  },
  {
    title: "Competitor Analysis",
    desc: "Compare where rivals appear across search and AI answers.",
    icon: Swords,
    iconColor: "text-[#fb923c]",
    href: "/#competitive",
  },
  {
    title: "Audit Scorecards",
    desc: "Weekly and twice-weekly SEO, AEO, and GEO scorecards.",
    icon: BarChart3,
    iconColor: "text-[#a78bfa]",
    href: "/#showcase",
  },
];

const USE_CASES_LIST = [
  {
    title: "B2B SaaS",
    desc: "Pipeline from SEO and content.",
    icon: Layers,
    iconColor: "text-[#60a5fa]",
    href: "/use-cases/saas",
  },
  {
    title: "Startups",
    desc: "Zero to your first users.",
    icon: Rocket,
    iconColor: "text-[#fb923c]",
    href: "/use-cases/startups",
  },
  {
    title: "Ecommerce",
    desc: "Visibility across search and AI.",
    icon: ShoppingBag,
    iconColor: "text-[#f472b6]",
    href: "/use-cases/ecommerce",
  },
  {
    title: "Digital Agencies",
    desc: "Run more accounts, one team.",
    icon: Users,
    iconColor: "text-[#c084fc]",
    href: "/use-cases/agencies",
  },
  {
    title: "Professional Services",
    desc: "Turn expertise into demand.",
    icon: Briefcase,
    iconColor: "text-[#38bdf8]",
    href: "/use-cases/services",
  },
  {
    title: "Small Business",
    desc: "Growth without the headcount.",
    icon: Store,
    iconColor: "text-[#4ade80]",
    href: "/use-cases/small-business",
  },
  {
    title: "Real Estate",
    desc: "Listings and search visibility.",
    icon: Building2,
    iconColor: "text-[#fbbf24]",
    href: "/use-cases/real-estate",
  },
  {
    title: "Financial Advisors",
    desc: "Credible content and citations.",
    icon: TrendingUp,
    iconColor: "text-[#34d399]",
    href: "/use-cases/financial-advisors",
  },
  {
    title: "Healthcare",
    desc: "Be found for patient searches.",
    icon: HeartPulse,
    iconColor: "text-[#fb7185]",
    href: "/use-cases/healthcare",
  },
  {
    title: "Recruiters",
    desc: "Build a brand candidates trust.",
    icon: UserPlus,
    iconColor: "text-[#22d3ee]",
    href: "/use-cases/recruiters",
  },
  {
    title: "Restaurants",
    desc: "Show up when diners search.",
    icon: Utensils,
    iconColor: "text-[#facc15]",
    href: "/use-cases/restaurants",
  },
  {
    title: "Law Firms",
    desc: "Rank for the cases you want.",
    icon: Scale,
    iconColor: "text-[#a78bfa]",
    href: "/use-cases/law-firms",
  },
];

const RESOURCE_ITEMS = [
  {
    title: "Sample Report",
    desc: "Inspect a real workspace report and scorecard preview.",
    icon: FileText,
    href: "/#showcase",
  },
  {
    title: "FAQ",
    desc: "Answers on prompts, citations, report cadence, and plans.",
    icon: HelpCircle,
    href: "/faq",
  },
];

export default function NavBar() {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null); // "product" | "usecases" | "resources" | null
  const [isScrolled, setIsScrolled] = useState(false);
  const navRef = useRef(null);
  const timeoutRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled((prev) => {
        if (!prev && currentScrollY > 30) return true;
        if (prev && currentScrollY < 10) return false;
        return prev;
      });
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleMouseEnter = (menu) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveMenu(menu);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveMenu(null);
    }, 150);
  };

  const toggleMenu = (menu) => {
    setActiveMenu((prev) => (prev === menu ? null : menu));
  };

  useEffect(() => {
    function handleClickOutside(event) {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setActiveMenu(null);
      }
    }
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setActiveMenu(null);
        setMobileMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const menuButtonClass = (id) =>
    `flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all cursor-pointer ${
      activeMenu === id
        ? isLight
          ? "bg-zinc-100 border border-zinc-200 text-zinc-950"
          : "bg-[#18181b] border border-[#262626] text-[#ffffff]"
        : isLight
        ? "text-zinc-600 hover:text-black"
        : "text-[#a1a1aa] hover:text-[#ffffff]"
    }`;

  const dropdownShellClass = `absolute top-full mt-3 rounded-[22px] border backdrop-blur-2xl p-6 shadow-2xl animate-fadeIn z-50 text-left ${
    isLight
      ? "bg-white/95 border-zinc-200 text-zinc-900 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.12)]"
      : "bg-[#1c1917]/98 border-[#383332] text-white shadow-[0_25px_60px_-15px_rgba(0,0,0,0.95)]"
  }`;

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-50 w-full transition-all duration-300 ease-out pointer-events-none ${
        isScrolled ? "pt-3 sm:pt-4 px-3 sm:px-6 lg:px-8" : "pt-0 px-0"
      }`}
      data-component="@components/NavBar.jsx"
    >
      <nav
        aria-label="Primary navigation"
        className={`pointer-events-auto mx-auto transition-all duration-300 ease-out ${
          isScrolled
            ? `max-w-7xl ${
                mobileMenuOpen ? "rounded-2xl" : "rounded-2xl md:rounded-full"
              } backdrop-blur-md border shadow-lg ${
                isLight
                  ? "bg-[#ffffff]/90 border-[#e4e4e7] shadow-[0_20px_50px_rgba(0,0,0,0.06)]"
                  : "bg-[#000000]/95 border-[#262626] shadow-[0_20px_50px_rgba(0,0,0,0.85)]"
              }`
            : `w-full rounded-none backdrop-blur-md border border-transparent shadow-none ${
                isLight
                  ? "bg-[#ffffff]/90 border-b-[#e4e4e7]"
                  : "bg-[#000000]/95 border-b-[#262626]"
              }`
        }`}
      >
        <div
          className={`flex items-center justify-between mx-auto transition-all duration-300 ease-out ${
            isScrolled
              ? "max-w-7xl px-5 sm:px-6 md:px-8 py-2.5 sm:py-3"
              : "max-w-7xl px-6 md:px-10 py-3.5"
          }`}
        >
          {/* Brand */}
          <Link href="/" className="flex items-center gap-2.5 group" onClick={() => setActiveMenu(null)}>
            <div className="transition-transform group-hover:scale-105">
              <OkizaLogo size={42} variant={isLight ? "black" : "white"} />
            </div>
            <span
              className={`font-semibold tracking-tight text-xl font-sans ${
                isLight ? "text-[#09090b]" : "text-[#ffffff]"
              }`}
            >
              okiza
            </span>
          </Link>

          {/* Desktop Navigation: Product | Use Cases | Resources | Pricing */}
          <div className="hidden md:flex items-center gap-2 lg:gap-3">
            {/* Product (8 capabilities in 2 columns) */}
            <div
              className="relative"
              onMouseEnter={() => handleMouseEnter("product")}
              onMouseLeave={handleMouseLeave}
            >
              <button
                type="button"
                onClick={() => toggleMenu("product")}
                aria-expanded={activeMenu === "product"}
                aria-haspopup="true"
                className={menuButtonClass("product")}
              >
                <span>Product</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    activeMenu === "product" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {activeMenu === "product" && (
                <div className={`${dropdownShellClass} -left-16 w-[640px] lg:w-[680px] grid grid-cols-2 gap-3`}>
                  {PRODUCT_ITEMS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.title}
                        href={item.href}
                        onClick={() => setActiveMenu(null)}
                        className={`flex items-start gap-3 p-2.5 rounded-xl transition-colors ${
                          isLight ? "hover:bg-zinc-100" : "hover:bg-white/[0.05]"
                        }`}
                      >
                        <div
                          className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 ${
                            isLight
                              ? "bg-zinc-50 border-zinc-200"
                              : "bg-[#242120] border-[#383332]"
                          }`}
                        >
                          <Icon className={`w-4 h-4 ${item.iconColor}`} />
                        </div>
                        <div>
                          <span className="block text-sm font-semibold leading-tight">{item.title}</span>
                          <span className={`block text-xs mt-1 leading-snug ${isLight ? "text-zinc-500" : "text-[#a1a1aa]"}`}>
                            {item.desc}
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Use Cases (Original 12-item 3-column grid) */}
            <div
              className="relative"
              onMouseEnter={() => handleMouseEnter("usecases")}
              onMouseLeave={handleMouseLeave}
            >
              <button
                type="button"
                onClick={() => toggleMenu("usecases")}
                aria-expanded={activeMenu === "usecases"}
                aria-haspopup="true"
                className={menuButtonClass("usecases")}
              >
                <span>Use Cases</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    activeMenu === "usecases" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {activeMenu === "usecases" && (
                <div className={`${dropdownShellClass} -left-48 lg:-left-36 w-[720px] lg:w-[780px]`}>
                  <div className="grid grid-cols-3 gap-x-4 gap-y-3">
                    {USE_CASES_LIST.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.title}
                          href={item.href}
                          onClick={() => setActiveMenu(null)}
                          className={`flex items-start gap-3 p-2 rounded-xl transition-all group ${
                            isLight ? "hover:bg-zinc-100" : "hover:bg-[#1a1a1c]"
                          }`}
                        >
                          <div
                            className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 transition-all ${
                              isLight
                                ? "bg-zinc-50 border-zinc-200"
                                : "bg-[#1f1f22] border-[#2e2e32] group-hover:border-white/30"
                            }`}
                          >
                            <Icon className={`w-4 h-4 ${item.iconColor}`} strokeWidth={1.75} />
                          </div>
                          <div className="flex flex-col">
                            <span className="text-sm font-semibold leading-tight">{item.title}</span>
                            <span className={`text-xs mt-0.5 leading-snug ${isLight ? "text-zinc-500" : "text-[#a1a1aa]"}`}>
                              {item.desc}
                            </span>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                  <div className={`pt-4 mt-4 border-t flex items-center justify-start ${isLight ? "border-zinc-200" : "border-[#262626]/70"}`}>
                    <Link
                      href="/use-cases/saas"
                      onClick={() => setActiveMenu(null)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold hover:opacity-80 transition-opacity group"
                    >
                      <span>See more use cases</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Resources */}
            <div
              className="relative"
              onMouseEnter={() => handleMouseEnter("resources")}
              onMouseLeave={handleMouseLeave}
            >
              <button
                type="button"
                onClick={() => toggleMenu("resources")}
                aria-expanded={activeMenu === "resources"}
                aria-haspopup="true"
                className={menuButtonClass("resources")}
              >
                <span>Resources</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    activeMenu === "resources" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {activeMenu === "resources" && (
                <div className={`${dropdownShellClass} left-0 w-[300px] flex flex-col gap-1.5 p-4`}>
                  {RESOURCE_ITEMS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.title}
                        href={item.href}
                        onClick={() => setActiveMenu(null)}
                        className={`flex items-start gap-3 p-2.5 rounded-xl transition-colors ${
                          isLight ? "hover:bg-zinc-100" : "hover:bg-white/[0.05]"
                        }`}
                      >
                        <div
                          className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 ${
                            isLight
                              ? "bg-zinc-50 border-zinc-200 text-zinc-900"
                              : "bg-[#222226] border-[#333338] text-white"
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="block text-sm font-semibold leading-tight">{item.title}</span>
                          <span className={`block text-xs mt-1 ${isLight ? "text-zinc-500" : "text-[#a1a1aa]"}`}>
                            {item.desc}
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Pricing */}
            <Link
              href="/pricing"
              onClick={() => setActiveMenu(null)}
              className={`px-3 py-1.5 text-sm font-medium transition-colors ${
                isLight ? "text-zinc-600 hover:text-black" : "text-[#a1a1aa] hover:text-[#ffffff]"
              }`}
            >
              Pricing
            </Link>
          </div>

          {/* Desktop Right: Log in | Get started (only filled button) */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <a
              href={APP_LOGIN_URL}
              className={`text-sm font-medium px-3 py-1.5 transition-colors cursor-pointer ${
                isLight ? "text-zinc-700 hover:text-black" : "text-[#d4d4d8] hover:text-white"
              }`}
            >
              Log in
            </a>
            <a
              href={APP_REGISTER_URL}
              className={`inline-flex items-center gap-1.5 text-sm font-semibold px-5 py-2 rounded-full transition-all cursor-pointer ${
                isLight
                  ? "bg-zinc-900 text-white hover:bg-black shadow-sm"
                  : "bg-white text-black hover:bg-zinc-200 hover:shadow-[0_0_20px_rgba(255,255,255,0.35)]"
              }`}
            >
              <span>Get started</span>
            </a>
          </div>

          {/* Mobile Header Right: Get started + Toggle */}
          <div className="flex md:hidden items-center gap-2">
            <a
              href={APP_REGISTER_URL}
              className={`text-xs font-semibold px-3.5 py-1.5 rounded-full transition-colors ${
                isLight ? "bg-zinc-900 text-white" : "bg-white text-black"
              }`}
            >
              Get started
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
              className={`p-2 rounded-full border transition-all cursor-pointer ${
                isLight
                  ? "bg-zinc-100 hover:bg-zinc-200 border-zinc-200 text-zinc-900"
                  : "bg-white/5 hover:bg-white/10 border-white/10 text-white"
              }`}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu: Product, Use Cases, Resources, Pricing, Log in */}
        {mobileMenuOpen && (
          <div
            className={`md:hidden border-t px-6 py-5 flex flex-col gap-4 text-left ${
              isLight ? "border-zinc-200 text-zinc-950" : "border-[#262626] text-white"
            }`}
          >
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#71717a] block mb-2">
                Product
              </span>
              <div className="grid grid-cols-2 gap-1.5">
                {PRODUCT_ITEMS.map((item) => (
                  <Link
                    key={item.title}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`py-1.5 text-xs font-medium ${
                      isLight ? "text-zinc-800" : "text-zinc-200"
                    }`}
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#71717a] block mb-2">
                Use Cases
              </span>
              <div className="grid grid-cols-2 gap-1.5">
                {USE_CASES_LIST.map((item) => (
                  <Link
                    key={item.title}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`py-1.5 text-xs font-medium ${
                      isLight ? "text-zinc-800" : "text-zinc-200"
                    }`}
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#71717a] block mb-2">
                Resources
              </span>
              <div className="flex flex-col gap-1.5">
                {RESOURCE_ITEMS.map((item) => (
                  <Link
                    key={item.title}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`py-1.5 text-sm font-medium ${
                      isLight ? "text-zinc-800" : "text-zinc-200"
                    }`}
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href="/pricing"
              onClick={() => setMobileMenuOpen(false)}
              className={`py-2 text-sm font-semibold border-t ${
                isLight ? "border-zinc-200" : "border-[#262626]"
              }`}
            >
              Pricing
            </Link>

            <a
              href={APP_LOGIN_URL}
              onClick={() => setMobileMenuOpen(false)}
              className={`w-full text-center py-2.5 text-sm font-semibold rounded-full border ${
                isLight ? "border-zinc-300 text-zinc-900" : "border-[#262626] text-white"
              }`}
            >
              Log in
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}
