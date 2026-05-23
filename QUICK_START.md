# Quick Start Guide

## 🚀 Get Started in 3 Steps

### Step 1: Check Your Setup
```bash
npm run check
```

This will verify:
- ✅ Node.js version (18+)
- ✅ npm installed
- ✅ MongoDB status
- ✅ Environment configuration
- ✅ Dependencies installed
- ✅ All required files present

### Step 2: Fix Any Issues

If the check finds problems, follow the suggestions. Common fixes:

**Install dependencies:**
```bash
npm install
cd frontend && npm install && cd ..
```

**Create .env file:**
```bash
# Windows
copy .env.example .env

# Mac/Linux
cp .env.example .env
```

**Start MongoDB:**
```bash
# Mac
brew services start mongodb-community

# Windows
net start MongoDB

# Linux
sudo systemctl start mongod
```

### Step 3: Run the Application
```bash
npm run fullstack
```

This starts both:
- Backend API at `http://127.0.0.1:5000`
- Frontend at `http://127.0.0.1:5173`

---

## 🎯 What to Do Next

1. **Open your browser** → `http://127.0.0.1:5173`

2. **Sign up** for an account
   - Enter your name, email, and password
   - Click "Create account"

3. **Configure your campaign**
   - Select AI engine (ChatGPT Codex, Claude, DeepSeek)
   - Choose industry (Manufacturing, Healthcare, etc.)
   - Select region (India, GCC, United States, etc.)
   - Set campaign objective
   - Adjust target list size (3-8 accounts)

4. **Run the agent**
   - Click "Run" button
   - See all 5 features in action:
     1. Leads with LinkedIn/phone numbers
     2. Market opportunities
     3. Target customer list
     4. Customized proposals
     5. Bulk personalized emails

5. **Export your data**
   - Click "CSV" to download all leads and emails
   - Use for mail merge or CRM import

6. **Save your campaign**
   - Click "Save campaign" to store in MongoDB
   - View saved campaigns at the bottom

---

## 🐛 Having Issues?

### MongoDB Not Running?

**Quick fix:**
```bash
# Mac
brew services start mongodb-community

# Windows
net start MongoDB

# Linux
sudo systemctl start mongod
```

**Or use MongoDB Atlas (cloud):**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Get connection string
4. Update `.env`:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ai_marketing_agent
```

### Backend Not Starting?

Check if port 5000 is available:
```bash
# Change port in .env if needed
PORT=5001
```

### Frontend Not Loading?

1. Clear browser cache (Ctrl+Shift+R)
2. Check browser console (F12) for errors
3. Restart frontend:
```bash
cd frontend
npm run dev
```

### Still Having Problems?

See **TROUBLESHOOTING.md** for detailed solutions.

---

## 📖 Learn More

- **Frontend Documentation**: See `frontend/` folder
  - `README.md` - Overview
  - `FEATURES.md` - Feature details
  - `ARCHITECTURE.md` - Technical docs
  - `QUICK_REFERENCE.md` - Cheat sheet

- **Root Documentation**:
  - `TROUBLESHOOTING.md` - Problem solving
  - `FRONTEND_COMPLETE_SUMMARY.md` - Complete summary

---

## 🎉 You're Ready!

Once everything is running:

1. ✅ Sign up/Sign in
2. ✅ Configure campaign
3. ✅ Run agent
4. ✅ See leads with LinkedIn/phone
5. ✅ View market opportunities
6. ✅ Get target customer list
7. ✅ Read customized proposals
8. ✅ Review personalized emails
9. ✅ Export CSV
10. ✅ Save to MongoDB

**Enjoy your AI Marketing Agent!** 🚀
