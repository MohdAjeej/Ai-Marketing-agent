import { STORAGE_KEYS } from "../constants/config.js";

/**
 * Save campaign data to localStorage
 * @param {Object} config - Campaign configuration
 * @returns {string} Timestamp of save
 */
export function saveCampaignToLocal(config) {
  const savedAt = new Date().toLocaleString();
  localStorage.setItem(
    STORAGE_KEYS.CAMPAIGN,
    JSON.stringify({ config, savedAt })
  );
  return savedAt;
}

/**
 * Load campaign data from localStorage
 * @returns {Object|null} Saved campaign data or null
 */
export function loadCampaignFromLocal() {
  const saved = localStorage.getItem(STORAGE_KEYS.CAMPAIGN);
  return saved ? JSON.parse(saved) : null;
}

/**
 * Save session data to localStorage
 * @param {Object} session - Session data with user and token
 */
export function saveSession(session) {
  localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(session));
}

/**
 * Load session data from localStorage
 * @returns {Object|null} Session data or null
 */
export function loadSession() {
  const saved = localStorage.getItem(STORAGE_KEYS.SESSION);
  return saved ? JSON.parse(saved) : null;
}

/**
 * Clear session data from localStorage
 */
export function clearSession() {
  localStorage.removeItem(STORAGE_KEYS.SESSION);
}
