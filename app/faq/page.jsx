"use client";

import NavBar from "@/components/NavBar";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import { useTheme } from "@/context/ThemeContext";

export default function FAQPage() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <div className={`min-h-screen flex flex-col ${isLight ? "bg-white text-zinc-950" : "bg-black text-white"}`}>
      <NavBar />
      <main className="flex-1 pt-8">
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
