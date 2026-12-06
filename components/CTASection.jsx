"use client";

import { ArrowRight, Calendar } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { APP_REGISTER_URL, CALENDLY_URL } from "@/lib/config";
import ConnectEmailForm from "./ConnectEmailForm";

export default function CTASection() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <section className="w-full px-6 sm:px-10 pt-8 pb-16 bg-transparent">
      <div
        className={`max-w-4xl mx-auto rounded-2xl border px-6 py-10 sm:px-12 sm:py-12 text-center ${
          isLight
            ? "border-zinc-200 bg-zinc-50 shadow-sm"
            : "border-[#27272a] bg-[#09090b]"
        }`}
      >
        <p
          className={`text-xs font-mono uppercase tracking-[0.18em] mb-3 ${
            isLight ? "text-zinc-500" : "text-[#a1a1aa]"
          }`}
        >
          Ready to inspect your own site?
        </p>

        <h2
          className={`text-3xl sm:text-4xl font-bold tracking-tight mb-4 leading-tight ${
            isLight ? "text-zinc-950" : "text-white"
          }`}
        >
          See where your brand appears—and what to fix first.
        </h2>

        <p className={`text-base max-w-xl mx-auto mb-8 leading-relaxed ${isLight ? "text-zinc-600" : "text-[#a1a1aa]"}`}>
          Create your workspace to start tracking prompts and site checks, or book a walkthrough with our team.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
          <a
            href={APP_REGISTER_URL}
            className={`inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm transition-colors ${
              isLight ? "bg-zinc-950 text-white hover:bg-black" : "bg-white text-black hover:bg-zinc-200"
            }`}
          >
            <span>Get started</span>
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm border transition-colors ${
              isLight
                ? "border-zinc-300 text-zinc-900 hover:bg-zinc-100"
                : "border-[#3f3f46] text-white hover:bg-[#18181b]"
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span>Book a walkthrough</span>
          </a>
        </div>

        <div className={`pt-6 border-t ${isLight ? "border-zinc-200" : "border-[#1f1f23]"}`}>
          <p className={`text-xs mb-3 ${isLight ? "text-zinc-500" : "text-[#a1a1aa]"}`}>
            Prefer to connect by email? Leave your work email and we&apos;ll reach out.
          </p>
          <ConnectEmailForm
            source="cta_section"
            placeholder="Enter your work email..."
            buttonLabel="Connect With Us"
          />
        </div>
      </div>
    </section>
  );
}
