import type { Metadata } from "next";
import DataEntryServices from "@/src/views/services/DataEntryServices";
import { generatePageMetadata } from "@/src/lib/seo";
import { DATA_ENTRY_HERO_IMAGE } from "@/src/data/data-entry";

export const metadata: Metadata = generatePageMetadata({
  title: "Data Entry Services | Excel & Client Data ($4/hr) | Nexovio",
  description:
    "Outsource accurate data entry, Excel spreadsheet management, and client CRM data updates from $4/hr. 99.9% QA accuracy, NDA security, and fast turnaround.",
  keywords: [
    "data entry services",
    "excel data entry services",
    "excel spreadsheet management services",
    "client data management services",
    "CRM data entry and cleaning",
    "outsource data entry hourly rate",
    "PDF to Excel conversion service",
    "ecommerce product data entry",
    "data cleansing and deduplication",
    "virtual data entry specialist",
    "affordable data entry company",
  ],
  path: "/services/data-entry-services",
  ogImage: DATA_ENTRY_HERO_IMAGE.src,
});

export default function Page() {
  return <DataEntryServices />;
}
