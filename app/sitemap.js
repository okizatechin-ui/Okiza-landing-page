import { SITE_URL } from "@/lib/config";
import { USE_CASE_SLUGS } from "@/lib/useCases";

const AGENT_PAGES = [
  "seo",
  "geo",
  "writer",
  "coding",
  "linkedin",
  "reddit",
  "x-twitter",
  "influencer",
  "ugc-videos",
];

const STATIC_PAGES = [
  { path: "/", priority: 1 },
  { path: "/pricing", priority: 0.9 },
  { path: "/docs", priority: 0.7 },
  { path: "/faq", priority: 0.7 },
  { path: "/growth-methodology", priority: 0.7 },
  { path: "/integrations", priority: 0.6 },
  { path: "/use-cases/saas", priority: 0.6 },
  { path: "/use-cases/b2b-saas", priority: 0.6 },
  { path: "/marketing-automation/saas", priority: 0.6 },
  { path: "/privacy", priority: 0.3 },
  { path: "/terms", priority: 0.3 },
  { path: "/data-deletion", priority: 0.3 },
];

export default function sitemap() {
  const pages = [
    ...STATIC_PAGES,
    ...AGENT_PAGES.map((slug) => ({ path: `/agents/${slug}`, priority: 0.6 })),
    ...USE_CASE_SLUGS.map((slug) => ({ path: `/marketing-automation/${slug}`, priority: 0.5 })),
  ];
  return pages.map(({ path, priority }) => ({
    url: path === "/" ? SITE_URL : `${SITE_URL}${path}`,
    changeFrequency: "weekly",
    priority,
  }));
}
