"use client";

import React from "react";
import { ServicePageTemplate } from "@/src/components/services/ServicePageTemplate";
import { aiAgentDevelopmentConfig } from "@/src/data/service-pages";

export default function AiAgentDevelopment() {
  return <ServicePageTemplate config={aiAgentDevelopmentConfig} />;
}
