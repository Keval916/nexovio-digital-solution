"use client";

import React from "react";
import { ServicePageTemplate } from "@/src/components/services/ServicePageTemplate";
import { DataEntryPricingPanels } from "@/src/components/services/DataEntryPricingPanels";
import { dataEntryServicesConfig } from "@/src/data/service-pages";

export default function DataEntryServices() {
  return (
    <ServicePageTemplate config={dataEntryServicesConfig}>
      <DataEntryPricingPanels />
    </ServicePageTemplate>
  );
}
