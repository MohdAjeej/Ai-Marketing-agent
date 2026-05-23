import { Search } from "lucide-react";

/**
 * Leads table component
 * Displays all qualified leads with LinkedIn profiles, phone numbers, and scores
 */
export function LeadsTable({ leads, onRefresh }) {
  return (
    <article className="panel wide">
      <div className="panel-head">
        <div>
          <p className="eyebrow">Step 1</p>
          <h3>Potential leads and customers</h3>
        </div>
        <button className="ghost" onClick={onRefresh}>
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
            {leads.map((lead) => (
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
                  <span className={`score priority-${lead.priority.toLowerCase()}`}>
                    {lead.priority}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </article>
  );
}
