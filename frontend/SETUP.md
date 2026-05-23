# Frontend Setup Guide

## Quick Start

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Start Development Server

```bash
npm run dev
```

The frontend will be available at: `http://127.0.0.1:5173`

### 3. Start Backend Server (in separate terminal)

```bash
cd ..
npm run server
```

The backend API will be available at: `http://127.0.0.1:5000`

## Full Stack Development

To run both frontend and backend together from the root directory:

```bash
npm run fullstack
```

## Build for Production

```bash
npm run build
```

The production build will be in the `dist/` folder.

## Preview Production Build

```bash
npm run preview
```

## Troubleshooting

### 404 Errors

The 404 errors you see in the console are typically:
- `/favicon.ico` - Now resolved with favicon.svg
- Chrome DevTools trying to connect - This is normal and can be ignored

### CSP Warnings

The Content Security Policy warnings from Chrome DevTools are normal in development and don't affect functionality. They occur when Chrome DevTools tries to connect to its debugging protocol.

### Backend Connection Issues

If you see "Backend unavailable" status:
1. Make sure MongoDB is running
2. Check that the backend server is running on port 5000
3. Verify the proxy configuration in `vite.config.js`

### Port Already in Use

If port 5173 is already in use, Vite will automatically try the next available port (5174, 5175, etc.)

## Environment Variables

The frontend uses proxy configuration in `vite.config.js` to connect to the backend. No environment variables are needed for the frontend in development.

For production, you may need to set:
- `VITE_API_URL` - Backend API URL (if different from default)

## Project Structure

```
frontend/
├── public/              # Static assets
│   ├── favicon.svg      # App icon
├── src/
│   ├── components/      # Reusable UI components
│   │   ├── CampaignHistory.jsx
│   │   ├── ConfigSidebar.jsx
│   │   ├── EmailsPanel.jsx
│   │   ├── LeadsTable.jsx
│   │   ├── MarketsPanel.jsx
│   │   ├── Metric.jsx
│   │   ├── ProposalsPanel.jsx
│   │   └── TargetListPanel.jsx
│   ├── pages/          # Page components
│   │   ├── AuthPage.jsx
│   │   └── DashboardPage.jsx
│   ├── services/       # API services
│   │   └── api.js
│   ├── utils/          # Utility functions
│   │   ├── csvExport.js
│   │   ├── emailGenerator.js
│   │   ├── leadScoring.js
│   │   ├── proposalGenerator.js
│   │   └── storage.js
│   ├── hooks/          # Custom React hooks
│   │   ├── useCampaign.js
│   │   └── useLeads.js
│   ├── constants/      # Constants and data
│   │   ├── config.js
│   │   └── data.js
│   ├── styles/         # CSS files
│   │   └── main.css
│   ├── App.jsx         # Main app component
│   └── main.jsx        # Entry point
├── index.html          # HTML template
├── vite.config.js      # Vite configuration
└── package.json        # Dependencies
```

## Features Implemented

✅ **Step 1: Automatically Identify Potential Leads**
- LinkedIn profile URLs
- Phone numbers
- Email addresses
- Lead scoring (0-100)
- Priority classification (High/Medium/Low)

✅ **Step 2: New Markets to Approach**
- Industry-specific market opportunities
- Business opportunity identification
- Regional targeting

✅ **Step 3: Target Customer List**
- AI-powered lead qualification
- Automatic scoring and ranking
- Configurable list size (3-8 accounts)

✅ **Step 4: Customized Pitch and Proposal**
- Personalized proposals per lead
- Signal-based customization
- Industry-specific messaging

✅ **Step 5: Bulk Email with Customization**
- Individual email drafts for each lead
- Personalized content
- Review-before-send workflow
- CSV export functionality

## Additional Features

- **Authentication**: Sign up / Sign in with MongoDB
- **Campaign Management**: Save and load campaigns
- **Local Storage**: Persist configuration locally
- **MongoDB Integration**: Store campaigns in database
- **Responsive Design**: Works on desktop, tablet, and mobile
- **CSV Export**: Download leads and emails as CSV

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## Performance

- Fast refresh with Vite HMR
- Optimized production builds
- Code splitting
- Lazy loading ready
