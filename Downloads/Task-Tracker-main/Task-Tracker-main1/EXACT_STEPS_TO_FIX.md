# 🎯 EXACT STEPS TO FIX LOGIN ERROR

## The Problem
**Backend server is NOT running** - that's why you get `ERR_CONNECTION_REFUSED`

## Solution: Follow These Steps EXACTLY

### STEP 1: Open a NEW Terminal Window

**Right-click on the `Task-Tracker-main1` folder → "Open in Terminal"**
OR
**Open PowerShell/CMD separately**

---

### STEP 2: Navigate to Backend Folder

**Type this EXACT command:**
```powershell
cd "C:\Users\ADMIN\Downloads\Task-Tracker-main\Task-Tracker-main1\backend"
```

**Press Enter**

---

### STEP 3: Check if Dependencies are Installed

**Type:**
```powershell
dir node_modules
```

**If you see "Cannot find path" or error:**
**Type:**
```powershell
npm install
```
**Wait for it to finish (may take 1-2 minutes)**

---

### STEP 4: Start the Server

**Type:**
```powershell
npm start
```

**Press Enter**

---

### STEP 5: Wait for Success Message

**You MUST see this:**
```
🚀 Starting Task Tracker Backend Server...
✅ MySQL connection has been established successfully.
✅ Server is running successfully!
📍 Backend API: http://localhost:5001
```

**✅ If you see this, server is running!**

**❌ If you see errors, read them and fix:**

**Error: "Cannot connect to database"**
→ Make sure MySQL is running (XAMPP/WAMP)
→ Run: `npm run create-db`

**Error: "Port already in use"**
→ Run: `taskkill /IM node.exe /F`
→ Then: `npm start` again

**Error: "Cannot find module"**
→ Run: `npm install`
→ Then: `npm start`

---

### STEP 6: KEEP TERMINAL OPEN

**⚠️ DO NOT CLOSE THIS TERMINAL WINDOW!**
Closing it will stop the server.

**Minimize it if needed, but keep it running.**

---

### STEP 7: Test Backend is Working

**Open a NEW browser tab:**
```
http://localhost:5001/api/health
```

**Should see:**
```json
{"status":"OK","message":"Server is running"}
```

**✅ If you see this, backend is working!**

---

### STEP 8: Try Login Again

1. Go to frontend: http://localhost:3000
2. Try to login
3. Should work now! ✅

---

## Visual Guide

```
┌─────────────────────────────────────┐
│  TERMINAL WINDOW (Keep Open!)       │
├─────────────────────────────────────┤
│  C:\...\backend> npm start          │
│                                     │
│  ✅ Server is running successfully! │
│  📍 Backend API: http://localhost:5001 │
│                                     │
│  [DO NOT CLOSE THIS WINDOW]        │
└─────────────────────────────────────┘
```

---

## Quick Test Commands

**Test 1: Is server running?**
```powershell
netstat -ano | findstr :5001 | findstr LISTENING
```
Should show a line with LISTENING

**Test 2: Can I reach the server?**
Open browser: http://localhost:5001/api/health
Should show JSON response

**Test 3: Check Node.js processes**
```powershell
Get-Process -Name node
```
Should show node.exe processes

---

## Still Not Working?

### Check 1: Is MySQL Running?
- Open XAMPP/WAMP Control Panel
- Start MySQL service
- Green indicator = running ✅

### Check 2: Does Database Exist?
```powershell
cd "C:\Users\ADMIN\Downloads\Task-Tracker-main\Task-Tracker-main1\backend"
npm run create-db
```

### Check 3: Are Dependencies Installed?
```powershell
cd "C:\Users\ADMIN\Downloads\Task-Tracker-main\Task-Tracker-main1\backend"
npm install
```

### Check 4: Check .env File
```powershell
cd "C:\Users\ADMIN\Downloads\Task-Tracker-main\Task-Tracker-main1\backend"
type .env
```

Should show database configuration.

---

## Summary

**The ONLY thing you need to do:**
1. Open terminal
2. Go to backend folder
3. Run `npm start`
4. Keep terminal open
5. Test login

**That's it!** Once backend is running, login will work.

