import type { Metadata } from "next";
import SeoDigitalMarketing from "@/src/views/services/SeoDigitalMarketing";
import { generatePageMetadata } from "@/src/lib/seo";

export const metadata: Metadata = generatePageMetadata({
  title: "SEO & Digital Marketing Services | Organic Lead Growth | Nexovio",
  description:
    "Technical SEO & digital marketing services combining site speed remediation, structured schema, commercial keyword strategy, and qualified lead generation.",
  keywords: [
    "SEO and digital marketing services",
    "technical SEO services",
    "on-page SEO optimization",
    "Core Web Vitals optimization",
    "B2B digital marketing",
    "organic lead generation",
  ],
  path: "/services/seo-digital-marketing",
});

export default function Page() {
  return <SeoDigitalMarketing />;
}
