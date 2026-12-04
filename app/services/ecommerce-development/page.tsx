import type { Metadata } from "next";
import EcommerceDevelopment from "@/src/views/services/EcommerceDevelopment";
import { generatePageMetadata } from "@/src/lib/seo";

export const metadata: Metadata = generatePageMetadata({
  title: "E-Commerce Website Development | High-Converting Stores | Nexovio",
  description:
    "Bespoke e-commerce website development using Next.js, Shopify & WooCommerce. Built for fast mobile checkout, ERP inventory sync, and higher store revenue.",
  keywords: [
    "e-commerce website development",
    "ecommerce website development",
    "custom Shopify development",
    "WooCommerce development services",
    "headless ecommerce architecture",
    "online store optimization",
    "B2B ecommerce portals",
  ],
  path: "/services/ecommerce-development",
  ogImage: "/images/home/workflow-cards/ecommerce-online-stores.jpg",
});

export default function Page() {
  return <EcommerceDevelopment />;
}
