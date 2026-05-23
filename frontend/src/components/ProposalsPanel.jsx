import { ClipboardCopy } from "lucide-react";

/**
 * Proposals panel component
 * Displays customized pitch and proposal for each target lead
 */
export function ProposalsPanel({ proposals, onCopyPrompt }) {
  return (
    <article className="panel wide">
      <div className="panel-head">
        <div>
          <p className="eyebrow">Step 4</p>
          <h3>Customized pitch and proposal</h3>
        </div>
        <button className="ghost" onClick={onCopyPrompt}>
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
  );
}
