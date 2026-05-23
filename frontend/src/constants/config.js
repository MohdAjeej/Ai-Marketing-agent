/**
 * Application configuration constants
 */

export const STORAGE_KEYS = {
  CAMPAIGN: "ai-marketing-agent-campaign",
  SESSION: "ai-marketing-agent-session",
};

export const INITIAL_CONFIG = {
  provider: "ChatGPT Codex",
  industry: "Manufacturing",
  region: "India",
  objective:
    "Book qualified discovery calls with sales leaders who need AI-assisted lead qualification, CRM enrichment, proposal generation, and personalized outreach.",
  dataPolicy: "Approved public business data, CRM contacts, opt-in lists, and vendor APIs only",
  campaignSize: 6,
  requireReview: true,
};

export const AI_PROVIDERS = ["ChatGPT Codex", "Claude", "DeepSeek"];

export const DATA_POLICIES = [
  "Approved public business data, CRM contacts, opt-in lists, and vendor APIs only",
  "CRM and opt-in contacts only",
  "Manual review required before outreach",
];

export const CAMPAIGN_SIZE_LIMITS = {
  MIN: 3,
  MAX: 8,
};

export const SCORE_THRESHOLDS = {
  HIGH: 82,
  MEDIUM: 68,
};
