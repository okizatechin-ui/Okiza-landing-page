import { APP_REGISTER_URL, CALENDLY_URL } from "@/lib/config";

export const MARKETING_PLANS = [
  {
    id: "intern",
    name: "Intern",
    badge: "Self-serve monitoring",
    priceLabel: "$79",
    periodLabel: "/ month",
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
    comingSoon: false,
  },
  {
    id: "manager",
    name: "Manager",
    badge: "Most popular",
    priceLabel: "$179",
    periodLabel: "/ month",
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
    comingSoon: false,
  },
  {
    id: "coming-soon",
    name: "CMO",
    badge: "Coming soon",
    priceLabel: "Coming soon",
    periodLabel: "",
    description: "Expanded multi-site reporting and custom visibility workflows—currently in development.",
    features: [
      "Custom prompt and target-page limits",
      "Custom keyword and competitor monitoring",
      "Dedicated onboarding and reporting cadence",
    ],
    ctaText: "Book a walkthrough",
    ctaHref: CALENDLY_URL,
    highlight: false,
    comingSoon: true,
  },
];

export const WALKTHROUGH_CTA = {
  label: "Book a walkthrough",
  href: CALENDLY_URL,
};
