# 🔧 Fix Port Mismatch Issue

## Problem

Frontend is trying to connect to port **5001**, but backend might be on **5002** (or not running).

## Solution

### Option 1: Use Port 5001 (Recommended)

**Backend - Check/Set Port:**
```powershell
# Check if .env file exists in backend folder
cd Task-Tracker-main1\backend

# If .env doesn't exist, create it with:
# PORT=5001
```

**Or update server.js default:**
The server defaults to port 5001, so if no .env file, it should use 5001.

### Option 2: Use Port 5002

**Frontend - Update API URL:**

1. **Create/Edit `.env` file in `frontend/` folder:**
   ```
   VITE_API_URL=http://localhost:5002/api
   ```

2. **Or update `frontend/src/services/api.js`:**
   ```javascript
   const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5002/api';
   ```

3. **Update `frontend/vite.config.js`:**
   ```javascript
   proxy: {
     '/api': {
       target: 'http://localhost:5002',  // Change from 5001 to 5002
       changeOrigin: true
     }
   }
   ```

4. **Restart frontend dev server:**
   ```powershell
   cd Task-Tracker-main1\frontend
   npm run dev
   ```

---

## Quick Fix Steps

### Step 1: Check What Port Backend is Using

```powershell
# Check if backend is running
netstat -ano | findstr :5001
netstat -ano | findstr :5002
```

### Step 2: Make Sure Backend is Running

```powershell
cd Task-Tracker-main1\backend
npm start
```

Look for:
```
✅ Server is running successfully!
📍 Backend API: http://localhost:5001
```

### Step 3: Update Frontend to Match

**If backend is on 5001 (default):**
- Frontend should already be correct
- Just restart frontend: `npm run dev`

**If backend is on 5002:**
- Update frontend `.env` or `api.js` as shown above

### Step 4: Test Connection

1. **Test backend health:**
   ```
   http://localhost:5001/api/health
   ```
   (or 5002 if that's your port)

2. **Check browser console:**
   - Should see: `🔧 API Base URL: http://localhost:5001/api`
   - Should see: `🌐 API Request: POST http://localhost:5001/api/users/login`

---

## Verify Everything

1. ✅ Backend server is running
2. ✅ Frontend API URL matches backend port
3. ✅ No port conflicts
4. ✅ Backend health endpoint works
5. ✅ Frontend can make API calls

---

## Common Issues

### Issue: "ERR_CONNECTION_REFUSED"

**Cause:** Backend server is not running

**Fix:**
```powershell
cd Task-Tracker-main1\backend
npm start
```

### Issue: Port Already in Use

**Fix:**
```powershell
# Find and kill process
netstat -ano | findstr :5001
taskkill /PID <PID> /F
```

### Issue: Wrong Port in Frontend

**Fix:** Update `frontend/src/services/api.js` or create `.env` file

---

## Recommended Setup

**Backend `.env`:**
```env
PORT=5001
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=tasktracker
```

**Frontend `.env`:**
```env
VITE_API_URL=http://localhost:5001/api
```

This keeps everything on port 5001, which is the default.

