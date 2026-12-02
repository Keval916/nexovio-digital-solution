"use client";

import React from "react";
import { ServicePageTemplate } from "@/src/components/services/ServicePageTemplate";
import { aiAutomationSolutionsConfig } from "@/src/data/service-pages";

export default function AiAutomationSolutions() {
  return <ServicePageTemplate config={aiAutomationSolutionsConfig} />;
}
