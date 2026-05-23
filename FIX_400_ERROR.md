# Fix 400 Bad Request Error - Step by Step

## 🔍 Diagnosis

The 400 error typically means:
1. Invalid or expired authentication token
2. Missing required data in API request
3. MongoDB connection issues

## ✅ Quick Fix Steps

### Step 1: Clear Browser Storage

**Option A: Use Test Page**
1. Go to: `http://127.0.0.1:5173/test.html`
2. Click "Clear LocalStorage"
3. Go back to main app: `http://127.0.0.1:5173`

**Option B: Manual Clear**
1. Open browser (F12)
2. Go to Console tab
3. Type: `localStorage.clear()`
4. Press Enter
5. Refresh page (Ctrl+R)

### Step 2: Verify Backend is Running

```bash
# Check if backend is responding
curl http://127.0.0.1:5000/api/health
```

Should return:
```json
{"ok":true,"database":"connected"}
```

If not, start the backend:
```bash
npm run server
```

### Step 3: Verify MongoDB is Running

**Windows:**
```bash
Get-Service MongoDB
```

Should show "Running". If not:
```bash
net start MongoDB
```

**Mac:**
```bash
brew services list | grep mongodb
```

If not running:
```bash
brew services start mongodb-community
```

**Linux:**
```bash
sudo systemctl status mongod
```

If not running:
```bash
sudo systemctl start mongod
```

### Step 4: Test the Application

1. Go to: `http://127.0.0.1:5173`
2. You should see the login screen
3. Try to sign up with a new account
4. If it works, the error is fixed!

---

## 🔧 What Was Fixed

### 1. App.jsx - Session Validation
**Before:** Loaded session from localStorage without validation
**After:** Validates session token before using it

```javascript
// Now validates the token on app load
const validateSession = async () => {
  const savedSession = loadSession();
  if (savedSession?.token) {
    // Test if token is still valid
    const response = await fetch('/api/health', {
      headers: { 'Authorization': `Bearer ${savedSession.token}` }
    });
    if (!response.ok) {
      // Token invalid, clear it
      clearSession();
    }
  }
};
```

### 2. useCampaign.js - Better Error Handling
**Before:** Just logged errors
**After:** Clears invalid sessions and reloads

```javascript
.catch((err) => {
  // If authentication error, clear session and reload
  if (err.message.includes('Authentication') || 
      err.message.includes('Session expired')) {
    clearSession();
    window.location.reload();
  }
});
```

### 3. Added Loading State
**Before:** Showed auth screen immediately
**After:** Shows loading spinner while validating session

---

## 🧪 Testing

### Test 1: Fresh Start
```bash
# Clear everything
localStorage.clear()  # In browser console

# Start fresh
npm run fullstack

# Go to http://127.0.0.1:5173
# Should see login screen with no errors
```

### Test 2: Sign Up
```bash
# Go to http://127.0.0.1:5173
# Click "Sign up"
# Enter:
#   Name: Test User
#   Email: test@example.com
#   Password: test123
# Click "Create account"
# Should work without 400 error
```

### Test 3: Sign In
```bash
# After signing up, sign out
# Sign in with same credentials
# Should work without errors
```

### Test 4: Use Test Page
```bash
# Go to http://127.0.0.1:5173/test.html
# Click "Test Health Endpoint"
# Should show green success
# Click "Test Signup"
# Should create account successfully
```

---

## 🐛 Still Getting 400 Error?

### Check Browser Console

1. Open browser DevTools (F12)
2. Go to Console tab
3. Look for red errors
4. Check what URL is failing

Common errors:

**"Failed to fetch"**
→ Backend not running
→ Solution: `npm run server`

**"Authentication required"**
→ Invalid token
→ Solution: Clear localStorage and sign in again

**"Database unavailable"**
→ MongoDB not running
→ Solution: Start MongoDB (see Step 3 above)

### Check Network Tab

1. Open DevTools (F12)
2. Go to Network tab
3. Refresh page
4. Look for red requests
5. Click on failed request
6. Check "Response" tab for error message

### Check Backend Logs

Look at the terminal where you ran `npm run server`

Common messages:

**"MongoDB connection failed"**
→ Start MongoDB

**"EADDRINUSE"**
→ Port 5000 already in use
→ Change PORT in .env

**"Cannot find module"**
→ Run `npm install`

---

## 💡 Prevention

### Always Start in This Order:

1. **Start MongoDB**
   ```bash
   # Windows
   net start MongoDB
   
   # Mac
   brew services start mongodb-community
   
   # Linux
   sudo systemctl start mongod
   ```

2. **Start Backend**
   ```bash
   npm run server
   ```
   
   Wait for: "MongoDB connected successfully"

3. **Start Frontend**
   ```bash
   cd frontend
   npm run dev
   ```

4. **Open Browser**
   ```
   http://127.0.0.1:5173
   ```

### Or Use One Command:

```bash
npm run fullstack
```

This starts both backend and frontend together.

---

## 🔄 Reset Everything

If nothing works, reset everything:

```bash
# 1. Stop all servers (Ctrl+C in all terminals)

# 2. Clear browser storage
# In browser console:
localStorage.clear()
sessionStorage.clear()

# 3. Restart MongoDB
net start MongoDB  # Windows
brew services restart mongodb-community  # Mac
sudo systemctl restart mongod  # Linux

# 4. Restart application
npm run fullstack

# 5. Go to http://127.0.0.1:5173
# 6. Sign up with a NEW email
```

---

## 📞 Need More Help?

### Use the Test Page
Go to: `http://127.0.0.1:5173/test.html`

This page will:
- Test backend connection
- Test MongoDB connection
- Test signup functionality
- Clear storage if needed

### Check Documentation
- **TROUBLESHOOTING.md** - Comprehensive guide
- **QUICK_START.md** - Simple startup guide
- **ERROR_FIX_SUMMARY.md** - Detailed fix explanation

### Run Setup Checker
```bash
npm run check
```

This will diagnose all issues automatically.

---

## ✅ Success Indicators

You'll know it's working when:

1. ✅ No red errors in browser console
2. ✅ Backend shows "MongoDB connected successfully"
3. ✅ Can sign up without errors
4. ✅ Can sign in without errors
5. ✅ Can see the dashboard
6. ✅ Can run the agent and see leads
7. ✅ Can export CSV
8. ✅ Can save campaigns

---

## 🎉 After Fixing

Once the error is fixed:

1. **Sign up** for a new account
2. **Configure** your campaign
3. **Run** the agent
4. **See** all 5 features working:
   - Leads with LinkedIn/phone
   - Market opportunities
   - Target customer list
   - Customized proposals
   - Bulk personalized emails
5. **Export** CSV
6. **Save** campaign to MongoDB

**Enjoy your AI Marketing Agent!** 🚀
