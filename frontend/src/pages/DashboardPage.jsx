import { useState } from "react";
import { BarChart3, Database, LogOut, Mail, Save, ShieldCheck, Sparkles, Target } from "lucide-react";
import { CampaignHistory } from "../components/CampaignHistory.jsx";
import { ConfigSidebar } from "../components/ConfigSidebar.jsx";
import { EmailsPanel } from "../components/EmailsPanel.jsx";
import { LeadsTable } from "../components/LeadsTable.jsx";
import { MarketsPanel } from "../components/MarketsPanel.jsx";
import { Metric } from "../components/Metric.jsx";
import { ProposalsPanel } from "../components/ProposalsPanel.jsx";
import { TargetListPanel } from "../components/TargetListPanel.jsx";
import { marketMap } from "../constants/data.js";
import { useCampaign } from "../hooks/useCampaign.js";
import { useLeads } from "../hooks/useLeads.js";
import { createCampaign } from "../services/api.js";
import { exportCsv } from "../utils/csvExport.js";
import { buildBulkEmails } from "../utils/emailGenerator.js";
import { buildProposals } from "../utils/proposalGenerator.js";
import { clearSession, saveCampaignToLocal } from "../utils/storage.js";

/**
 * Main dashboard page component
 * Campaign management and lead generation interface
 */
export function DashboardPage({ session, config, onConfigChange, onSignOut }) {
  const [status, setStatus] = useState("Ready");
  const [savedAt, setSavedAt] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  const { qualifiedLeads, targetLeads } = useLeads(config);
  const { campaigns, addCampaign } = useCampaign(session);

  const markets = marketMap[config.industry] || [];
  const proposals = buildProposals(targetLeads, config);
  const emails = buildBulkEmails(targetLeads, config);
  const reviewFlags = config.requireReview ? 1 : 0;

  const runAgent = () => {
    setStatus(`Running ${config.provider}...`);
    
    // Simulate AI processing
    setTimeout(() => {
      setStatus("Analyzing leads...");
    }, 300);
    
    setTimeout(() => {
      setStatus("Generating proposals...");
    }, 600);
    
    setTimeout(() => {
      setStatus("Creating personalized emails...");
    }, 900);
    
    setTimeout(() => {
      // Force re-render to show updated data
      setRefreshKey(prev => prev + 1);
      setStatus("✅ Campaign ready!");
      
      // Scroll to results
      setTimeout(() => {
        const metricsSection = document.querySelector('.metrics');
        if (metricsSection) {
          metricsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
      
      // Reset status after 3 seconds
      setTimeout(() => {
        setStatus("Ready");
      }, 3000);
    }, 1200);
  };

  const saveCampaign = async () => {
    const saved = saveCampaignToLocal(config);
    setSavedAt(saved);

    if (!session?.token) {
      setStatus("Saved locally");
      return;
    }

    try {
      const { campaign } = await createCampaign(
        {
          name: `${config.industry} ${config.region} campaign`,
          config,
          markets,
          targetLeads,
          proposals,
          emails,
        },
        session.token
      );
      addCampaign(campaign);
      setStatus("Saved to MongoDB");
    } catch (error) {
      setStatus(error.message);
    }
  };

  const copyPrompt = async () => {
    const prompt = [
      `AI engine: ${config.provider}`,
      `Industry: ${config.industry}`,
      `Region: ${config.region}`,
      `Objective: ${config.objective}`,
      `Data policy: ${config.dataPolicy}`,
      `Human review required: ${config.requireReview ? "yes" : "no"}`,
      "Task: identify compliant lead sources, score accounts, produce a target customer list, write customized proposal angles, and draft one concise email per lead.",
      `Leads: ${JSON.stringify(targetLeads, null, 2)}`,
    ].join("\n\n");

    await navigator.clipboard.writeText(prompt);
    setStatus("AI prompt copied");
  };

  const handleSignOut = () => {
    clearSession();
    onSignOut();
    setStatus("Signed out");
  };

  const handleExport = () => {
    exportCsv(targetLeads, emails);
    setStatus("✅ CSV exported!");
    setTimeout(() => setStatus("Ready"), 2000);
  };

  return (
    <main className="app-shell">
      <ConfigSidebar
        config={config}
        userName={session.user.name}
        onConfigChange={onConfigChange}
        onRun={runAgent}
        onExport={handleExport}
      />

      <section className="workspace">
        <header className="topbar">
          <div>
            <p className="eyebrow">Pipeline cockpit</p>
            <h2>Find markets, rank accounts, write pitch angles, and prepare custom outreach.</h2>
          </div>
          <div className="top-actions">
            <div className="status-pill">
              <Sparkles size={16} aria-hidden="true" />
              {status}
            </div>
            <button className="ghost" onClick={handleSignOut}>
              <LogOut size={16} aria-hidden="true" /> Sign out
            </button>
          </div>
        </header>

        <section className="metrics" aria-label="Agent metrics">
          <Metric icon={Target} label="target accounts" value={targetLeads.length} />
          <Metric icon={BarChart3} label="market openings" value={markets.length} />
          <Metric icon={Mail} label="email drafts" value={emails.length} />
          <Metric icon={ShieldCheck} label="review flags" value={reviewFlags} />
        </section>

        <section className="db-note">
          <Database size={20} aria-hidden="true" />
          <div>
            <strong>MongoDB enabled</strong>
            <p>
              Accounts and saved campaigns are handled by the Express backend. Lead data should come from approved CRM,
              opt-in, public business, or enrichment-provider sources.
            </p>
          </div>
          <button className="ghost" onClick={saveCampaign}>
            <Save size={16} aria-hidden="true" /> Save campaign
          </button>
        </section>

        {savedAt && <p className="save-line">Last local save: {savedAt}</p>}

        <section className="panel-grid">
          <LeadsTable leads={qualifiedLeads} onRefresh={runAgent} />
          <MarketsPanel markets={markets} />
          <TargetListPanel leads={targetLeads} />
          <ProposalsPanel proposals={proposals} onCopyPrompt={copyPrompt} />
          <EmailsPanel emails={emails} />
          <CampaignHistory campaigns={campaigns} />
        </section>
      </section>
    </main>
  );
}
