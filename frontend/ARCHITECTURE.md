# Frontend Architecture

## Component Hierarchy

```
App.jsx
├── AuthPage.jsx (when not authenticated)
│   ├── Logo
│   ├── Feature highlights
│   └── Auth form (Sign in / Sign up)
│
└── DashboardPage.jsx (when authenticated)
    ├── ConfigSidebar.jsx
    │   ├── Brand block
    │   ├── AI engine selector
    │   ├── Industry selector
    │   ├── Region selector
    │   ├── Objective textarea
    │   ├── Data policy selector
    │   ├── Campaign size slider
    │   ├── Review checkbox
    │   └── Action buttons (Run, Export CSV)
    │
    └── Workspace
        ├── Header
        │   ├── Title
        │   ├── Status pill
        │   └── Sign out button
        │
        ├── Metrics (4 cards)
        │   ├── Metric (Target accounts)
        │   ├── Metric (Market openings)
        │   ├── Metric (Email drafts)
        │   └── Metric (Review flags)
        │
        ├── MongoDB status banner
        │
        └── Panel Grid (6 panels)
            ├── LeadsTable.jsx (Step 1)
            ├── MarketsPanel.jsx (Step 2)
            ├── TargetListPanel.jsx (Step 3)
            ├── ProposalsPanel.jsx (Step 4)
            ├── EmailsPanel.jsx (Step 5)
            └── CampaignHistory.jsx
```

## Data Flow

```
┌─────────────────────────────────────────────────────────────┐
│                        User Input                            │
│  (Industry, Region, Campaign Size, Objective, etc.)         │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                    useLeads Hook                             │
│  • Reads leadSeed data (constants/data.js)                  │
│  • Applies scoreLead() algorithm                            │
│  • Sorts by score (highest first)                           │
│  • Filters top N leads (campaignSize)                       │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                  Derived Data                                │
│  • qualifiedLeads (all 8 leads with scores)                 │
│  • targetLeads (top N leads)                                │
│  • markets (from marketMap[industry])                       │
│  • proposals (buildProposals for top 3)                     │
│  • emails (buildBulkEmails for all targets)                 │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                    UI Components                             │
│  • LeadsTable shows qualifiedLeads                          │
│  • MarketsPanel shows markets                               │
│  • TargetListPanel shows targetLeads                        │
│  • ProposalsPanel shows proposals                           │
│  • EmailsPanel shows emails                                 │
└─────────────────────────────────────────────────────────────┘
```

## State Management

```
┌─────────────────────────────────────────────────────────────┐
│                      App.jsx                                 │
│  State:                                                      │
│  • session (user + token)                                   │
│  • config (campaign configuration)                          │
│                                                              │
│  Effects:                                                    │
│  • Load session from localStorage on mount                  │
│  • Load saved campaign from localStorage on mount           │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                  DashboardPage.jsx                           │
│  State:                                                      │
│  • status (UI feedback messages)                            │
│  • savedAt (last save timestamp)                            │
│                                                              │
│  Hooks:                                                      │
│  • useLeads(config) → qualifiedLeads, targetLeads           │
│  • useCampaign(session) → campaigns, addCampaign            │
│                                                              │
│  Actions:                                                    │
│  • runAgent() - Update status                               │
│  • saveCampaign() - Save to localStorage + MongoDB          │
│  • copyPrompt() - Copy AI prompt to clipboard               │
│  • handleExport() - Export CSV                              │
│  • handleSignOut() - Clear session                          │
└─────────────────────────────────────────────────────────────┘
```

## Service Layer

```
┌─────────────────────────────────────────────────────────────┐
│                    services/api.js                           │
│                                                              │
│  Functions:                                                  │
│  • signUp(credentials) → POST /api/auth/signup              │
│  • signIn(credentials) → POST /api/auth/signin              │
│  • getCampaigns(token) → GET /api/campaigns                 │
│  • createCampaign(data, token) → POST /api/campaigns        │
│  • checkHealth() → GET /api/health                          │
│                                                              │
│  All functions:                                              │
│  • Use fetch API                                            │
│  • Handle JSON responses                                    │
│  • Throw errors with messages                               │
│  • Include JWT token when provided                          │
└─────────────────────────────────────────────────────────────┘
```

## Utility Modules

```
┌─────────────────────────────────────────────────────────────┐
│                  utils/leadScoring.js                        │
│  • scoreLead(lead, config) → number (0-100)                 │
│  • priorityFor(score) → "High" | "Medium" | "Low"           │
│  • sortLeadsByScore(leads) → sorted array                   │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                utils/emailGenerator.js                       │
│  • firstName(name) → string                                 │
│  • buildEmail(lead, config) → email object                  │
│  • buildBulkEmails(leads, config) → email array             │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│              utils/proposalGenerator.js                      │
│  • buildProposal(lead, config) → proposal object            │
│  • buildProposals(leads, config, limit) → proposal array    │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                   utils/csvExport.js                         │
│  • exportCsv(leads, emails) → downloads CSV file            │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    utils/storage.js                          │
│  • saveCampaignToLocal(config) → timestamp                  │
│  • loadCampaignFromLocal() → saved data | null              │
│  • saveSession(session) → void                              │
│  • loadSession() → session | null                           │
│  • clearSession() → void                                    │
└─────────────────────────────────────────────────────────────┘
```

## Custom Hooks

```
┌─────────────────────────────────────────────────────────────┐
│                    hooks/useLeads.js                         │
│                                                              │
│  Input: config                                               │
│  Output: { qualifiedLeads, targetLeads }                    │
│                                                              │
│  Process:                                                    │
│  1. Read leadSeed from constants                            │
│  2. Map each lead → add score and priority                  │
│  3. Sort by score (descending)                              │
│  4. Slice top N for targetLeads                             │
│  5. Memoize results (useMemo)                               │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                  hooks/useCampaign.js                        │
│                                                              │
│  Input: session                                              │
│  Output: { campaigns, loading, error, addCampaign }         │
│                                                              │
│  Process:                                                    │
│  1. Fetch campaigns from API on mount                       │
│  2. Store in state                                          │
│  3. Provide addCampaign function for updates                │
│  4. Handle loading and error states                         │
└─────────────────────────────────────────────────────────────┘
```

## Constants

```
┌─────────────────────────────────────────────────────────────┐
│                  constants/config.js                         │
│                                                              │
│  • STORAGE_KEYS - localStorage key names                    │
│  • INITIAL_CONFIG - default campaign settings               │
│  • AI_PROVIDERS - available AI engines                      │
│  • DATA_POLICIES - data source options                      │
│  • CAMPAIGN_SIZE_LIMITS - min/max values                    │
│  • SCORE_THRESHOLDS - priority cutoffs                      │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                   constants/data.js                          │
│                                                              │
│  • leadSeed - 8 sample leads with full data                 │
│  • marketMap - opportunities by industry                    │
│  • industries - list of 5 industries                        │
│  • regions - list of 5 regions                              │
└─────────────────────────────────────────────────────────────┘
```

## Styling Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                   styles/main.css                            │
│                                                              │
│  Structure:                                                  │
│  1. CSS Variables (:root)                                   │
│  2. Global resets and base styles                           │
│  3. Layout components (.app-shell, .sidebar, .workspace)    │
│  4. Authentication styles (.auth-shell, .auth-card)         │
│  5. Form elements (input, select, textarea, button)         │
│  6. UI components (.panel, .metric, .table, etc.)           │
│  7. Responsive breakpoints (@media queries)                 │
│                                                              │
│  Design System:                                              │
│  • Colors: CSS variables (--ink, --teal, --coral, etc.)    │
│  • Spacing: 8px grid system                                 │
│  • Typography: Inter font family                            │
│  • Shadows: Consistent elevation                            │
│  • Borders: 8px border-radius                               │
└─────────────────────────────────────────────────────────────┘
```

## Build Process

```
┌─────────────────────────────────────────────────────────────┐
│                    Development                               │
│                                                              │
│  npm run dev                                                 │
│  ↓                                                           │
│  Vite Dev Server                                            │
│  • Hot Module Replacement (HMR)                             │
│  • Fast refresh                                             │
│  • Proxy /api → http://127.0.0.1:5000                       │
│  • Serves on http://127.0.0.1:5173                          │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    Production                                │
│                                                              │
│  npm run build                                               │
│  ↓                                                           │
│  Vite Build                                                  │
│  • Transpile JSX → JS                                       │
│  • Bundle modules                                           │
│  • Minify code                                              │
│  • Optimize assets                                          │
│  • Output to dist/                                          │
│  ↓                                                           │
│  npm run preview                                             │
│  • Preview production build locally                         │
└─────────────────────────────────────────────────────────────┘
```

## Authentication Flow

```
┌─────────────────────────────────────────────────────────────┐
│                    Initial Load                              │
│                                                              │
│  App.jsx useEffect                                           │
│  ↓                                                           │
│  loadSession() from localStorage                             │
│  ↓                                                           │
│  session exists?                                             │
│  ├─ Yes → setSession(data) → Show DashboardPage             │
│  └─ No → Show AuthPage                                      │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    Sign Up / Sign In                         │
│                                                              │
│  User submits form                                           │
│  ↓                                                           │
│  AuthPage.submitAuth()                                       │
│  ↓                                                           │
│  Call signUp() or signIn() API                              │
│  ↓                                                           │
│  Receive { user, token }                                    │
│  ↓                                                           │
│  saveSession() to localStorage                               │
│  ↓                                                           │
│  onAuth(payload) → App updates session state                │
│  ↓                                                           │
│  Show DashboardPage                                          │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                      Sign Out                                │
│                                                              │
│  User clicks Sign out                                        │
│  ↓                                                           │
│  DashboardPage.handleSignOut()                               │
│  ↓                                                           │
│  clearSession() from localStorage                            │
│  ↓                                                           │
│  onSignOut() → App clears session state                     │
│  ↓                                                           │
│  Show AuthPage                                               │
└─────────────────────────────────────────────────────────────┘
```

## Campaign Save Flow

```
┌─────────────────────────────────────────────────────────────┐
│                  Save Campaign                               │
│                                                              │
│  User clicks "Save campaign"                                 │
│  ↓                                                           │
│  DashboardPage.saveCampaign()                                │
│  ↓                                                           │
│  saveCampaignToLocal(config)                                 │
│  • Save to localStorage                                     │
│  • Return timestamp                                         │
│  • Update savedAt state                                     │
│  ↓                                                           │
│  session.token exists?                                       │
│  ├─ No → Show "Saved locally" status                        │
│  └─ Yes → Continue to MongoDB save                          │
│      ↓                                                       │
│      createCampaign(data, token)                             │
│      • POST to /api/campaigns                               │
│      • Include config, markets, leads, proposals, emails    │
│      ↓                                                       │
│      Receive { campaign }                                   │
│      ↓                                                       │
│      addCampaign(campaign)                                   │
│      • Add to campaigns array                               │
│      • Keep last 25 campaigns                               │
│      ↓                                                       │
│      Show "Saved to MongoDB" status                         │
└─────────────────────────────────────────────────────────────┘
```

## Performance Optimizations

```
┌─────────────────────────────────────────────────────────────┐
│                  React Optimizations                         │
│                                                              │
│  • useMemo for expensive calculations                       │
│    - qualifiedLeads (scoring + sorting)                     │
│    - targetLeads (filtering)                                │
│    - markets (lookup)                                       │
│    - proposals (generation)                                 │
│    - emails (generation)                                    │
│                                                              │
│  • useEffect with dependencies                              │
│    - Only re-run when inputs change                         │
│                                                              │
│  • Component splitting                                       │
│    - Small, focused components                              │
│    - Easier to optimize                                     │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                   Vite Optimizations                         │
│                                                              │
│  • Fast HMR (Hot Module Replacement)                        │
│  • ES modules in development                                │
│  • Rollup for production builds                             │
│  • Tree shaking                                             │
│  • Code splitting (ready)                                   │
│  • Asset optimization                                       │
└─────────────────────────────────────────────────────────────┘
```

## Error Handling

```
┌─────────────────────────────────────────────────────────────┐
│                   API Errors                                 │
│                                                              │
│  try {                                                       │
│    const data = await api(...)                              │
│  } catch (error) {                                          │
│    setError(error.message)                                  │
│    // Show error to user                                    │
│  }                                                           │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                 Form Validation                              │
│                                                              │
│  • Required fields checked                                  │
│  • Email format validated                                   │
│  • Password length enforced (6+ chars)                      │
│  • Error messages displayed                                 │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                  Loading States                              │
│                                                              │
│  • Disable buttons during async operations                  │
│  • Show "Please wait" text                                  │
│  • Prevent double submissions                               │
└─────────────────────────────────────────────────────────────┘
```

This architecture provides a clean separation of concerns, making the codebase maintainable, testable, and scalable.
