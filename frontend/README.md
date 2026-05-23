# AI Marketing Agent - Frontend 🚀

**Complete, production-ready React frontend** for the AI Marketing Agent application with all 5 core features fully implemented.

## ✅ All Features Complete

### 1. 🎯 Automatically Identify Potential Leads & Customers
- ✅ LinkedIn profile URLs for each lead
- ✅ Phone numbers in international format
- ✅ Email addresses for outreach
- ✅ Lead scoring algorithm (0-100)
- ✅ Priority classification (High/Medium/Low)
- ✅ Data source tracking (CRM, opt-in, enrichment vendors)

### 2. 🌍 New Markets to Approach
- ✅ Business opportunity identification
- ✅ Industry-specific market insights (5 industries)
- ✅ Regional targeting (5 regions)
- ✅ Strategic recommendations per market

### 3. 📋 Automatically Develop Target Customer List
- ✅ AI-powered lead qualification
- ✅ Score-based ranking (highest first)
- ✅ Configurable list size (3-8 accounts)
- ✅ Buying signals for each target
- ✅ Multi-criteria filtering

### 4. 📝 Customized Pitch and Proposal
- ✅ Personalized proposals for top 3 leads
- ✅ Industry-specific messaging
- ✅ Signal-based customization
- ✅ 30-day pilot program structure
- ✅ AI prompt generation (copy to clipboard)

### 5. 📧 Bulk Email with Customization
- ✅ Individual email drafts for each lead
- ✅ First name personalization
- ✅ Company and signal references
- ✅ Review-before-send workflow
- ✅ CSV export for mail merge

## 🚀 Quick Start

```bash
# Install dependencies
cd frontend
npm install

# Start development server
npm run dev
```

Frontend runs at: **http://127.0.0.1:5173**

## 📁 Project Structure

```
frontend/
├── public/
│   ├── favicon.svg              # App icon
│   └── favicon.ico              # Fallback icon
├── src/
│   ├── components/              # 8 reusable UI components
│   │   ├── CampaignHistory.jsx
│   │   ├── ConfigSidebar.jsx
│   │   ├── EmailsPanel.jsx
│   │   ├── LeadsTable.jsx
│   │   ├── MarketsPanel.jsx
│   │   ├── Metric.jsx
│   │   ├── ProposalsPanel.jsx
│   │   └── TargetListPanel.jsx
│   ├── pages/                   # 2 page components
│   │   ├── AuthPage.jsx
│   │   └── DashboardPage.jsx
│   ├── services/                # API service layer
│   │   └── api.js
│   ├── utils/                   # 5 utility modules
│   │   ├── csvExport.js
│   │   ├── emailGenerator.js
│   │   ├── leadScoring.js
│   │   ├── proposalGenerator.js
│   │   └── storage.js
│   ├── hooks/                   # 2 custom React hooks
│   │   ├── useCampaign.js
│   │   └── useLeads.js
│   ├── constants/               # Configuration and data
│   │   ├── config.js
│   │   └── data.js
│   ├── styles/                  # CSS styling
│   │   └── main.css
│   ├── App.jsx                  # Main app component
│   └── main.jsx                 # Entry point
├── index.html                   # HTML template
├── vite.config.js              # Vite configuration
├── package.json                # Dependencies
├── README.md                   # This file
├── SETUP.md                    # Setup instructions
├── FEATURES.md                 # Detailed feature docs
├── ARCHITECTURE.md             # Technical architecture
├── COMPLETE_GUIDE.md           # Comprehensive guide
└── QUICK_REFERENCE.md          # Quick reference card
```

## 🛠️ Technologies

- **React 19** - Latest React with concurrent features
- **Vite 7** - Fast build tool and dev server
- **Lucide React** - Beautiful icon library
- **Modern CSS** - CSS Variables, Grid, Flexbox
- **localStorage** - Client-side persistence
- **Fetch API** - HTTP requests
- **JWT** - Secure authentication

## 📚 Documentation

| File | Description |
|------|-------------|
| **README.md** | This file - overview and quick start |
| **SETUP.md** | Detailed installation and setup instructions |
| **FEATURES.md** | Complete feature documentation (all 5 features) |
| **ARCHITECTURE.md** | Technical architecture and data flow |
| **COMPLETE_GUIDE.md** | Comprehensive guide with examples |
| **QUICK_REFERENCE.md** | Quick reference card for developers |

## 🎯 Sample Lead Data

The app includes **8 complete sample leads** with:
- Full names and roles
- LinkedIn profile URLs
- Phone numbers (international format)
- Email addresses
- Company information
- Industry and region
- Data sources
- Buying signals (3 per lead)

**Example:**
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
  signals: ["expanding dealer network", "manual CRM hygiene", ...]
}
```

## 🔧 Available Scripts

```bash
npm run dev      # Start development server (port 5173)
npm run build    # Build for production
npm run preview  # Preview production build
```

## 🎨 Features Showcase

### Lead Scoring Algorithm
- Base score: 42 points
- Industry match: +24 points
- Region match: +20 points
- Enterprise size: +7 points
- Opt-in source: +4 points
- Multiple signals: +6 points
- **Maximum: 100 points**

### Priority Classification
- **High Priority** (≥82): Red badge
- **Medium Priority** (≥68): Gold badge
- **Low Priority** (<68): Blue badge

### Email Personalization
- First name extraction
- Company name in subject
- Top 2 buying signals referenced
- Industry-specific value proposition
- Regional context
- Role-appropriate messaging

### CSV Export Includes
1. Company, contact, role
2. LinkedIn profile URL
3. Phone number
4. Email address
5. Data source
6. Score and priority
7. Email subject and body

## 🔐 Authentication

- **Sign Up**: Create account with name, email, password
- **Sign In**: Secure login with JWT tokens
- **Session Management**: Persistent sessions
- **MongoDB Integration**: User accounts stored in database

## 💾 Campaign Management

- **Save Campaigns**: Store to MongoDB with full configuration
- **Load Campaigns**: Retrieve up to 25 recent campaigns
- **Local Backup**: Auto-save to localStorage
- **Export**: Download as CSV for external use

## 📱 Responsive Design

- **Desktop**: Full layout (1920px+)
- **Tablet**: Stacked layout (768px-1080px)
- **Mobile**: Single column (320px-768px)

## 🐛 Troubleshooting

### 404 Errors
✅ **Fixed** - favicon.svg added to public folder

### CSP Warnings
✅ **Normal** - Chrome DevTools connection attempts (can be ignored)

### Backend Connection
Make sure the backend server is running:
```bash
cd ..
npm run server
```

Backend should be at: **http://127.0.0.1:5000**

## 🎉 What's Included

✅ All 5 core features fully implemented  
✅ Professional UI/UX design  
✅ Responsive across all devices  
✅ MongoDB integration  
✅ Authentication system  
✅ Campaign management  
✅ CSV export  
✅ AI prompt generation  
✅ Local storage persistence  
✅ Error handling  
✅ Loading states  
✅ Form validation  
✅ Accessibility features  
✅ Clean code architecture  
✅ Comprehensive documentation  
✅ Production-ready  

## 🚀 Next Steps

1. **Install dependencies**: `npm install`
2. **Start dev server**: `npm run dev`
3. **Open browser**: http://127.0.0.1:5173
4. **Sign up** for an account
5. **Configure** your campaign
6. **Run** the agent
7. **Export** your leads and emails

## 📖 Learn More

- Read **FEATURES.md** for detailed feature documentation
- Check **ARCHITECTURE.md** for technical details
- See **COMPLETE_GUIDE.md** for comprehensive examples
- Use **QUICK_REFERENCE.md** as a cheat sheet

## 💡 Pro Tips

- Use the **slider** to adjust target list size (3-8 accounts)
- Click **"Copy prompt"** to get AI-ready campaign context
- Enable **"Review before send"** for email approval workflow
- **Export CSV** for integration with your email platform
- **Save campaigns** to MongoDB for team collaboration

---

**Ready to go!** All features are complete and working. Just install and run! 🎉
