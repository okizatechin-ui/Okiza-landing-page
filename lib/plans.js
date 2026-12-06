import { APP_REGISTER_URL, CALENDLY_URL } from "@/lib/config";

export const MARKETING_PLANS = [
  {
    id: "intern",
    name: "Intern",
    badge: "Self-serve monitoring",
    monthlyPrice: 49,
    annualMonthlyPrice: 39,
    annualTotalNote: "$468 / year (Save 20%)",
    description: "For teams that want to monitor visibility and act on their own reports.",
    features: [
      "10 prompts and target pages",
      "200 keywords",
      "10 monitored competitors",
      "Brand mention and citation tracking across supported agents",
      "SEO, AEO, and GEO scorecard",
      "Daily runs",
      "One audit report each week",
    ],
    ctaText: "Get started",
    ctaHref: APP_REGISTER_URL,
    highlight: false,
  },
  {
    id: "manager",
    name: "Manager",
    badge: "Most popular",
    monthlyPrice: 149,
    annualMonthlyPrice: 119,
    annualTotalNote: "$1,428 / year (Save 20%)",
    description:
      "For teams that also want personalized content, technical SEO support, and a dedicated manager.",
    features: [
      "20 prompts and target pages",
      "500 keywords",
      "20 monitored competitors",
      "Brand mention and citation insights",
      "SEO, AEO, and GEO scorecard",
      "15 personalized blogs",
      "Technical SEO fixes agent",
      "Two audit reports each week",
      "Dedicated manager",
    ],
    ctaText: "Get started",
    ctaHref: APP_REGISTER_URL,
    highlight: true,
  },
];

export const WALKTHROUGH_CTA = {
  label: "Book a walkthrough",
  href: CALENDLY_URL,
};
