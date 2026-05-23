/**
 * Export leads and emails to CSV file
 * @param {Array} leads - Array of leads with scores
 * @param {Array} emails - Array of email drafts
 */
export function exportCsv(leads, emails) {
  // Create CSV header
  const headers = [
    "company",
    "contact",
    "role",
    "linkedin",
    "phone",
    "email",
    "source",
    "score",
    "priority",
    "subject",
    "email_body",
  ];

  // Create CSV rows
  const rows = leads.map((lead) => {
    const email = emails.find((item) => item.company === lead.company) || {
      subject: "",
      body: "",
    };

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
  });

  // Combine headers and rows
  const allRows = [headers, ...rows];

  // Convert to CSV format (escape quotes and wrap in quotes)
  const csv = allRows
    .map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(","))
    .join("\n");

  // Create blob and download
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
