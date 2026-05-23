import { BadgeCheck } from "lucide-react";

/**
 * Campaign history component
 * Displays saved campaigns from MongoDB
 */
export function CampaignHistory({ campaigns }) {
  return (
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
  );
}
