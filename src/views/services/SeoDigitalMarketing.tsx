"use client";

import React from "react";
import { ServicePageTemplate } from "@/src/components/services/ServicePageTemplate";
import { seoDigitalMarketingConfig } from "@/src/data/service-pages";

export default function SeoDigitalMarketing() {
  return <ServicePageTemplate config={seoDigitalMarketingConfig} />;
}
