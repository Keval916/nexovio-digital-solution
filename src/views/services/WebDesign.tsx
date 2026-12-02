"use client";

import React from "react";
import { ServicePageTemplate } from "@/src/components/services/ServicePageTemplate";
import { webDesignConfig } from "@/src/data/service-pages";

export default function WebDesign() {
  return <ServicePageTemplate config={webDesignConfig} />;
}
