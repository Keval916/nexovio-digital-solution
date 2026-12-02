"use client";

import React from "react";
import { ServicePageTemplate } from "@/src/components/services/ServicePageTemplate";
import { aiDevelopmentConfig } from "@/src/data/service-pages";

export default function AiDevelopment() {
  return <ServicePageTemplate config={aiDevelopmentConfig} />;
}
