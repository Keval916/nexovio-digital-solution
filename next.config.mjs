/** @type {import('next').NextConfig} */
const nextConfig = {
  distDir: process.env.BUILD_DIR || '.next',
  reactStrictMode: true,
  transpilePackages: ['gsap'],
  images: {
    unoptimized: true,
    formats: ['image/avif', 'image/webp'],
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  async redirects() {
    return [
      {
        source: '/free-audit',
        destination: '/#free-audit',
        permanent: false,
      },
      {
        source: '/ai-development',
        destination: '/services/ai-development',
        permanent: true,
      },
      {
        source: '/generative-ai-development',
        destination: '/services/generative-ai-development',
        permanent: true,
      },
      {
        source: '/ai-agent-development',
        destination: '/services/ai-agent-development',
        permanent: true,
      },
      {
        source: '/ai-chatbot-development',
        destination: '/services/ai-chatbot-development',
        permanent: true,
      },
      {
        source: '/ai-automation-solutions',
        destination: '/services/ai-automation-solutions',
        permanent: true,
      },
      {
        source: '/data-entry-services',
        destination: '/services/data-entry-services',
        permanent: true,
      },

      {
        source: '/case-studies/apex-cloud-enterprise-platform',
        destination: '/case-studies/b2b-digital-platform',
        permanent: true,
      },
      {
        source: '/case-studies/strata-financial-corporate-portal',
        destination: '/case-studies/fintech-mobile-app',
        permanent: true,
      },
      {
        source: '/portfolio',
        destination: '/case-studies',
        permanent: true,
      },
      {
        source: '/ecommerce-development',
        destination: '/services/ecommerce-development',
        permanent: true,
      },
      {
        source: '/ai-search-rag',
        destination: '/services/ai-search-rag',
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
