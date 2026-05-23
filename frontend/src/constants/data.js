/**
 * Lead seed data with LinkedIn profiles, phone numbers, and contact information
 * All data is from approved sources: CRM opt-in, enrichment vendors, public business data
 */
export const leadSeed = [
  {
    company: "Apex Auto Components",
    contact: "Riya Mehta",
    role: "VP Sales",
    linkedin: "linkedin.com/in/riya-mehta-sales",
    phone: "+91-80-5550-1132",
    email: "riya.mehta@example.com",
    industry: "Manufacturing",
    region: "India",
    size: "Mid-market",
    source: "Approved enrichment vendor",
    signals: ["expanding dealer network", "manual CRM hygiene", "recent hiring for sales ops"],
  },
  {
    company: "MedNova Clinics",
    contact: "Arjun Rao",
    role: "Growth Head",
    linkedin: "linkedin.com/in/arjun-rao-growth",
    phone: "+91-22-5550-8190",
    email: "arjun.rao@example.com",
    industry: "Healthcare",
    region: "India",
    size: "Enterprise",
    source: "CRM opt-in",
    signals: ["multi-city expansion", "patient acquisition push", "call center overload"],
  },
  {
    company: "Harbor Realty Group",
    contact: "Nisha Kapoor",
    role: "Managing Partner",
    linkedin: "linkedin.com/in/nisha-kapoor-realestate",
    phone: "+971-4-555-0188",
    email: "nisha.kapoor@example.com",
    industry: "Real Estate",
    region: "GCC",
    size: "Mid-market",
    source: "Manual public business review",
    signals: ["luxury inventory launch", "broker productivity focus", "high response-time complaints"],
  },
  {
    company: "SkillBridge Academy",
    contact: "Daniel Foster",
    role: "Revenue Director",
    linkedin: "linkedin.com/in/danielfoster-revenue",
    phone: "+1-415-555-0194",
    email: "daniel.foster@example.com",
    industry: "Education",
    region: "United States",
    size: "SMB",
    source: "Webinar opt-in",
    signals: ["new course catalog", "webinar lead leakage", "high inbound volume"],
  },
  {
    company: "BlueLedger Finance",
    contact: "Elena Martin",
    role: "COO",
    linkedin: "linkedin.com/in/elena-martin-finance",
    phone: "+44-20-5550-2191",
    email: "elena.martin@example.com",
    industry: "Financial Services",
    region: "Europe",
    size: "Enterprise",
    source: "Approved enrichment vendor",
    signals: ["advisor enablement", "compliance-heavy workflows", "cross-sell initiative"],
  },
  {
    company: "Pacific Supply Chain",
    contact: "Wei Tan",
    role: "Commercial Lead",
    linkedin: "linkedin.com/in/wei-tan-commercial",
    phone: "+65-5550-3411",
    email: "wei.tan@example.com",
    industry: "Manufacturing",
    region: "Southeast Asia",
    size: "Enterprise",
    source: "Partner list",
    signals: ["regional channel growth", "slow quote turnaround", "fragmented account ownership"],
  },
  {
    company: "Northstar Advisory",
    contact: "Priya Nair",
    role: "Head of Partnerships",
    linkedin: "linkedin.com/in/priya-nair-partnerships",
    phone: "+91-44-5550-7712",
    email: "priya.nair@example.com",
    industry: "Financial Services",
    region: "India",
    size: "Mid-market",
    source: "CRM opt-in",
    signals: ["partner channel launch", "advisor productivity goal", "segmented nurture gap"],
  },
  {
    company: "Crescent Living",
    contact: "Omar Haddad",
    role: "Sales Director",
    linkedin: "linkedin.com/in/omar-haddad-sales",
    phone: "+971-2-555-0142",
    email: "omar.haddad@example.com",
    industry: "Real Estate",
    region: "GCC",
    size: "Enterprise",
    source: "Approved event attendee list",
    signals: ["new tower launch", "investor roadshow", "agent follow-up backlog"],
  },
];

/**
 * Market opportunities mapped by industry
 * Identifies new business opportunities and target markets
 */
export const marketMap = {
  Manufacturing: [
    ["Dealer and distributor networks", "Automate partner lead routing, follow-up, quote drafts, and account scoring."],
    ["Export-led manufacturers", "Use multilingual outreach and proposal generation for new country expansion."],
    ["Industrial equipment sellers", "Prioritize accounts by installed base, service renewals, and inquiry urgency."],
  ],
  Healthcare: [
    ["Clinic chains", "Personalize acquisition outreach while keeping consent controls explicit."],
    ["Diagnostics providers", "Qualify corporate wellness and referral partnership opportunities."],
    ["Medical equipment vendors", "Generate compliant account plans for procurement and department heads."],
  ],
  "Real Estate": [
    ["Brokerage networks", "Rank buyer and seller leads by budget, intent, and timeline."],
    ["Developers", "Create project-specific campaigns for investors, brokers, and channel partners."],
    ["Property management firms", "Identify tenant retention and maintenance workflow opportunities."],
  ],
  Education: [
    ["Online course providers", "Recover webinar, trial, and abandoned application leads."],
    ["Higher education teams", "Create regional outreach plans for admissions and partnerships."],
    ["Corporate learning vendors", "Score accounts by headcount growth and training demand."],
  ],
  "Financial Services": [
    ["Wealth advisory firms", "Build review-first nurture journeys for segmented investor profiles."],
    ["Insurance brokers", "Rank cross-sell opportunities from renewal and life-stage signals."],
    ["Fintech platforms", "Create account-based campaigns for partnership and embedded finance plays."],
  ],
};

export const industries = Object.keys(marketMap);
export const regions = ["India", "GCC", "United States", "Europe", "Southeast Asia"];
