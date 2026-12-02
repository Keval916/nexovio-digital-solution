"use client";

import React from "react";
import { ServicePageTemplate } from "@/src/components/services/ServicePageTemplate";
import { mobileAppDevelopmentConfig } from "@/src/data/service-pages";

export default function MobileAppDevelopment() {
  return <ServicePageTemplate config={mobileAppDevelopmentConfig} />;
}
