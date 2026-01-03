# 🚀 Quick Start - Fix Login Issue

## The Problem

- ❌ Backend server is NOT running
- ❌ Frontend can't connect (ERR_CONNECTION_REFUSED)

## Solution (3 Steps)

### Step 1: Start Backend Server

**Easiest way - Double-click:**
`START_SERVER.bat` (in root folder)

**Or manually:**
```powershell
cd Task-Tracker-main1\backend
npm start
```

**Wait for:**
```
✅ Server is running successfully!
📍 Backend API: http://localhost:5001
```

**⚠️ KEEP THIS TERMINAL OPEN!**

---

### Step 2: Verify Backend Works

**Open in browser:** http://localhost:5001/api/health

**Should see:** `{"status":"OK","message":"Server is running"}`

✅ If you see this, backend is working!

---

### Step 3: Test Login

1. **Open frontend:** http://localhost:3000
2. **Open browser console** (F12)
3. **Try to login:**
   - Email: `admin@example.com`  
   - Password: `admin123`

**If user doesn't exist, create one:**
```powershell
cd Task-Tracker-main1\backend
npm run create-admin
```

---

## What I Fixed

1. ✅ API URL now auto-fixes to include `/api`
2. ✅ Better error logging in console
3. ✅ Created `START_SERVER.bat` for easy startup

---

## If Still Not Working

### Check 1: Is Backend Running?

```powershell
netstat -ano | findstr :5001
```

Should show `LISTENING` status.

### Check 2: Restart Frontend

```powershell
cd Task-Tracker-main1\frontend
# Stop (Ctrl+C) and restart
npm run dev
```

### Check 3: Check Browser Console

**Good:**
- ✅ `🔧 API Base URL: http://localhost:5001/api`
- ✅ `🌐 API Request: POST http://localhost:5001/api/users/login`

**Bad:**
- ❌ `ERR_CONNECTION_REFUSED` → Backend not running
- ❌ URL missing `/api` → Restart frontend

---

## Success = Backend Running + Frontend Can Connect

That's it! Once backend is running, login will work.

