import { useEffect, useState } from "react";
import { getCampaigns } from "../services/api.js";
import { clearSession } from "../utils/storage.js";

/**
 * Custom hook for managing campaign data
 * @param {Object} session - User session with token
 * @returns {Object} Campaigns and loading state
 */
export function useCampaign(session) {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!session?.token) {
      setCampaigns([]);
      setError(null);
      return;
    }

    setLoading(true);
    getCampaigns(session.token)
      .then(({ campaigns: savedCampaigns }) => {
        setCampaigns(savedCampaigns || []);
        setError(null);
      })
      .catch((err) => {
        console.error("Failed to load campaigns:", err);
        
        // If it's an authentication error, clear the session
        if (err.message.includes('Authentication') || err.message.includes('Session expired')) {
          console.log('Session expired, clearing...');
          clearSession();
          // Reload the page to show login screen
          window.location.reload();
        } else {
          setError(err.message);
          setCampaigns([]);
        }
      })
      .finally(() => {
        setLoading(false);
      });
  }, [session?.token]);

  const addCampaign = (campaign) => {
    setCampaigns((current) => [campaign, ...current].slice(0, 25));
  };

  return {
    campaigns,
    loading,
    error,
    addCampaign,
  };
}
