"use client";

import { useState, useRef, useEffect } from "react";
import { ArrowRight } from "lucide-react";
import { APP_REGISTER_URL } from "@/lib/config";
import HeroDashboard from "./HeroDashboard";
import HeroDemoVideo from "./HeroDemoVideo";
import ConnectEmailForm from "./ConnectEmailForm";
import { useTheme } from "@/context/ThemeContext";

const ENGINES = ["Gemini", "ChatGPT", "Claude", "Copilot", "Perplexity"];
const HOLD_MS = 2500;
const TRANSITION_MS = 220;

export default function OkizaHeroSection() {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const sectionRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: -2000, y: -2000 });
  const [engineIdx, setEngineIdx] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let fadeTimeout;
    const interval = setInterval(() => {
      setVisible(false);
      fadeTimeout = setTimeout(() => {
        setEngineIdx((prev) => (prev + 1) % ENGINES.length);
        setVisible(true);
      }, TRANSITION_MS);
    }, HOLD_MS);

    return () => {
      clearInterval(interval);
      if (fadeTimeout) clearTimeout(fadeTimeout);
    };
  }, []);

  const handleMouseMove = (e) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <section
      id="analyze"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setMousePos({ x: -2000, y: -2000 })}
      className="relative w-full pt-10 md:pt-12 pb-4 md:pb-6 px-6 md:px-12 bg-transparent text-center overflow-hidden"
    >
      {/* Dark mode only ambient visual effects */}
      {!isLight && (
        <>
          {/* 1. Interactive Cursor Tracking Spotlight */}
          <div
            className="absolute inset-0 pointer-events-none transition-opacity duration-300"
            style={{
              background: `radial-gradient(800px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255,255,255,0.04), transparent 70%)`,
            }}
          />

          {/* 2. Volumetric Celestial Beacon */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 w-[1100px] h-[550px] rounded-full blur-[150px] pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.11)_0%,rgba(255,255,255,0.04)_45%,transparent_70%)] animate-ambient opacity-80" />

          {/* 3. Deep Cinematic Edge Vignette */}
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_90%_90%_at_50%_50%,transparent_35%,#000000_98%)]" />

          {/* Decorative side glow bars */}
          <div className="absolute left-0 top-10 bottom-20 w-[3px] bg-gradient-to-b from-transparent via-[#3a3530] to-transparent opacity-50 z-10" />
          <div className="absolute right-0 top-10 bottom-20 w-[3px] bg-gradient-to-b from-transparent via-[#3a3530] to-transparent opacity-50 z-10" />
        </>
      )}

      <div className="relative max-w-4xl mx-auto z-10 flex flex-col items-center">
        {/* Sleek Top Email Connect Pill */}
        <ConnectEmailForm
          variant="pill"
          source="hero_top_pill"
          placeholder="Enter your email"
          buttonLabel="Connect"
        />

        {/* Rotating-Engine Headline */}
        <h1
          className={`text-4xl sm:text-5xl md:text-6xl lg:text-[64px] font-bold tracking-[-0.03em] leading-[1.08] mb-6 max-w-4xl ${
            isLight ? "text-[#000000]" : "text-white"
          }`}
        >
          <span className="sr-only">
            Okiza, the AI platform that helps you get cited in Gemini, ChatGPT, Claude, Copilot, and Perplexity
          </span>
          <span aria-hidden="true">
            Okiza, the AI platform that helps you get cited in{" "}
            <span className="block sm:inline-block min-w-[9.8ch] text-center align-baseline mt-1.5 sm:mt-0">
              <span
                className={`inline-block border-b-2 pb-0.5 transition-all duration-200 ${
                  isLight ? "border-zinc-900 text-zinc-950" : "border-white/80 text-white"
                } ${visible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-1"}`}
              >
                {ENGINES[engineIdx]}
              </span>
            </span>
          </span>
        </h1>

        {/* Supporting Copy */}
        <p
          className={`text-base sm:text-lg leading-relaxed max-w-2xl mb-9 ${
            isLight ? "text-[#6b7280]" : "text-[#a1a1aa]"
          }`}
        >
          Track the questions buyers ask AI, see which brands and sources appear in the answers,
          and review your website&apos;s SEO and AEO findings.
        </p>

        {/* Primary & Secondary CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          <a
            href={APP_REGISTER_URL}
            className={`px-6 py-3 rounded-xl font-semibold text-sm transition-all inline-flex items-center gap-2 shadow-sm ${
              isLight
                ? "bg-[#18181b] text-[#ffffff] hover:bg-black"
                : "bg-white text-black hover:bg-[#e4e4e7]"
            }`}
          >
            <span>Get started</span>
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#showcase"
            className={`px-6 py-3 rounded-xl font-semibold text-sm border transition-all inline-flex items-center gap-2 ${
              isLight
                ? "border-zinc-300 text-zinc-900 hover:bg-zinc-100"
                : "border-[#27272a] bg-[#141414] text-white hover:border-[#52525b]"
            }`}
          >
            <span>View a sample report</span>
          </a>
        </div>

        {/* Product Demo Video Preview & Modal */}
        <HeroDemoVideo />
      </div>

      {/* Original Hero Dashboard Preview */}
      <HeroDashboard />
    </section>
  );
}
