import { useEffect, useMemo, useState } from "react";
import {
  BadgeCheck,
  BarChart3,
  BrainCircuit,
  ClipboardCopy,
  Database,
  Download,
  LogIn,
  LogOut,
  Mail,
  Phone,
  Play,
  Save,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  UserPlus,
} from "lucide-react";
import { industries, leadSeed, marketMap, regions } from "./data.js";

const storageKey = "ai-marketing-agent-campaign";
const sessionKey = "ai-marketing-agent-session";

const initialConfig = {
  provider: "ChatGPT Codex",
  industry: "Manufacturing",
  region: "India",
  objective:
    "Book qualified discovery calls with sales leaders who need AI-assisted lead qualification, CRM enrichment, proposal generation, and personalized outreach.",
  dataPolicy: "Approved public business data, CRM contacts, opt-in lists, and vendor APIs only",
  campaignSize: 6,
  requireReview: true,
};

async function api(path, options = {}) {
  const response = await fetch(`/api${path}`, {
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

function scoreLead(lead, config) {
  let score = 42;
  if (lead.industry === config.industry) score += 24;
  if (lead.region === config.region) score += 20;
  if (lead.size === "Enterprise") score += 7;
  if (lead.source.toLowerCase().includes("opt-in")) score += 4;
  if (lead.signals.length >= 3) score += 6;
  return Math.min(score, 100);
}

function priorityFor(score) {
  if (score >= 82) return "High";
  if (score >= 68) return "Medium";
  return "Low";
}

function firstName(name) {
  return name.split(" ")[0];
}

function buildEmail(lead, config) {
  return {
    company: lead.company,
    to: `${lead.contact} <${lead.email}>`,
    subject: `${lead.company}: AI-assisted pipeline growth pilot`,
    body: `Hi ${firstName(lead.contact)}, I noticed ${lead.company} has signals around ${lead.signals[0]} and ${lead.signals[1]}. We help ${config.industry.toLowerCase()} teams qualify accounts, prepare tailored proposals, and keep follow-up consistent without adding manual sales admin. Would a short pilot for your ${config.region} pipeline be worth reviewing next week?`,
  };
}

function buildProposal(lead, config) {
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

function exportCsv(leads, emails) {
  const rows = [
    ["company", "contact", "role", "linkedin", "phone", "email", "source", "score", "priority", "subject", "email_body"],
    ...leads.map((lead) => {
      const email = emails.find((item) => item.company === lead.company) || buildEmail(lead, initialConfig);
      return [
        lead.company,
        lead.contact,
        lead.role,
        lead.linkedin,
        lead.phone,
        lead.email,
        lead.source,
        lead.score,
        lead.priority,
        email.subject,
        email.body,
      ];
    }),
  ];
  const csv = rows.map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "ai-marketing-agent-campaign.csv";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function Metric({ icon: Icon, label, value }) {
  return (
    <article className="metric">
      <Icon size={19} aria-hidden="true" />
      <span>{value}</span>
      <p>{label}</p>
    </article>
  );
}

function AuthScreen({ onAuth }) {
  const [mode, setMode] = useState("signin");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const isSignup = mode === "signup";

  function updateForm(key, value) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function submitAuth(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const payload = isSignup
        ? await api("/auth/signup", { method: "POST", body: JSON.stringify(form) })
        : await api("/auth/signin", {
            method: "POST",
            body: JSON.stringify({ email: form.email, password: form.password }),
          });
      localStorage.setItem(sessionKey, JSON.stringify(payload));
      onAuth(payload);
    } catch (authError) {
      setError(authError.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-shell">
      <section className="auth-intro">
        <div className="logo-mark">
          <BrainCircuit size={25} aria-hidden="true" />
        </div>
        <p className="eyebrow">AI Marketing Agent</p>
        <h1>Find leads, shape markets, and prepare personalized campaigns.</h1>
        <div className="auth-points">
          <span>Lead discovery</span>
          <span>Target lists</span>
          <span>Proposal drafts</span>
          <span>Bulk email preparation</span>
        </div>
      </section>

      <form className="auth-card" onSubmit={submitAuth}>
        <div className="auth-tabs" role="tablist" aria-label="Authentication mode">
          <button type="button" className={mode === "signin" ? "active" : ""} onClick={() => setMode("signin")}>
            <LogIn size={16} aria-hidden="true" /> Sign in
          </button>
          <button type="button" className={mode === "signup" ? "active" : ""} onClick={() => setMode("signup")}>
            <UserPlus size={16} aria-hidden="true" /> Sign up
          </button>
        </div>

        <div>
          <p className="eyebrow">{isSignup ? "Create account" : "Welcome back"}</p>
          <h2>{isSignup ? "Start your workspace" : "Open your campaign cockpit"}</h2>
        </div>

        {isSignup && (
          <label className="field light">
            <span>Name</span>
            <input value={form.name} onChange={(event) => updateForm("name", event.target.value)} placeholder="Your name" />
          </label>
        )}

        <label className="field light">
          <span>Email</span>
          <input
            type="email"
            value={form.email}
            onChange={(event) => updateForm("email", event.target.value)}
            placeholder="you@company.com"
          />
        </label>

        <label className="field light">
          <span>Password</span>
          <input
            type="password"
            value={form.password}
            onChange={(event) => updateForm("password", event.target.value)}
            placeholder="At least 6 characters"
          />
        </label>

        {error && <p className="error-line">{error}</p>}

        <button className="primary full" disabled={loading}>
          {isSignup ? <UserPlus size={17} aria-hidden="true" /> : <LogIn size={17} aria-hidden="true" />}
          {loading ? "Please wait" : isSignup ? "Create account" : "Sign in"}
        </button>

        <p className="auth-note">
          MongoDB stores user accounts and saved campaigns. Use approved sources only for LinkedIn profile URLs, phone
          numbers, and outreach contacts.
        </p>
      </form>
    </main>
  );
}

function App() {
  const [session, setSession] = useState(null);
  const [config, setConfig] = useState(initialConfig);
  const [status, setStatus] = useState("Ready");
  const [savedAt, setSavedAt] = useState("");
  const [campaigns, setCampaigns] = useState([]);

  useEffect(() => {
    const savedSession = localStorage.getItem(sessionKey);
    if (savedSession) {
      setSession(JSON.parse(savedSession));
    }

    const saved = localStorage.getItem(storageKey);
    if (saved) {
      const parsed = JSON.parse(saved);
      setConfig({ ...initialConfig, ...parsed.config });
      setSavedAt(parsed.savedAt || "");
    }
  }, []);

  useEffect(() => {
    if (!session?.token) return;

    api("/campaigns", { token: session.token })
      .then(({ campaigns: savedCampaigns }) => setCampaigns(savedCampaigns))
      .catch(() => setStatus("Backend unavailable"));
  }, [session]);

  const qualifiedLeads = useMemo(
    () =>
      leadSeed
        .map((lead) => {
          const score = scoreLead(lead, config);
          return { ...lead, score, priority: priorityFor(score) };
        })
        .sort((a, b) => b.score - a.score),
    [config],
  );

  const targetLeads = qualifiedLeads.slice(0, Number(config.campaignSize));
  const markets = marketMap[config.industry] || [];
  const proposals = targetLeads.slice(0, 3).map((lead) => buildProposal(lead, config));
  const emails = targetLeads.map((lead) => buildEmail(lead, config));
  const reviewFlags = config.requireReview ? 1 : 0;

  function updateConfig(key, value) {
    setConfig((current) => ({ ...current, [key]: value }));
  }

  function runAgent() {
    setStatus(`Running ${config.provider}`);
    window.setTimeout(() => setStatus("Campaign ready"), 450);
  }

  async function saveCampaign() {
    const saved = new Date().toLocaleString();
    localStorage.setItem(storageKey, JSON.stringify({ config, savedAt: saved }));
    setSavedAt(saved);

    if (!session?.token) {
      setStatus("Saved locally");
      return;
    }

    try {
      const { campaign } = await api("/campaigns", {
        method: "POST",
        token: session.token,
        body: JSON.stringify({
          name: `${config.industry} ${config.region} campaign`,
          config,
          markets,
          targetLeads,
          proposals,
          emails,
        }),
      });
      setCampaigns((current) => [campaign, ...current].slice(0, 25));
      setStatus("Saved to MongoDB");
    } catch (error) {
      setStatus(error.message);
    }
  }

  async function copyPrompt() {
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
  }

  function signOut() {
    localStorage.removeItem(sessionKey);
    setSession(null);
    setCampaigns([]);
    setStatus("Signed out");
  }

  if (!session) {
    return <AuthScreen onAuth={setSession} />;
  }

  return (
    <main className="app-shell">
      <aside className="sidebar" aria-label="Agent setup">
        <div className="brand-block">
          <div className="logo-mark">
            <BrainCircuit size={24} aria-hidden="true" />
          </div>
          <p className="eyebrow">AI Marketing Agent</p>
          <h1>Lead-to-proposal command center</h1>
          <p className="user-line">Signed in as {session.user.name}</p>
        </div>

        <label className="field">
          <span>AI engine</span>
          <select value={config.provider} onChange={(event) => updateConfig("provider", event.target.value)}>
            <option>ChatGPT Codex</option>
            <option>Claude</option>
            <option>DeepSeek</option>
          </select>
        </label>

        <label className="field">
          <span>Target industry</span>
          <select value={config.industry} onChange={(event) => updateConfig("industry", event.target.value)}>
            {industries.map((industry) => (
              <option key={industry}>{industry}</option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Market region</span>
          <select value={config.region} onChange={(event) => updateConfig("region", event.target.value)}>
            {regions.map((region) => (
              <option key={region}>{region}</option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Campaign objective</span>
          <textarea rows="5" value={config.objective} onChange={(event) => updateConfig("objective", event.target.value)} />
        </label>

        <label className="field">
          <span>Data source policy</span>
          <select value={config.dataPolicy} onChange={(event) => updateConfig("dataPolicy", event.target.value)}>
            <option>Approved public business data, CRM contacts, opt-in lists, and vendor APIs only</option>
            <option>CRM and opt-in contacts only</option>
            <option>Manual review required before outreach</option>
          </select>
        </label>

        <label className="field">
          <span>Target list size</span>
          <input
            min="3"
            max="8"
            type="range"
            value={config.campaignSize}
            onChange={(event) => updateConfig("campaignSize", event.target.value)}
          />
          <strong>{config.campaignSize} accounts</strong>
        </label>

        <label className="check-field">
          <input
            type="checkbox"
            checked={config.requireReview}
            onChange={(event) => updateConfig("requireReview", event.target.checked)}
          />
          <span>Require human approval before email send</span>
        </label>

        <div className="button-grid">
          <button className="primary" onClick={runAgent}>
            <Play size={17} aria-hidden="true" /> Run
          </button>
          <button className="secondary" onClick={() => exportCsv(targetLeads, emails)}>
            <Download size={17} aria-hidden="true" /> CSV
          </button>
        </div>
      </aside>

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
            <button className="ghost" onClick={signOut}>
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
          <article className="panel wide">
            <div className="panel-head">
              <div>
                <p className="eyebrow">Step 1</p>
                <h3>Potential leads and customers</h3>
              </div>
              <button className="ghost" onClick={runAgent}>
                <Search size={16} aria-hidden="true" /> Refresh
              </button>
            </div>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Company</th>
                    <th>Contact</th>
                    <th>LinkedIn</th>
                    <th>Phone</th>
                    <th>Source</th>
                    <th>Fit</th>
                    <th>Priority</th>
                  </tr>
                </thead>
                <tbody>
                  {qualifiedLeads.map((lead) => (
                    <tr key={lead.company}>
                      <td>
                        <strong>{lead.company}</strong>
                        <span>
                          {lead.industry} | {lead.region}
                        </span>
                      </td>
                      <td>
                        {lead.contact}
                        <span>{lead.role}</span>
                      </td>
                      <td>{lead.linkedin}</td>
                      <td>{lead.phone}</td>
                      <td>{lead.source}</td>
                      <td>
                        <span className="score">{lead.score}</span>
                      </td>
                      <td>
                        <span className={`score priority-${lead.priority.toLowerCase()}`}>{lead.priority}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>

          <article className="panel">
            <p className="eyebrow">Step 2</p>
            <h3>New markets to approach</h3>
            <div className="stack-list">
              {markets.map(([name, detail]) => (
                <div className="list-item" key={name}>
                  <strong>{name}</strong>
                  <p>{detail}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="panel">
            <p className="eyebrow">Step 3</p>
            <h3>Target customer list</h3>
            <div className="stack-list">
              {targetLeads.map((lead) => (
                <div className="list-item" key={lead.company}>
                  <strong>{lead.company}</strong>
                  <p>
                    {lead.contact}, {lead.role}. Signals: {lead.signals.join(", ")}.
                  </p>
                </div>
              ))}
            </div>
          </article>

          <article className="panel wide">
            <div className="panel-head">
              <div>
                <p className="eyebrow">Step 4</p>
                <h3>Customized pitch and proposal</h3>
              </div>
              <button className="ghost" onClick={copyPrompt}>
                <ClipboardCopy size={16} aria-hidden="true" /> Copy prompt
              </button>
            </div>
            <div className="proposal-grid">
              {proposals.map((proposal) => (
                <section className="proposal-card" key={proposal.title}>
                  <h4>{proposal.title}</h4>
                  {proposal.points.map((point) => (
                    <p key={point}>{point}</p>
                  ))}
                </section>
              ))}
            </div>
          </article>

          <article className="panel wide">
            <div className="panel-head">
              <div>
                <p className="eyebrow">Step 5</p>
                <h3>Bulk email with customization</h3>
              </div>
              <div className="approval-pill">
                <Phone size={15} aria-hidden="true" /> Review before send
              </div>
            </div>
            <div className="email-grid">
              {emails.map((email) => (
                <section className="email-card" key={email.company}>
                  <h4>{email.subject}</h4>
                  <p>
                    <strong>To:</strong> {email.to}
                  </p>
                  <p>{email.body}</p>
                </section>
              ))}
            </div>
          </article>

          <article className="panel wide">
            <div className="panel-head">
              <div>
                <p className="eyebrow">Saved campaigns</p>
                <h3>MongoDB campaign history</h3>
              </div>
              <div className="approval-pill">
                <BadgeCheck size={15} aria-hidden="true" /> {campaigns.length} saved
              </div>
            </div>
            <div className="stack-list compact">
              {campaigns.length === 0 ? (
                <div className="list-item">
                  <strong>No saved campaigns yet</strong>
                  <p>Save this campaign after running the agent to store it in MongoDB.</p>
                </div>
              ) : (
                campaigns.map((campaign) => (
                  <div className="list-item" key={campaign._id}>
                    <strong>{campaign.name}</strong>
                    <p>
                      {campaign.targetLeads.length} leads, {campaign.emails.length} emails. Updated{" "}
                      {new Date(campaign.updatedAt).toLocaleString()}.
                    </p>
                  </div>
                ))
              )}
            </div>
          </article>
        </section>
      </section>
    </main>
  );
}

export { App };
