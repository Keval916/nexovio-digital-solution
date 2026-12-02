"use client";

import React from "react";
import { ServicePageTemplate } from "@/src/components/services/ServicePageTemplate";
import { webDevelopmentConfig } from "@/src/data/service-pages";

export default function WebDevelopment() {
  return <ServicePageTemplate config={webDevelopmentConfig} />;
}
