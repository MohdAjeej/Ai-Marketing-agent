# Gemini AI Integration Guide

## 🤖 Current Status

**The app currently does NOT use any AI API.** It uses:
- ✅ Hardcoded sample data
- ✅ Template-based email generation
- ✅ Rule-based lead scoring
- ✅ Predefined market opportunities

## 🚀 How to Add Real AI with Gemini

### Step 1: Get Gemini API Key

1. Go to: https://makersuite.google.com/app/apikey
2. Sign in with Google account
3. Click "Create API Key"
4. Copy the API key

### Step 2: Add API Key to .env

Open `.env` file and add:
```env
GEMINI_API_KEY=your_actual_api_key_here
```

Example:
```env
PORT=5000
CLIENT_ORIGIN=http://127.0.0.1:5173
MONGODB_URI=mongodb://127.0.0.1:27017/ai_marketing_agent
JWT_SECRET=change-this-secret-before-production
GEMINI_API_KEY=AIzaSyD...your_key_here
```

### Step 3: Restart Backend

```bash
# Stop the server (Ctrl+C)
# Start again
npm run server
```

You should see in the logs:
```
API running on http://127.0.0.1:5000
MongoDB connected successfully
```

### Step 4: Verify Integration

Check health endpoint:
```bash
curl http://127.0.0.1:5000/api/health
```

Should return:
```json
{
  "ok": true,
  "database": "connected",
  "geminiConfigured": true
}
```

If `geminiConfigured` is `true`, you're ready!

---

## 📡 Available AI Endpoints

### 1. Generate Email
```javascript
POST /api/ai/generate-email
Headers: Authorization: Bearer <token>
Body: {
  "lead": {
    "company": "Apex Auto Components",
    "contact": "Riya Mehta",
    "role": "VP Sales",
    "email": "riya.mehta@example.com",
    "industry": "Manufacturing",
    "region": "India",
    "signals": ["expanding dealer network", "manual CRM hygiene"]
  },
  "config": {
    "objective": "Book qualified discovery calls...",
    "industry": "Manufacturing",
    "region": "India"
  }
}

Response: {
  "email": {
    "company": "Apex Auto Components",
    "to": "Riya Mehta <riya.mehta@example.com>",
    "subject": "Apex Auto Components: AI-assisted pipeline growth pilot",
    "body": "Hi Riya, I noticed..."
  }
}
```

### 2. Generate Proposal
```javascript
POST /api/ai/generate-proposal
Headers: Authorization: Bearer <token>
Body: {
  "lead": { ... },
  "config": { ... }
}

Response: {
  "proposal": {
    "title": "Apex Auto Components: 30-day AI marketing pilot",
    "points": ["Focus: ...", "Lead angle: ...", ...]
  }
}
```

### 3. Analyze Lead
```javascript
POST /api/ai/analyze-lead
Headers: Authorization: Bearer <token>
Body: {
  "lead": { ... }
}

Response: {
  "insights": {
    "painPoints": ["...", "..."],
    "approach": "...",
    "timing": "...",
    "objections": ["...", "..."]
  }
}
```

### 4. Generate Markets
```javascript
POST /api/ai/generate-markets
Headers: Authorization: Bearer <token>
Body: {
  "industry": "Manufacturing",
  "region": "India"
}

Response: {
  "markets": [
    ["Segment Name", "Use case description"],
    ["Segment Name", "Use case description"],
    ["Segment Name", "Use case description"]
  ]
}
```

---

## 🔧 Frontend Integration

To use AI in the frontend, update the API service:

### Option 1: Add AI Toggle

Add a toggle in the UI to switch between template-based and AI-generated content.

### Option 2: Replace Template Functions

Update `frontend/src/utils/emailGenerator.js`:

```javascript
export async function buildEmailWithAI(lead, config, token) {
  try {
    const response = await fetch('/api/ai/generate-email', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ lead, config })
    });
    
    const data = await response.json();
    return data.email;
  } catch (error) {
    console.error('AI generation failed, using template:', error);
    // Fallback to template
    return buildEmail(lead, config);
  }
}
```

### Option 3: Hybrid Approach

Use AI for some leads, templates for others based on priority or user preference.

---

## 💰 Gemini API Pricing

**Free Tier:**
- 60 requests per minute
- 1,500 requests per day
- Perfect for development and testing

**Paid Tier:**
- Pay-as-you-go
- ~$0.00025 per 1K characters (input)
- ~$0.0005 per 1K characters (output)

**Example Cost:**
- Generating 100 emails: ~$0.05
- Generating 100 proposals: ~$0.10
- Very affordable for most use cases

---

## 🎯 What Changes with AI

### Before (Template-Based)
```javascript
// Fixed template
const body = `Hi ${firstName}, I noticed ${company} has signals 
around ${signal1} and ${signal2}. We help ${industry} teams...`;
```

### After (AI-Generated)
```javascript
// Dynamic, personalized content
const body = await gemini.generateEmail(lead, config);
// Result: Unique email tailored to specific lead context
```

### Benefits of AI Integration

1. **More Personalized**
   - Each email is unique
   - Better context understanding
   - Natural language

2. **Better Proposals**
   - Industry-specific insights
   - Signal-based recommendations
   - Professional formatting

3. **Lead Insights**
   - Pain point analysis
   - Objection handling
   - Timing recommendations

4. **Market Discovery**
   - Real-time opportunities
   - Region-specific insights
   - Trend analysis

---

## 🧪 Testing AI Integration

### Test 1: Health Check
```bash
curl http://127.0.0.1:5000/api/health
```

Should show `"geminiConfigured": true`

### Test 2: Generate Email
```bash
curl -X POST http://127.0.0.1:5000/api/ai/generate-email \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "lead": {
      "company": "Test Corp",
      "contact": "John Doe",
      "role": "CEO",
      "email": "john@test.com",
      "industry": "Technology",
      "region": "United States",
      "signals": ["rapid growth", "hiring spree"]
    },
    "config": {
      "objective": "Book discovery calls",
      "industry": "Technology",
      "region": "United States"
    }
  }'
```

### Test 3: Frontend Integration
1. Sign in to the app
2. Configure a campaign
3. Click "Run" (if AI is integrated)
4. Should see AI-generated content

---

## 🔒 Security Best Practices

1. **Never expose API key in frontend**
   - ✅ Keep in `.env` (backend only)
   - ❌ Never in frontend code
   - ❌ Never in Git

2. **Add to .gitignore**
   ```
   .env
   .env.local
   .env.production
   ```

3. **Use environment variables**
   ```javascript
   const apiKey = process.env.GEMINI_API_KEY;
   ```

4. **Validate requests**
   - Require authentication
   - Rate limiting
   - Input validation

---

## 🚀 Production Deployment

### Environment Variables

Set in your hosting platform:
- Vercel: Settings → Environment Variables
- Heroku: `heroku config:set GEMINI_API_KEY=...`
- Railway: Variables tab
- Render: Environment section

### Rate Limiting

Add rate limiting to prevent abuse:

```javascript
import rateLimit from 'express-rate-limit';

const aiLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 10, // 10 requests per minute
  message: 'Too many AI requests, please try again later.'
});

app.post('/api/ai/*', aiLimiter);
```

---

## 📊 Monitoring

Track AI usage:

```javascript
let aiRequestCount = 0;
let aiErrorCount = 0;

app.post('/api/ai/*', (req, res, next) => {
  aiRequestCount++;
  console.log(`AI requests: ${aiRequestCount}`);
  next();
});
```

---

## 🎉 Summary

**Current State:**
- ❌ No AI integration (uses templates)
- ✅ Works without API keys
- ✅ Fast and free

**With Gemini:**
- ✅ Real AI-generated content
- ✅ More personalized
- ✅ Better quality
- ✅ Affordable ($0.05 per 100 emails)

**To Enable:**
1. Get API key from https://makersuite.google.com/app/apikey
2. Add to `.env`: `GEMINI_API_KEY=your_key`
3. Restart backend
4. Integrate in frontend (optional)

**Files Created:**
- ✅ `server/services/gemini.js` - AI service
- ✅ API endpoints in `server/index.js`
- ✅ This guide

**Ready to use!** 🚀
