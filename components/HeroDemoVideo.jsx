"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowLeft, ArrowRight, Calendar, Play, X } from "lucide-react";
import { APP_REGISTER_URL, CALENDLY_URL } from "@/lib/config";
import { useTheme } from "@/context/ThemeContext";
import ConnectEmailForm from "./ConnectEmailForm";

/**
 * Hero video preview card that opens a full-screen lightbox modal with the
 * Okiza product walkthrough and consultation / trial CTAs.
 */
export default function HeroDemoVideo() {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      {/* Hero Preview Card */}
      <div className="w-full max-w-2xl mx-auto mb-12">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Watch 2-minute Okiza product walkthrough"
          className={`group relative w-full aspect-video rounded-2xl overflow-hidden border text-left transition-all cursor-pointer ${
            isLight
              ? "border-zinc-200 bg-zinc-950 shadow-[0_16px_48px_rgba(0,0,0,0.12)] hover:border-zinc-400"
              : "border-[#27272a] bg-[#0a0a0c] shadow-[0_20px_60px_rgba(0,0,0,0.85)] hover:border-[#3f3f46]"
          }`}
        >
          {/* Muted looping preview */}
          <video
            src="/okiza-demo.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="w-full h-full object-cover opacity-80 group-hover:opacity-95 group-hover:scale-[1.01] transition-all duration-300"
          />

          {/* Subtle gradient scrim */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/20 pointer-events-none" />

          {/* Top-left duration pill */}
          <div className="absolute top-3.5 left-3.5 flex items-center gap-2 px-3 py-1 rounded-full bg-black/70 border border-white/15 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[11px] font-medium text-white tracking-wide">
              2-min product walkthrough
            </span>
          </div>

          {/* Center Play Button */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-4">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white text-black flex items-center justify-center shadow-[0_0_40px_rgba(255,255,255,0.35)] group-hover:scale-110 transition-transform duration-200">
              <Play className="w-6 h-6 fill-black ml-0.5" />
            </div>
            <span className="text-xs sm:text-sm font-medium text-white/90 bg-black/60 px-3.5 py-1 rounded-full border border-white/10 backdrop-blur-sm">
              Watch how Okiza gets you recommended by AI &amp; Google
            </span>
          </div>
        </button>

        {/* Quick Email Connect Bar */}
        <div className="mt-5 flex flex-col items-center gap-2">
          <p className={`text-xs ${isLight ? "text-zinc-500" : "text-[#a1a1aa]"}`}>
            Want us to reach out? Drop your email and get connected with our team:
          </p>
          <ConnectEmailForm
            source="hero_video_bar"
            placeholder="you@company.com"
            buttonLabel="Connect With Us"
            compact
          />
        </div>
      </div>

      {/* Lightbox Video Modal (portaled to body so it renders above the fixed navbar) */}
      {open &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="okiza-demo-modal-title"
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className={`relative w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl border overflow-hidden shadow-2xl ${
                isLight
                  ? "bg-white border-zinc-200 text-zinc-950"
                  : "bg-[#09090b] border-[#27272a] text-white"
              }`}
            >
              {/* Modal Header */}
              <div
                className={`flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 border-b shrink-0 ${
                  isLight ? "border-zinc-200" : "border-[#1f1f23]"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0 text-left">
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Back to landing page"
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer shrink-0 ${
                      isLight
                        ? "border-zinc-200 text-zinc-700 hover:bg-zinc-100"
                        : "border-[#27272a] text-[#d4d4d8] hover:bg-[#18181b] hover:text-white"
                    }`}
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back</span>
                  </button>
                  <div className="min-w-0">
                    <h2
                      id="okiza-demo-modal-title"
                      className="text-sm sm:text-base font-semibold tracking-tight truncate"
                    >
                      See how Okiza gets your business recommended by AI &amp; Google
                    </h2>
                    <p
                      className={`text-xs mt-0.5 truncate ${
                        isLight ? "text-zinc-500" : "text-[#a1a1aa]"
                      }`}
                    >
                      Quick 2-minute walkthrough — no signup required
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close video"
                  className={`p-2 rounded-lg border transition-colors cursor-pointer shrink-0 ${
                    isLight
                      ? "border-zinc-200 text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100"
                      : "border-[#27272a] text-[#d4d4d8] hover:text-white hover:bg-[#18181b]"
                  }`}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Video Player */}
              <div className="bg-black flex-1 min-h-0 flex items-center justify-center">
                <video
                  src="/okiza-demo.mp4"
                  controls
                  autoPlay
                  playsInline
                  className="w-full aspect-video max-h-[60vh] bg-black"
                />
              </div>

              {/* Bottom CTA Bar */}
              <div
                className={`flex flex-col sm:flex-row items-center justify-between gap-3 px-4 sm:px-5 py-3.5 border-t shrink-0 ${
                  isLight
                    ? "bg-zinc-50 border-zinc-200"
                    : "bg-[#0c0c0f] border-[#1f1f23]"
                }`}
              >
                <p
                  className={`text-xs sm:text-sm text-center sm:text-left ${
                    isLight ? "text-zinc-600" : "text-[#a1a1aa]"
                  }`}
                >
                  Ready to see how your site ranks in AI &amp; Google?
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2.5 shrink-0">
                  <a
                    href={CALENDLY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-sm ${
                      isLight
                        ? "bg-zinc-900 text-white hover:bg-black"
                        : "bg-white text-black hover:bg-zinc-200"
                    }`}
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Book a Free Consultation</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={APP_REGISTER_URL}
                    className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium border transition-colors ${
                      isLight
                        ? "border-zinc-300 text-zinc-900 hover:bg-zinc-100"
                        : "border-[#27272a] text-white hover:bg-[#18181b]"
                    }`}
                  >
                    <span>Get Started</span>
                  </a>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
