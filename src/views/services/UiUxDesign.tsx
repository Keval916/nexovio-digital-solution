"use client";

import React from "react";
import { ServicePageTemplate } from "@/src/components/services/ServicePageTemplate";
import { uiUxDesignConfig } from "@/src/data/service-pages";

export default function UiUxDesign() {
  return <ServicePageTemplate config={uiUxDesignConfig} />;
}
