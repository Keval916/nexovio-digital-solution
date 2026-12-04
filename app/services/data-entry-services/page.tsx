import type { Metadata } from "next";
import DataEntryServices from "@/src/views/services/DataEntryServices";
import { generatePageMetadata } from "@/src/lib/seo";

export const metadata: Metadata = generatePageMetadata({
  title: "Data Entry Services | Excel & Client Data from $4/hr | Nexovio",
  description:
    "Accurate data entry services starting at $4/hr USD. Dedicated virtual specialists for Excel spreadsheets, CRM cleanup, catalog uploads & client records.",
  keywords: [
    "data entry services",
    "Excel data management",
    "client database cleanup",
    "CRM data entry specialists",
    "ecommerce product data entry",
    "virtual data entry team",
  ],
  path: "/services/data-entry-services",
  ogImage: "/images/services/data-entry/data-entry-operations-specialist-hero.jpg",
});

export default function Page() {
  return <DataEntryServices />;
}
