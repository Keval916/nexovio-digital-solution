import type { Metadata } from "next";
import WebDevelopment from "@/src/views/services/WebDevelopment";
import { generatePageMetadata } from "@/src/lib/seo";

export const metadata: Metadata = generatePageMetadata({
  title: "Custom Web Development Services | Scalable Web Apps | Nexovio",
  description:
    "Custom web development services for Next.js web applications, SaaS portals, WordPress systems, and API integrations engineered for Core Web Vitals speed.",
  keywords: [
    "custom web development services",
    "custom website development",
    "Next.js development company",
    "WordPress development services",
    "web application development",
    "API integration services",
    "enterprise web development",
  ],
  path: "/services/web-development",
  ogImage: "/images/services/web-development/web-dev-hero.jpg",
});

export default function Page() {
  return <WebDevelopment />;
}
