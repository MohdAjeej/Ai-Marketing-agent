import { SCORE_THRESHOLDS } from "../constants/config.js";

/**
 * Calculate lead score based on multiple criteria
 * @param {Object} lead - Lead data
 * @param {Object} config - Campaign configuration
 * @returns {number} Score between 0-100
 */
export function scoreLead(lead, config) {
  let score = 42; // Base score

  // Industry match bonus
  if (lead.industry === config.industry) {
    score += 24;
  }

  // Region match bonus
  if (lead.region === config.region) {
    score += 20;
  }

  // Enterprise size bonus
  if (lead.size === "Enterprise") {
    score += 7;
  }

  // Opt-in source bonus
  if (lead.source.toLowerCase().includes("opt-in")) {
    score += 4;
  }

  // Multiple signals bonus
  if (lead.signals.length >= 3) {
    score += 6;
  }

  return Math.min(score, 100);
}

/**
 * Determine priority level based on score
 * @param {number} score - Lead score
 * @returns {string} Priority level: High, Medium, or Low
 */
export function priorityFor(score) {
  if (score >= SCORE_THRESHOLDS.HIGH) return "High";
  if (score >= SCORE_THRESHOLDS.MEDIUM) return "Medium";
  return "Low";
}

/**
 * Sort leads by score in descending order
 * @param {Array} leads - Array of leads
 * @returns {Array} Sorted leads
 */
export function sortLeadsByScore(leads) {
  return [...leads].sort((a, b) => b.score - a.score);
}
