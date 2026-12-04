import type { Metadata } from "next";
import Contact from "@/src/views/Contact";
import { generatePageMetadata } from "@/src/lib/seo";

export const metadata = generatePageMetadata({
  title: "Contact Nexovio Digital Solutions | Start Your Project",
  description:
    "Contact Nexovio Digital Solutions to scope your custom website, SaaS platform, mobile app, technical SEO, or AI project. Replies within 24 business hours.",
  keywords: [
    "Contact Nexovio Digital Solutions",
    "contact web development agency",
    "request quote digital marketing",
    "technical SEO consultation",
    "software development inquiry",
    "hire web developers",
  ],
  path: "/contact",
  ogImage: "/images/contact/contact-hero-consultant.jpg",
});

export default function Page() {
  return <Contact />;
}
