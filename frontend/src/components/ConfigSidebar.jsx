import { BrainCircuit, Download, Play } from "lucide-react";
import { AI_PROVIDERS, CAMPAIGN_SIZE_LIMITS, DATA_POLICIES } from "../constants/config.js";
import { industries, regions } from "../constants/data.js";

/**
 * Configuration sidebar component
 * Agent setup and campaign configuration
 */
export function ConfigSidebar({ config, userName, onConfigChange, onRun, onExport }) {
  const updateConfig = (key, value) => {
    onConfigChange({ ...config, [key]: value });
  };

  return (
    <aside className="sidebar" aria-label="Agent setup">
      <div className="brand-block">
        <div className="logo-mark">
          <BrainCircuit size={24} aria-hidden="true" />
        </div>
        <p className="eyebrow">AI Marketing Agent</p>
        <h1>Lead-to-proposal command center</h1>
        <p className="user-line">Signed in as {userName}</p>
      </div>

      <label className="field">
        <span>AI engine</span>
        <select value={config.provider} onChange={(e) => updateConfig("provider", e.target.value)}>
          {AI_PROVIDERS.map((provider) => (
            <option key={provider}>{provider}</option>
          ))}
        </select>
      </label>

      <label className="field">
        <span>Target industry</span>
        <select value={config.industry} onChange={(e) => updateConfig("industry", e.target.value)}>
          {industries.map((industry) => (
            <option key={industry}>{industry}</option>
          ))}
        </select>
      </label>

      <label className="field">
        <span>Market region</span>
        <select value={config.region} onChange={(e) => updateConfig("region", e.target.value)}>
          {regions.map((region) => (
            <option key={region}>{region}</option>
          ))}
        </select>
      </label>

      <label className="field">
        <span>Campaign objective</span>
        <textarea rows="5" value={config.objective} onChange={(e) => updateConfig("objective", e.target.value)} />
      </label>

      <label className="field">
        <span>Data source policy</span>
        <select value={config.dataPolicy} onChange={(e) => updateConfig("dataPolicy", e.target.value)}>
          {DATA_POLICIES.map((policy) => (
            <option key={policy}>{policy}</option>
          ))}
        </select>
      </label>

      <label className="field">
        <span>Target list size</span>
        <input
          min={CAMPAIGN_SIZE_LIMITS.MIN}
          max={CAMPAIGN_SIZE_LIMITS.MAX}
          type="range"
          value={config.campaignSize}
          onChange={(e) => updateConfig("campaignSize", e.target.value)}
        />
        <strong>{config.campaignSize} accounts</strong>
      </label>

      <label className="check-field">
        <input
          type="checkbox"
          checked={config.requireReview}
          onChange={(e) => updateConfig("requireReview", e.target.checked)}
        />
        <span>Require human approval before email send</span>
      </label>

      <div className="button-grid">
        <button className="primary" onClick={onRun}>
          <Play size={17} aria-hidden="true" /> Run
        </button>
        <button className="secondary" onClick={onExport}>
          <Download size={17} aria-hidden="true" /> CSV
        </button>
      </div>
    </aside>
  );
}
