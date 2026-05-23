# Fix "EADDRINUSE: address already in use" Error

## 🔴 Error Message

```
Error: listen EADDRINUSE: address already in use :::5000
```

This means **port 5000 is already being used** by another process.

---

## ✅ Quick Fix (Windows)

### Method 1: Use PowerShell Script (Easiest)

```powershell
# Run this script
.\kill-port-5000.ps1
```

Then start the server:
```bash
npm run server
```

### Method 2: Manual Kill

**Step 1: Find the process**
```powershell
Get-NetTCPConnection -LocalPort 5000 | Select-Object -Property State, OwningProcess
```

**Step 2: Kill the process**
```powershell
Stop-Process -Id <PID> -Force
```

Replace `<PID>` with the number from OwningProcess column.

**Step 3: Start server**
```bash
npm run server
```

### Method 3: One-Line Command

```powershell
Get-Process -Id (Get-NetTCPConnection -LocalPort 5000).OwningProcess | Stop-Process -Force; npm run server
```

---

## ✅ Alternative: Change Port

If you want to use a different port:

### Step 1: Edit .env

```env
PORT=5001
```

### Step 2: Update Frontend Proxy

Edit `frontend/vite.config.js`:

```javascript
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      "/api": {
        target: "http://127.0.0.1:5001",  // Changed from 5000
        changeOrigin: true,
      },
    },
  },
});
```

### Step 3: Restart

```bash
npm run fullstack
```

---

## 🔍 Why This Happens

Common causes:

1. **Previous server still running**
   - You started the server before
   - Didn't stop it properly (Ctrl+C)
   - Process is still in background

2. **Another application using port 5000**
   - Another Node.js app
   - Another development server
   - System service

3. **Crashed server**
   - Server crashed but process didn't exit
   - Port is still locked

---

## 🛠️ Prevention

### Always Stop Server Properly

**Good:**
```bash
# Press Ctrl+C in terminal
# Wait for "Server stopped" message
```

**Bad:**
```bash
# Closing terminal without stopping
# Killing terminal process
```

### Use Process Manager

Install PM2 for better process management:

```bash
npm install -g pm2

# Start server
pm2 start server/index.js --name "marketing-agent"

# Stop server
pm2 stop marketing-agent

# Restart server
pm2 restart marketing-agent

# View logs
pm2 logs marketing-agent
```

---

## 🔧 Troubleshooting

### Can't Find Process?

Try this comprehensive search:

```powershell
# Find all processes using port 5000
netstat -ano | findstr :5000
```

Look for the PID (last column), then:

```powershell
taskkill /PID <PID> /F
```

### Port Still in Use?

Wait 30 seconds and try again. Windows sometimes takes time to release ports.

Or restart your computer (last resort).

### Different Port on Mac/Linux?

**Mac:**
```bash
lsof -ti:5000 | xargs kill -9
```

**Linux:**
```bash
sudo kill -9 $(sudo lsof -t -i:5000)
```

---

## 📋 Complete Restart Procedure

If nothing works, do a complete restart:

### Step 1: Stop Everything

```powershell
# Kill all Node processes
Get-Process node | Stop-Process -Force

# Or kill specific port
Get-Process -Id (Get-NetTCPConnection -LocalPort 5000 -ErrorAction SilentlyContinue).OwningProcess | Stop-Process -Force
```

### Step 2: Wait

Wait 10 seconds for ports to be released.

### Step 3: Start Fresh

```bash
npm run server
```

---

## 🎯 Quick Reference

| Problem | Solution |
|---------|----------|
| Port 5000 in use | Run `.\kill-port-5000.ps1` |
| Can't kill process | Use Task Manager → End Task |
| Want different port | Change `PORT` in `.env` |
| Multiple servers | Use PM2 process manager |
| Port won't release | Wait 30 seconds or restart |

---

## ✅ Success Indicators

You'll know it's fixed when you see:

```
API running on http://127.0.0.1:5000
MongoDB connected successfully
```

No error messages!

---

## 🚀 After Fixing

1. ✅ Backend is running on port 5000
2. ✅ Start frontend: `cd frontend && npm run dev`
3. ✅ Open browser: `http://127.0.0.1:5173`
4. ✅ App should work!

---

## 💡 Pro Tips

### Tip 1: Check Before Starting

```powershell
# Check if port is free
Test-NetConnection -ComputerName localhost -Port 5000
```

### Tip 2: Use Different Ports for Different Projects

```env
# Project 1
PORT=5000

# Project 2
PORT=5001

# Project 3
PORT=5002
```

### Tip 3: Create Startup Script

Create `start.ps1`:

```powershell
# Kill any existing process on port 5000
Get-Process -Id (Get-NetTCPConnection -LocalPort 5000 -ErrorAction SilentlyContinue).OwningProcess -ErrorAction SilentlyContinue | Stop-Process -Force

# Wait a moment
Start-Sleep -Seconds 2

# Start server
npm run server
```

Then just run:
```powershell
.\start.ps1
```

---

## 🆘 Still Having Issues?

### Check Task Manager

1. Open Task Manager (Ctrl+Shift+Esc)
2. Go to "Details" tab
3. Find "node.exe" processes
4. Right-click → End Task
5. Try starting server again

### Restart Computer

If all else fails:
1. Save your work
2. Restart computer
3. Start server fresh

This will definitely clear any stuck ports!

---

**The error is now fixed! Your server should be running on port 5000.** ✅
