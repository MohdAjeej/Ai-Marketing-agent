# Troubleshooting Guide

## 400 Bad Request Error

### Cause
The 400 error typically occurs when:
1. MongoDB is not running
2. The backend server is not started
3. Invalid data is being sent to the API

### Solution

#### Step 1: Check if MongoDB is Running

**Windows:**
```bash
# Check if MongoDB service is running
sc query MongoDB

# Start MongoDB service
net start MongoDB
```

**Mac:**
```bash
# Check if MongoDB is running
brew services list

# Start MongoDB
brew services start mongodb-community
```

**Linux:**
```bash
# Check MongoDB status
sudo systemctl status mongod

# Start MongoDB
sudo systemctl start mongod
```

**Alternative: Use MongoDB Atlas (Cloud)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a cluster
4. Get connection string
5. Update `.env` file:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ai_marketing_agent
```

#### Step 2: Check Backend Server

Make sure the backend is running:
```bash
npm run server
```

You should see:
```
API running on http://127.0.0.1:5000
MongoDB connected successfully
```

If you see "MongoDB connection failed", MongoDB is not running.

#### Step 3: Test Backend Health

Open browser and go to:
```
http://127.0.0.1:5000/api/health
```

You should see:
```json
{
  "ok": true,
  "database": "connected"
}
```

If `database` is "disconnected", MongoDB is not running.

---

## Other Common Errors

### Error: "ECONNREFUSED 127.0.0.1:5000"

**Cause:** Backend server is not running

**Solution:**
```bash
npm run server
```

---

### Error: "ECONNREFUSED 127.0.0.1:27017"

**Cause:** MongoDB is not running

**Solution:** Start MongoDB (see Step 1 above)

---

### Error: "Database unavailable"

**Cause:** MongoDB connection failed

**Solution:**
1. Start MongoDB
2. Or use MongoDB Atlas (cloud)
3. Or run without MongoDB (limited features)

**Running without MongoDB:**
The app will still work but:
- ❌ Cannot sign up/sign in
- ❌ Cannot save campaigns to database
- ✅ Can still use all 5 core features
- ✅ Can export CSV
- ✅ Local storage still works

---

### Error: "Port 5000 already in use"

**Cause:** Another application is using port 5000

**Solution:**
1. Change port in `.env`:
```env
PORT=5001
```

2. Update frontend proxy in `frontend/vite.config.js`:
```javascript
proxy: {
  "/api": {
    target: "http://127.0.0.1:5001",
    changeOrigin: true,
  },
}
```

---

### Error: "Port 5173 already in use"

**Cause:** Another Vite server is running

**Solution:**
1. Kill the other process
2. Or Vite will auto-increment to 5174, 5175, etc.

---

### Frontend shows blank page

**Cause:** JavaScript error or build issue

**Solution:**
1. Open browser console (F12)
2. Check for errors
3. Clear cache and reload (Ctrl+Shift+R)
4. Rebuild:
```bash
cd frontend
npm run build
npm run dev
```

---

### "Failed to fetch" error

**Cause:** Backend is not running or CORS issue

**Solution:**
1. Start backend: `npm run server`
2. Check `.env` has correct `CLIENT_ORIGIN`
3. Check browser console for CORS errors

---

### Authentication not working

**Cause:** MongoDB not running or JWT secret issue

**Solution:**
1. Ensure MongoDB is running
2. Check `.env` has `JWT_SECRET` set
3. Clear browser localStorage:
```javascript
// In browser console:
localStorage.clear()
```
4. Refresh page and try again

---

## Quick Fixes

### Reset Everything
```bash
# Stop all servers (Ctrl+C)

# Clear node modules
rm -rf node_modules frontend/node_modules

# Reinstall
npm install
cd frontend && npm install && cd ..

# Clear browser data
# In browser: F12 → Application → Clear storage

# Restart
npm run fullstack
```

### Check All Services
```bash
# Terminal 1: Check MongoDB
mongosh
# Should connect without errors

# Terminal 2: Check Backend
curl http://127.0.0.1:5000/api/health
# Should return {"ok":true,"database":"connected"}

# Terminal 3: Check Frontend
curl http://127.0.0.1:5173
# Should return HTML
```

---

## MongoDB Installation

### Don't have MongoDB installed?

**Option 1: Install MongoDB Community Edition**

**Windows:**
1. Download from https://www.mongodb.com/try/download/community
2. Run installer
3. Choose "Complete" installation
4. Install as Windows Service
5. Start MongoDB service

**Mac:**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Linux (Ubuntu):**
```bash
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list
sudo apt-get update
sudo apt-get install -y mongodb-org
sudo systemctl start mongod
```

**Option 2: Use MongoDB Atlas (Cloud - Free)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up for free
3. Create a cluster (free tier)
4. Get connection string
5. Update `.env`:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ai_marketing_agent
```

**Option 3: Use Docker**
```bash
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

---

## Still Having Issues?

### Check Logs

**Backend logs:**
Look at the terminal where you ran `npm run server`

**Frontend logs:**
Open browser console (F12) → Console tab

**MongoDB logs:**
- Windows: `C:\Program Files\MongoDB\Server\6.0\log\mongod.log`
- Mac: `/usr/local/var/log/mongodb/mongo.log`
- Linux: `/var/log/mongodb/mongod.log`

### Common Log Messages

**"MongoDB connection failed"**
→ MongoDB is not running

**"EADDRINUSE"**
→ Port already in use

**"Cannot find module"**
→ Run `npm install`

**"Unexpected token"**
→ Node.js version issue (need Node 18+)

---

## Environment Check

Run this to check your environment:

```bash
# Check Node version (need 18+)
node --version

# Check npm version
npm --version

# Check if MongoDB is installed
mongod --version

# Check if ports are available
netstat -an | grep 5000
netstat -an | grep 5173
netstat -an | grep 27017
```

---

## Contact & Support

If you're still experiencing issues:

1. Check the documentation in `frontend/` folder
2. Review `FRONTEND_COMPLETE_SUMMARY.md`
3. Check browser console for specific errors
4. Check backend terminal for error messages
5. Verify MongoDB is running with `mongosh`

---

## Quick Start (No MongoDB)

If you want to test without MongoDB:

1. Comment out MongoDB-dependent features in backend
2. Or use the frontend standalone with mock data
3. All 5 core features work without database
4. Only authentication and campaign saving need MongoDB

```bash
# Just run frontend
cd frontend
npm install
npm run dev
```

Then manually test features without sign-in (you'll need to modify the code to skip auth).

---

**Most Common Solution:** Just start MongoDB! 🚀

```bash
# Mac
brew services start mongodb-community

# Windows
net start MongoDB

# Linux
sudo systemctl start mongod
```

Then restart your backend:
```bash
npm run server
```

You should see: "MongoDB connected successfully" ✅
