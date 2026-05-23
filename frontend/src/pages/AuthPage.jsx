import { useState } from "react";
import { BrainCircuit, LogIn, UserPlus } from "lucide-react";
import { signIn, signUp } from "../services/api.js";
import { saveSession } from "../utils/storage.js";

/**
 * Authentication page component
 * Handles user sign in and sign up
 */
export function AuthPage({ onAuth }) {
  const [mode, setMode] = useState("signin");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const isSignup = mode === "signup";

  const updateForm = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const submitAuth = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const payload = isSignup
        ? await signUp(form)
        : await signIn({ email: form.email, password: form.password });

      saveSession(payload);
      onAuth(payload);
    } catch (authError) {
      setError(authError.message);
    } finally {
      setLoading(false);
    }
  };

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
          <button
            type="button"
            className={mode === "signin" ? "active" : ""}
            onClick={() => setMode("signin")}
          >
            <LogIn size={16} aria-hidden="true" /> Sign in
          </button>
          <button
            type="button"
            className={mode === "signup" ? "active" : ""}
            onClick={() => setMode("signup")}
          >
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
            <input
              value={form.name}
              onChange={(e) => updateForm("name", e.target.value)}
              placeholder="Your name"
            />
          </label>
        )}

        <label className="field light">
          <span>Email</span>
          <input
            type="email"
            value={form.email}
            onChange={(e) => updateForm("email", e.target.value)}
            placeholder="you@company.com"
          />
        </label>

        <label className="field light">
          <span>Password</span>
          <input
            type="password"
            value={form.password}
            onChange={(e) => updateForm("password", e.target.value)}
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
