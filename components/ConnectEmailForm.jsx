"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { CALENDLY_URL } from "@/lib/config";
import { trackEvent } from "@/lib/analytics";

export default function ConnectEmailForm({
  source = "landing_page",
  placeholder = "Enter your work email...",
  buttonLabel = "Connect With Us",
  compact = false,
  variant = "default",
}) {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;
    const trimmed = email.trim();
    if (!trimmed) return;

    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/connect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed, source }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || "Please enter a valid email address.");
      }
      trackEvent("generate_lead", { form_source: source });
      setSubmitted(true);
      setEmail("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not submit. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (variant === "pill") {
    if (submitted) {
      return (
        <div
          className={`inline-flex items-center rounded-full p-0.5 shadow-sm mb-10 border ${
            isLight
              ? "border-emerald-200 bg-emerald-50 text-emerald-900"
              : "border-emerald-500/30 bg-[#1a1716] text-emerald-200"
          }`}
        >
          <span
            className={`px-3 py-1 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase ${
              isLight ? "bg-emerald-600 text-white" : "bg-emerald-400 text-black"
            }`}
          >
            CONNECTED
          </span>
          <span className="px-3 py-1 text-[13px] font-medium flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
            <span>We&apos;ll reach out to you shortly</span>
          </span>
        </div>
      );
    }

    return (
      <div className="mb-10 flex flex-col items-center">
        <form
          onSubmit={handleSubmit}
          className={`inline-flex items-center rounded-full p-0.5 shadow-sm transition-colors border max-w-full ${
            isLight
              ? "border-zinc-200 bg-white focus-within:border-zinc-400"
              : "border-[#383332] bg-[#1a1716] focus-within:border-[#57534e]"
          }`}
        >
          <span
            className={`px-3 py-1 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase shrink-0 ${
              isLight
                ? "bg-zinc-100 text-black border border-zinc-200"
                : "bg-[#f5f5f4] text-[#1c1917]"
            }`}
          >
            GET CONNECTED
          </span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (error) setError(null);
            }}
            placeholder={placeholder}
            aria-label="Email address"
            className={`bg-transparent text-[13px] font-medium px-3 py-1 w-40 sm:w-52 min-w-0 focus:outline-none ${
              isLight ? "text-black placeholder-zinc-400" : "text-white placeholder-[#a8a29e]"
            }`}
          />
          <button
            type="submit"
            disabled={loading}
            className={`px-3.5 py-1 rounded-full text-[12px] font-semibold transition-colors cursor-pointer disabled:opacity-60 shrink-0 mr-0.5 ${
              isLight
                ? "bg-zinc-900 text-white hover:bg-black"
                : "bg-white/10 text-white hover:bg-white/20"
            }`}
          >
            {loading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : buttonLabel}
          </button>
        </form>
        {error && (
          <p className={`text-xs mt-1.5 ${isLight ? "text-red-600" : "text-red-400"}`}>
            {error}
          </p>
        )}
      </div>
    );
  }

  if (submitted) {
    return (
      <div
        className={`inline-flex flex-col sm:flex-row items-center gap-2 px-5 py-3 rounded-xl border text-sm font-medium ${
          isLight
            ? "bg-emerald-50 border-emerald-200 text-emerald-900"
            : "bg-emerald-950/40 border-emerald-500/30 text-emerald-200"
        }`}
      >
        <div className="flex items-center gap-2">
          <CheckCircle2 className={`w-4 h-4 shrink-0 ${isLight ? "text-emerald-600" : "text-emerald-400"}`} />
          <span>Thanks! We&apos;ll connect with you shortly.</span>
        </div>
        <a
          href={CALENDLY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={`underline underline-offset-2 text-xs font-semibold ${
            isLight ? "text-emerald-800 hover:text-black" : "text-white hover:text-emerald-300"
          }`}
        >
          Or pick a time now →
        </a>
      </div>
    );
  }

  return (
    <div className={compact ? "w-full max-w-md mx-auto" : "w-full max-w-md mx-auto"}>
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center justify-center gap-2">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (error) setError(null);
          }}
          placeholder={placeholder}
          className={`w-full px-4 ${compact ? "py-2.5" : "py-3"} rounded-xl border text-sm focus:outline-none transition-colors ${
            isLight
              ? "bg-white border-zinc-300 text-zinc-950 placeholder-zinc-400 focus:border-zinc-900 shadow-xs"
              : "bg-[#09090b] border-[#27272a] text-white placeholder-[#71717a] focus:border-white"
          }`}
        />
        <button
          type="submit"
          disabled={loading}
          className={`w-full sm:w-auto px-5 ${compact ? "py-2.5" : "py-3"} rounded-xl font-semibold text-sm whitespace-nowrap transition-all cursor-pointer disabled:opacity-60 inline-flex items-center justify-center gap-1.5 ${
            isLight
              ? "bg-zinc-900 hover:bg-black text-white shadow-sm"
              : "bg-white hover:bg-zinc-200 text-black shadow-[0_0_20px_rgba(255,255,255,0.2)]"
          }`}
        >
          {loading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <>
              <span>{buttonLabel}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </>
          )}
        </button>
      </form>
      {error && (
        <p className={`text-xs mt-2 text-center ${isLight ? "text-red-600" : "text-red-400"}`}>
          {error}
        </p>
      )}
    </div>
  );
}
