"use client";

import React from "react";
import { ServicePageTemplate } from "@/src/components/services/ServicePageTemplate";
import { graphicDesignConfig } from "@/src/data/service-pages";

export default function GraphicDesign() {
  return <ServicePageTemplate config={graphicDesignConfig} />;
}
