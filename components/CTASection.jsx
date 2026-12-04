"use client";

import { Sparkles } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import ConnectEmailForm from "./ConnectEmailForm";

export default function CTASection() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <section className="w-full px-6 sm:px-12 md:px-20 pt-8 sm:pt-12 pb-0 bg-transparent relative overflow-hidden">
      {/* Background radial gradient glow (dark mode only) */}
      {!isLight && (
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full opacity-10 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse, rgba(255, 255, 255, 0.3) 0%, transparent 70%)",
          }}
        />
      )}

      <div
        className={`max-w-4xl mx-auto rounded-2xl border px-6 pt-8 pb-6 sm:px-12 sm:pt-10 sm:pb-8 text-center relative z-10 transition-all ${
          isLight
            ? "border-zinc-200 bg-zinc-50 shadow-lg"
            : "border-[#262626] bg-gradient-to-b from-[#111111] to-[#070707] shadow-2xl"
        }`}
      >
        <div
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold mb-6 border ${
            isLight
              ? "bg-zinc-100 text-zinc-900 border-zinc-200"
              : "bg-[#ffffff]/10 text-[#ffffff] border-[#ffffff]/20"
          }`}
        >
          <Sparkles className={`w-3.5 h-3.5 ${isLight ? "text-zinc-950" : "text-[#ffffff]"}`} />
          <span>Get Connected with Okiza</span>
        </div>

        <h2
          className={`text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4 leading-tight ${
            isLight ? "text-zinc-950" : "text-[#ffffff]"
          }`}
        >
          Ready to turn intelligence into your unfair advantage?
        </h2>

        <p
          className={`text-base max-w-xl mx-auto mb-8 leading-relaxed ${
            isLight ? "text-zinc-600" : "text-[#a1a1aa]"
          }`}
        >
          Enter your email and our team will connect with you for a personalised AI &amp; Google visibility walkthrough.
        </p>

        <ConnectEmailForm
          source="cta_section"
          placeholder="Enter your work email..."
          buttonLabel="Connect With Us"
        />

        <div
          className={`flex flex-wrap items-center justify-center gap-6 mt-6 sm:mt-7 text-xs ${
            isLight ? "text-zinc-600" : "text-[#a1a1aa]"
          }`}
        >
          <span>✓ Personalised walkthrough</span>
          <span>✓ AI &amp; Google visibility review</span>
          <span>✓ Direct founder support</span>
        </div>
      </div>
    </section>
  );
}
