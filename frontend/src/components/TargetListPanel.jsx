/**
 * Target customer list panel component
 * Displays the automatically developed target customer list
 */
export function TargetListPanel({ leads }) {
  return (
    <article className="panel">
      <p className="eyebrow">Step 3</p>
      <h3>Target customer list</h3>
      <div className="stack-list">
        {leads.map((lead) => (
          <div className="list-item" key={lead.company}>
            <strong>{lead.company}</strong>
            <p>
              {lead.contact}, {lead.role}. Signals: {lead.signals.join(", ")}.
            </p>
          </div>
        ))}
      </div>
    </article>
  );
}
