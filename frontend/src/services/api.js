/**
 * API service for backend communication
 */

const API_BASE = "/api";

/**
 * Generic API request handler
 * @param {string} path - API endpoint path
 * @param {Object} options - Request options
 * @returns {Promise<Object>} Response data
 */
async function api(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.token ? { Authorization: `Bearer ${options.token}` } : {}),
      ...options.headers,
    },
  });

  const payload = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(payload.message || "Request failed.");
  }

  return payload;
}

/**
 * Sign up a new user
 * @param {Object} credentials - User credentials (name, email, password)
 * @returns {Promise<Object>} User data and token
 */
export async function signUp(credentials) {
  return api("/auth/signup", {
    method: "POST",
    body: JSON.stringify(credentials),
  });
}

/**
 * Sign in an existing user
 * @param {Object} credentials - User credentials (email, password)
 * @returns {Promise<Object>} User data and token
 */
export async function signIn(credentials) {
  return api("/auth/signin", {
    method: "POST",
    body: JSON.stringify(credentials),
  });
}

/**
 * Get all campaigns for the authenticated user
 * @param {string} token - Authentication token
 * @returns {Promise<Object>} Campaigns data
 */
export async function getCampaigns(token) {
  return api("/campaigns", { token });
}

/**
 * Create a new campaign
 * @param {Object} campaignData - Campaign data
 * @param {string} token - Authentication token
 * @returns {Promise<Object>} Created campaign
 */
export async function createCampaign(campaignData, token) {
  return api("/campaigns", {
    method: "POST",
    token,
    body: JSON.stringify(campaignData),
  });
}

/**
 * Check API health
 * @returns {Promise<Object>} Health status
 */
export async function checkHealth() {
  return api("/health");
}
