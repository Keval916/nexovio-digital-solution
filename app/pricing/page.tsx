import type { Metadata } from "next";
import PricingView from "@/src/views/Pricing";
import { generatePageMetadata } from "@/src/lib/seo";
import { headers } from "next/headers";
import { SupportedCurrency, getCurrencyForCountry } from "@/src/data/pricing";

export const metadata = generatePageMetadata({
  title: "Website Development Packages | Transparent Pricing | Nexovio",
  description:
    "Compare website development packages and transparent website design pricing from Nexovio. Fixed-scope starter, business growth, and custom web app builds.",
  keywords: [
    "website development packages",
    "website design pricing",
    "custom website development cost",
    "business website development packages",
    "transparent website pricing",
    "ecommerce website development pricing",
    "custom web application quote",
  ],
  path: "/pricing",
});

export default function Page() {
  const headerList = headers();
  const country = (
    headerList.get("x-vercel-ip-country") ||
    headerList.get("cf-ipcountry") ||
    headerList.get("x-country-code") ||
    ""
  ).toUpperCase();

  // If on edge with detected country, use it; otherwise default to USD (client performs live IP detection)
  const initialCurrency: SupportedCurrency = country
    ? getCurrencyForCountry(country)
    : "USD";

  return <PricingView initialCurrency={initialCurrency} />;
}
