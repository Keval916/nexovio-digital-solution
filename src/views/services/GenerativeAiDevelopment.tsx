"use client";

import React from "react";
import { ServicePageTemplate } from "@/src/components/services/ServicePageTemplate";
import { generativeAiDevelopmentConfig } from "@/src/data/service-pages";

export default function GenerativeAiDevelopment() {
  return <ServicePageTemplate config={generativeAiDevelopmentConfig} />;
}
