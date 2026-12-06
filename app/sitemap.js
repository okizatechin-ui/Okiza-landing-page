import { SITE_URL } from "@/lib/config";

const PUBLIC_ROUTES = [
  { path: "/", priority: 1.0 },
  { path: "/pricing", priority: 0.9 },
  { path: "/seo-agent", priority: 0.8 },
  { path: "/geo-agent", priority: 0.8 },
  { path: "/use-cases/saas", priority: 0.7 },
  { path: "/use-cases/b2b-saas", priority: 0.7 },
  { path: "/growth-methodology", priority: 0.6 },
  { path: "/docs", priority: 0.6 },
  { path: "/faq", priority: 0.6 },
  { path: "/privacy", priority: 0.3 },
  { path: "/terms", priority: 0.3 },
  { path: "/data-deletion", priority: 0.3 },
];

export default function sitemap() {
  return PUBLIC_ROUTES.map(({ path, priority }) => ({
    url: path === "/" ? SITE_URL : `${SITE_URL}${path}`,
    changeFrequency: "weekly",
    priority,
  }));
}
