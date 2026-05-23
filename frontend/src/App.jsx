import { useEffect, useState } from "react";
import { INITIAL_CONFIG } from "./constants/config.js";
import { AuthPage } from "./pages/AuthPage.jsx";
import { DashboardPage } from "./pages/DashboardPage.jsx";
import { clearSession, loadCampaignFromLocal, loadSession } from "./utils/storage.js";

/**
 * Main application component
 * Handles authentication state and routing between auth and dashboard
 */
export function App() {
  const [session, setSession] = useState(null);
  const [config, setConfig] = useState(INITIAL_CONFIG);
  const [isValidating, setIsValidating] = useState(true);

  // Load session and saved campaign on mount
  useEffect(() => {
    const validateSession = async () => {
      const savedSession = loadSession();
      
      if (savedSession?.token) {
        // Validate the token by making a test API call
        try {
          const response = await fetch('/api/health', {
            headers: {
              'Authorization': `Bearer ${savedSession.token}`
            }
          });
          
          if (response.ok) {
            // Token is valid
            setSession(savedSession);
          } else {
            // Token is invalid, clear it
            console.log('Saved session is invalid, clearing...');
            clearSession();
            setSession(null);
          }
        } catch (error) {
          // Network error or backend not running
          console.log('Could not validate session:', error.message);
          // Still set the session, let the dashboard handle the error
          setSession(savedSession);
        }
      }

      const savedCampaign = loadCampaignFromLocal();
      if (savedCampaign) {
        setConfig({ ...INITIAL_CONFIG, ...savedCampaign.config });
      }
      
      setIsValidating(false);
    };

    validateSession();
  }, []);

  // Show loading while validating
  if (isValidating) {
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        fontFamily: 'system-ui, sans-serif',
        color: '#17211f'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: '40px',
            height: '40px',
            border: '4px solid #dfe5e1',
            borderTop: '4px solid #08756f',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 16px'
          }}></div>
          <p>Loading...</p>
          <style>{`
            @keyframes spin {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }
          `}</style>
        </div>
      </div>
    );
  }

  const handleAuth = (authData) => {
    setSession(authData);
  };

  const handleSignOut = () => {
    setSession(null);
  };

  if (!session) {
    return <AuthPage onAuth={handleAuth} />;
  }

  return (
    <DashboardPage
      session={session}
      config={config}
      onConfigChange={setConfig}
      onSignOut={handleSignOut}
    />
  );
}
