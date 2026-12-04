import type { Metadata } from "next";
import MobileAppDevelopment from "@/src/views/services/MobileAppDevelopment";
import { generatePageMetadata } from "@/src/lib/seo";

export const metadata: Metadata = generatePageMetadata({
  title: "Mobile App Development Services | iOS & Android Apps | Nexovio",
  description:
    "Custom mobile app development services for iOS and Android using React Native and cross-platform APIs, engineered for smooth offline and push workflows.",
  keywords: [
    "mobile app development services",
    "React Native app development",
    "iOS and Android app development",
    "custom mobile app engineering",
    "cross-platform mobile apps",
    "enterprise mobile applications",
  ],
  path: "/services/mobile-app-development",
  ogImage: "/images/services/mobile-app-development/mobile-app-development-hero.webp",
});

export default function Page() {
  return <MobileAppDevelopment />;
}
