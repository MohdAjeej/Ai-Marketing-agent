import { Phone } from "lucide-react";

/**
 * Emails panel component
 * Displays bulk email drafts with customization for each lead
 */
export function EmailsPanel({ emails }) {
  return (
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
  );
}
