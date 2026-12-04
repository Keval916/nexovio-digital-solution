import type { Metadata } from "next";
import About from "@/src/views/About";
import { generatePageMetadata } from "@/src/lib/seo";

export const metadata = generatePageMetadata({
  title: "Nexovio Digital Solutions | Web, App & AI Engineering Studio",
  description:
    "Meet Nexovio Digital Solutions, a software engineering and design studio delivering custom web apps, UI/UX, mobile apps, technical SEO, and practical AI.",
  keywords: [
    "Nexovio Digital Solutions",
    "About Nexovio Digital Solutions",
    "custom web development company",
    "software engineering studio",
    "UI/UX design studio",
    "mobile app development",
    "technical SEO services",
    "enterprise AI development",
  ],
  path: "/about",
  ogImage: "/images/about/about-nexovio-digital-solutions-team.webp",
});

export default function Page() {
  return <About />;
}
