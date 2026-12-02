"use client";

import React from "react";
import { ServicePageTemplate } from "@/src/components/services/ServicePageTemplate";
import { aiChatbotDevelopmentConfig } from "@/src/data/service-pages";

export default function AiChatbotDevelopment() {
  return <ServicePageTemplate config={aiChatbotDevelopmentConfig} />;
}
