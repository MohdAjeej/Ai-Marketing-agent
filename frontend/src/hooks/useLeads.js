import { useMemo } from "react";
import { leadSeed } from "../constants/data.js";
import { priorityFor, scoreLead } from "../utils/leadScoring.js";

/**
 * Custom hook for managing leads with scoring and filtering
 * @param {Object} config - Campaign configuration
 * @returns {Object} Qualified and target leads
 */
export function useLeads(config) {
  // Calculate scores and priorities for all leads
  const qualifiedLeads = useMemo(
    () =>
      leadSeed
        .map((lead) => {
          const score = scoreLead(lead, config);
          return { ...lead, score, priority: priorityFor(score) };
        })
        .sort((a, b) => b.score - a.score),
    [config]
  );

  // Get top leads based on campaign size
  const targetLeads = useMemo(
    () => qualifiedLeads.slice(0, Number(config.campaignSize)),
    [qualifiedLeads, config.campaignSize]
  );

  return {
    qualifiedLeads,
    targetLeads,
  };
}
