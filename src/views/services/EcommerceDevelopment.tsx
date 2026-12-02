"use client";

import React from "react";
import { ServicePageTemplate } from "@/src/components/services/ServicePageTemplate";
import { ecommerceDevelopmentConfig } from "@/src/data/service-pages";

export default function EcommerceDevelopment() {
  return <ServicePageTemplate config={ecommerceDevelopmentConfig} />;
}
