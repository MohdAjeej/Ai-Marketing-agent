# AI Marketing Agent 🚀

**Complete AI-powered marketing automation platform** with React frontend, Express backend, and MongoDB persistence.

## ✅ All 5 Core Features Implemented

1. **Automatically Identify Potential Leads & Customers**
   - LinkedIn profile URLs, phone numbers, email addresses
   - Lead scoring (0-100) and priority classification
   - Data source tracking (CRM, opt-in, enrichment vendors)

2. **New Markets to Approach**
   - Business opportunity identification
   - Industry-specific market insights (5 industries)
   - Strategic recommendations per market

3. **Automatically Develop Target Customer List**
   - AI-powered lead qualification
   - Score-based ranking and filtering
   - Configurable list size (3-8 accounts)

4. **Customized Pitch and Proposal**
   - Personalized proposals for top leads
   - Industry-specific messaging
   - Signal-based customization

5. **Bulk Email with Customization**
   - Individual email drafts for each lead
   - First name personalization
   - Review-before-send workflow
   - CSV export for mail merge

## 📁 Project Structure

```
ai-marketing-agent/
├── frontend/              ✅ Complete React frontend (35+ files)
│   ├── src/
│   │   ├── components/   ✅ 8 reusable components
│   │   ├── pages/        ✅ Auth & Dashboard pages
│   │   ├── services/     ✅ API service layer
│   │   ├── utils/        ✅ 5 utility modules
│   │   ├── hooks/        ✅ 2 custom hooks
│   │   ├── constants/    ✅ Configuration & data
│   │   └── styles/       ✅ Complete CSS
│   └── [7 documentation files]
│
├── server/               ✅ Express backend
│   ├── index.js         ✅ API routes
│   ├── middleware/      ✅ Authentication
│   └── models/          ✅ MongoDB models
│
└── [Root configuration files]
```

## 🚀 Quick Start

### Option 1: Automated Check & Start
```bash
# Check if everything is set up correctly
npm run check

# If all checks pass, start the application
npm run fullstack
```

### Option 2: Run Both (Recommended)
```bash
npm install
cp .env.example .env
npm run fullstack
```

### Option 3: Run Separately

**Terminal 1 - Backend:**
```bash
npm install
npm run server
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm install
npm run dev
```

**Access:**
- Frontend: `http://127.0.0.1:5173`
- Backend: `http://127.0.0.1:5000`

## 🐛 Troubleshooting

### 400 Bad Request Error?

**IMMEDIATE FIX:**
1. Open: `http://127.0.0.1:5173/test.html` or open `clear-session.html` in browser
2. Click "Clear LocalStorage" or "Clear Session & Go to App"
3. Refresh the main app

**OR manually:**
1. Open browser console (F12)
2. Type: `localStorage.clear()`
3. Press Enter
4. Refresh page (Ctrl+R)

**Root cause:** Invalid or expired session token stored in browser

---

**Most common cause:** MongoDB is not running

**Quick fix:**
```bash
# Mac
brew services start mongodb-community

# Windows
net start MongoDB

# Linux
sudo systemctl start mongod
```

**Alternative:** Use MongoDB Atlas (cloud) - see `TROUBLESHOOTING.md`

### Other Issues?

- Run `npm run check` to diagnose problems
- See **FIX_400_ERROR.md** for step-by-step fix guide
- See **TROUBLESHOOTING.md** for detailed solutions
- See **QUICK_START.md** for step-by-step guide

## 📚 Documentation

### Frontend Documentation (in `frontend/` folder)
- **README.md** - Overview and quick start
- **SETUP.md** - Installation and troubleshooting
- **FEATURES.md** - Detailed feature documentation
- **ARCHITECTURE.md** - Technical architecture
- **COMPLETE_GUIDE.md** - Comprehensive guide
- **QUICK_REFERENCE.md** - Quick reference card
- **DEPLOYMENT.md** - Deployment guide
- **UI_GUIDE.md** - Visual UI walkthrough

### Root Documentation
- **FRONTEND_COMPLETE_SUMMARY.md** - Complete frontend summary
- **GEMINI_INTEGRATION.md** - How to add real AI with Gemini API
- **TROUBLESHOOTING.md** - Problem solving
- **FIX_400_ERROR.md** - Fix 400 Bad Request errors
- **QUICK_START.md** - 3-step startup guide
- This README - Project overview

## 🤖 AI Integration

**Current Status:** The app uses **template-based generation** (no AI API required).

**Want Real AI?** See **GEMINI_INTEGRATION.md** for:
- How to add Gemini API
- Step-by-step integration guide
- API endpoints documentation
- Cost information (~$0.05 per 100 emails)

The app works perfectly without AI APIs, but you can add Gemini for more personalized content.

## MongoDB

MongoDB is included because sign up, sign in, and saved campaign history need persistent storage.

Default local connection:

```bash
mongodb://127.0.0.1:27017/ai_marketing_agent
```

Edit `.env` if you use MongoDB Atlas or another MongoDB URL.

## Environment

```bash
PORT=5000
CLIENT_ORIGIN=http://127.0.0.1:5173
MONGODB_URI=mongodb://127.0.0.1:27017/ai_marketing_agent
JWT_SECRET=change-this-secret-before-production
``` 

## Compliance note

The app intentionally does not scrape LinkedIn, harvest phone numbers, bypass platform rules, or send unsolicited bulk email. In production, connect it to approved sources such as your CRM, opt-in lead forms, paid enrichment vendors, LinkedIn-approved workflows, or manually reviewed public business records.

## Production integration plan

1. Replace `src/data.js` with API calls to CRM and approved enrichment providers.
2. Add a real AI service endpoint in `server/` so API keys are never exposed in the browser.
3. Store consent, source, unsubscribe, review status, and email history for every contact.
4. Send approved emails through HubSpot, Mailchimp, SendGrid, Amazon SES, or Google Workspace.
5. Log every generated pitch, reviewer approval, email send, bounce, reply, and opt-out event.
