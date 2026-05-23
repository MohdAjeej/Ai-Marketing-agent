/**
 * Generate customized proposal for a lead
 * @param {Object} lead - Lead data
 * @param {Object} config - Campaign configuration
 * @returns {Object} Proposal with title and points
 */
export function buildProposal(lead, config) {
  return {
    title: `${lead.company}: 30-day AI marketing pilot`,
    points: [
      `Focus: ${config.objective}`,
      `Lead angle: ${lead.signals.join(", ")}.`,
      "Pilot: enrich existing contacts, score top accounts, draft personalized emails, and prepare proposal angles for sales review.",
      "Success metric: approved target list, reply rate, booked meetings, and sales team time saved.",
    ],
  };
}

/**
 * Generate proposals for multiple leads
 * @param {Array} leads - Array of leads
 * @param {Object} config - Campaign configuration
 * @param {number} limit - Maximum number of proposals to generate
 * @returns {Array} Array of proposals
 */
export function buildProposals(leads, config, limit = 3) {
  return leads.slice(0, limit).map((lead) => buildProposal(lead, config));
}
