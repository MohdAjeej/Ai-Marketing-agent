/**
 * Extract first name from full name
 * @param {string} name - Full name
 * @returns {string} First name
 */
export function firstName(name) {
  return name.split(" ")[0];
}

/**
 * Generate personalized email for a lead
 * @param {Object} lead - Lead data
 * @param {Object} config - Campaign configuration
 * @returns {Object} Email draft with to, subject, and body
 */
export function buildEmail(lead, config) {
  return {
    company: lead.company,
    to: `${lead.contact} <${lead.email}>`,
    subject: `${lead.company}: AI-assisted pipeline growth pilot`,
    body: `Hi ${firstName(lead.contact)}, I noticed ${lead.company} has signals around ${lead.signals[0]} and ${lead.signals[1]}. We help ${config.industry.toLowerCase()} teams qualify accounts, prepare tailored proposals, and keep follow-up consistent without adding manual sales admin. Would a short pilot for your ${config.region} pipeline be worth reviewing next week?`,
  };
}

/**
 * Generate bulk emails for multiple leads
 * @param {Array} leads - Array of leads
 * @param {Object} config - Campaign configuration
 * @returns {Array} Array of email drafts
 */
export function buildBulkEmails(leads, config) {
  return leads.map((lead) => buildEmail(lead, config));
}
