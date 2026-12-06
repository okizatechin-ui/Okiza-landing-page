/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      { source: "/agents/seo", destination: "/seo-agent", permanent: true },
      { source: "/agents/geo", destination: "/geo-agent", permanent: true },
      { source: "/agents/:slug", destination: "/", permanent: false },
      { source: "/reddit-agent", destination: "/geo-agent", permanent: false },
      { source: "/linkedin-agent", destination: "/", permanent: false },
      { source: "/x-agent", destination: "/", permanent: false },
      { source: "/influencer-agent", destination: "/", permanent: false },
      { source: "/ugc-videos-agent", destination: "/", permanent: false },
      { source: "/coding-agent", destination: "/seo-agent", permanent: false },
      { source: "/writer-agent", destination: "/pricing", permanent: false },
      { source: "/integrations", destination: "/pricing", permanent: false },
      { source: "/integrations/:slug", destination: "/pricing", permanent: false },
      { source: "/stories", destination: "/#sample-report", permanent: false },
      { source: "/stories/:slug", destination: "/#sample-report", permanent: false },
      { source: "/marketing-automation/:slug", destination: "/use-cases/saas", permanent: false },
    ];
  },
};

export default nextConfig;
