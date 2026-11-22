/** @type {import('next').NextConfig} */
const nextConfig = {
  // Global Business 섹션은 Business Insights로 통합됨
  async redirects() {
    return [{ source: "/business", destination: "/insights", permanent: true }];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cms.amplusai.com",
      },
      {
        protocol: "https",
        hostname: "amplusai.com",
      },
    ],
  },
};

export default nextConfig;
