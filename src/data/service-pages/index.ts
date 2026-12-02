export type {
  ServiceCapabilityItem,
  ServiceDeliverableGroup,
  ServiceTechGroup,
  ServiceApplicationItem,
  ServiceMethodologyStep,
  ServiceDifferentiator,
  ServiceRelatedLink,
  ServiceFaqItem,
  ServicePageConfig,
} from "./types";

import {
  webDevelopmentConfig,
  ecommerceDevelopmentConfig,
} from "./web-ecommerce";
import {
  webDesignConfig,
  uiUxDesignConfig,
  graphicDesignConfig,
} from "./design-creative";
import {
  mobileAppDevelopmentConfig,
  seoDigitalMarketingConfig,
  dataEntryServicesConfig,
} from "./mobile-seo-data";
import {
  aiDevelopmentConfig,
  generativeAiDevelopmentConfig,
  aiSearchRagConfig,
} from "./ai-core";
import {
  aiAgentDevelopmentConfig,
  aiChatbotDevelopmentConfig,
  aiAutomationSolutionsConfig,
} from "./ai-applied";

export {
  webDevelopmentConfig,
  ecommerceDevelopmentConfig,
  webDesignConfig,
  uiUxDesignConfig,
  graphicDesignConfig,
  mobileAppDevelopmentConfig,
  seoDigitalMarketingConfig,
  dataEntryServicesConfig,
  aiDevelopmentConfig,
  generativeAiDevelopmentConfig,
  aiSearchRagConfig,
  aiAgentDevelopmentConfig,
  aiChatbotDevelopmentConfig,
  aiAutomationSolutionsConfig,
};

export const ALL_SERVICE_PAGE_CONFIGS = [
  webDevelopmentConfig,
  ecommerceDevelopmentConfig,
  webDesignConfig,
  uiUxDesignConfig,
  graphicDesignConfig,
  mobileAppDevelopmentConfig,
  seoDigitalMarketingConfig,
  dataEntryServicesConfig,
  aiDevelopmentConfig,
  generativeAiDevelopmentConfig,
  aiSearchRagConfig,
  aiAgentDevelopmentConfig,
  aiChatbotDevelopmentConfig,
  aiAutomationSolutionsConfig,
];
