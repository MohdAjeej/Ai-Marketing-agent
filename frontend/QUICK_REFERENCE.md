# Quick Reference Card

## 🚀 Commands

```bash
# Install
npm install

# Development
npm run dev              # Start dev server (port 5173)

# Build
npm run build           # Production build
npm run preview         # Preview production build
```

## 📁 Key Files

| File | Purpose |
|------|---------|
| `src/App.jsx` | Main app, handles auth routing |
| `src/pages/DashboardPage.jsx` | Main dashboard with all features |
| `src/pages/AuthPage.jsx` | Sign in / Sign up |
| `src/hooks/useLeads.js` | Lead scoring and filtering |
| `src/utils/leadScoring.js` | Scoring algorithm |
| `src/utils/emailGenerator.js` | Email personalization |
| `src/constants/data.js` | Lead seed data (8 leads) |
| `src/styles/main.css` | All styling |

## 🎯 5 Core Features

| # | Feature | Component | Key Function |
|---|---------|-----------|--------------|
| 1 | Identify Leads | `LeadsTable.jsx` | `scoreLead()` |
| 2 | New Markets | `MarketsPanel.jsx` | `marketMap[industry]` |
| 3 | Target List | `TargetListPanel.jsx` | `useLeads()` |
| 4 | Proposals | `ProposalsPanel.jsx` | `buildProposals()` |
| 5 | Bulk Emails | `EmailsPanel.jsx` | `buildBulkEmails()` |

## 📊 Lead Scoring

```javascript
Base: 42
+ Industry match: 24
+ Region match: 20
+ Enterprise: 7
+ Opt-in: 4
+ Signals (3+): 6
= Max: 100

Priority:
≥82 = High (red)
≥68 = Medium (gold)
<68 = Low (blue)
```

## 🔧 Configuration

| Setting | Options |
|---------|---------|
| AI Engine | ChatGPT Codex, Claude, DeepSeek |
| Industry | Manufacturing, Healthcare, Real Estate, Education, Financial Services |
| Region | India, GCC, United States, Europe, Southeast Asia |
| Campaign Size | 3-8 accounts (slider) |
| Review | On/Off (checkbox) |

## 📧 Email Template

```
Hi {firstName},

I noticed {company} has signals around {signal1} and {signal2}.

We help {industry} teams qualify accounts, prepare tailored 
proposals, and keep follow-up consistent without adding manual 
sales admin.

Would a short pilot for your {region} pipeline be worth 
reviewing next week?
```

## 🗄️ API Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | `/api/auth/signup` | Create account |
| POST | `/api/auth/signin` | Login |
| GET | `/api/campaigns` | Get saved campaigns |
| POST | `/api/campaigns` | Save campaign |
| GET | `/api/health` | Check API status |

## 💾 Storage

| Key | Content |
|-----|---------|
| `ai-marketing-agent-session` | User session (JWT token) |
| `ai-marketing-agent-campaign` | Last saved campaign config |

## 🎨 CSS Variables

```css
--ink: #17211f        /* Text */
--teal: #08756f       /* Primary */
--coral: #c7573d      /* Accent */
--gold: #c79327       /* Warning */
--paper: #f7f8f5      /* Background */
--panel: #ffffff      /* Cards */
```

## 🔑 Sample Lead

```javascript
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
  signals: [
    "expanding dealer network",
    "manual CRM hygiene",
    "recent hiring for sales ops"
  ]
}
```

## 📤 CSV Export Columns

1. company
2. contact
3. role
4. linkedin
5. phone
6. email
7. source
8. score
9. priority
10. subject
11. email_body

## 🎯 Component Props

### LeadsTable
```javascript
<LeadsTable 
  leads={qualifiedLeads}
  onRefresh={runAgent}
/>
```

### EmailsPanel
```javascript
<EmailsPanel 
  emails={emails}
/>
```

### ConfigSidebar
```javascript
<ConfigSidebar
  config={config}
  userName={session.user.name}
  onConfigChange={setConfig}
  onRun={runAgent}
  onExport={handleExport}
/>
```

## 🔄 State Flow

```
User Input → Config State → useLeads Hook → 
Scored Leads → Target Leads → Proposals + Emails → 
UI Components
```

## 🐛 Common Issues

| Issue | Solution |
|-------|----------|
| 404 favicon | ✅ Fixed (favicon.svg added) |
| CSP warning | ✅ Normal (Chrome DevTools) |
| Backend unavailable | Start server: `npm run server` |
| Port in use | Vite auto-increments port |

## 📱 Responsive Breakpoints

```css
Desktop:  > 1080px  (full layout)
Tablet:   768-1080px (stacked)
Mobile:   < 768px   (single column)
```

## 🎓 Key Hooks

```javascript
// Lead management
const { qualifiedLeads, targetLeads } = useLeads(config);

// Campaign management
const { campaigns, addCampaign } = useCampaign(session);

// React built-ins
useState, useEffect, useMemo
```

## 🔐 Auth Flow

```
1. User submits form
2. Call signUp() or signIn()
3. Receive { user, token }
4. Save to localStorage
5. Update session state
6. Show dashboard
```

## 💡 Quick Tips

- **Run agent**: Updates status, no actual API call
- **Save campaign**: Saves to localStorage + MongoDB
- **Export CSV**: Downloads immediately
- **Copy prompt**: Copies to clipboard for AI tools
- **Sign out**: Clears session, returns to auth

## 📚 Documentation

- `README.md` - Overview
- `SETUP.md` - Installation
- `FEATURES.md` - Feature details
- `ARCHITECTURE.md` - Technical architecture
- `COMPLETE_GUIDE.md` - Comprehensive guide
- `QUICK_REFERENCE.md` - This file

## ✨ Feature Checklist

- [x] Lead identification with LinkedIn/phone
- [x] Lead scoring (0-100)
- [x] Priority classification
- [x] Market opportunities
- [x] Target list generation
- [x] Customized proposals
- [x] Bulk email drafts
- [x] Email personalization
- [x] CSV export
- [x] MongoDB integration
- [x] Authentication
- [x] Campaign save/load
- [x] Responsive design
- [x] Error handling
- [x] Loading states

## 🎉 You're All Set!

```bash
cd frontend
npm install
npm run dev
```

Open: `http://127.0.0.1:5173`

---

**Pro Tip**: Keep this file open while developing for quick reference to file locations, functions, and data structures!
