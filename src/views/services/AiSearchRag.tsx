"use client";

import React from "react";
import { ServicePageTemplate } from "@/src/components/services/ServicePageTemplate";
import { aiSearchRagConfig } from "@/src/data/service-pages";

export default function AiSearchRag() {
  return <ServicePageTemplate config={aiSearchRagConfig} />;
}
