# ✅ Complete Login Fix Guide

## Issues Fixed

1. ✅ API URL now ensures `/api` is included
2. ✅ Better error logging
3. ✅ Created startup script

## Step 1: Start Backend Server

### Option A: Use the Batch File (Easiest)

**Double-click:** `START_SERVER.bat` in the root folder

### Option B: Manual Start

**Open PowerShell/Terminal:**
```powershell
cd Task-Tracker-main1\backend
npm start
```

**Wait for:**
```
✅ Server is running successfully!
📍 Backend API: http://localhost:5001
```

**⚠️ KEEP THIS WINDOW OPEN!**

---

## Step 2: Verify Backend is Running

**Open in browser:** http://localhost:5001/api/health

**Should see:**
```json
{"status":"OK","message":"Server is running"}
```

If you see this, backend is working! ✅

---

## Step 3: Test Login

1. **Open frontend:** http://localhost:3000
2. **Check browser console** (F12)
   - Should see: `🔧 API Base URL: http://localhost:5001/api`
   - Should see: `🌐 API Request: POST http://localhost:5001/api/users/login`
3. **Try to login:**
   - Email: `admin@example.com`
   - Password: `admin123`

---

## If Login Still Fails

### Check 1: Backend Server Status

```powershell
# Check if server is running
netstat -ano | findstr :5001
```

Should show `LISTENING` status.

### Check 2: Database Connection

**Backend terminal should show:**
```
✅ MySQL connection has been established successfully.
```

If not:
```powershell
cd Task-Tracker-main1\backend
npm run create-db
npm run setup-db
npm start
```

### Check 3: Create Admin User (if needed)

```powershell
cd Task-Tracker-main1\backend
npm run create-admin
```

This will create an admin user you can login with.

### Check 4: Browser Console Errors

**Open DevTools (F12) → Console tab**

**Good signs:**
- ✅ `🔧 API Base URL: http://localhost:5001/api`
- ✅ `🌐 API Request: POST http://localhost:5001/api/users/login`
- ✅ No `ERR_CONNECTION_REFUSED`

**Bad signs:**
- ❌ `ERR_CONNECTION_REFUSED` → Backend not running
- ❌ `404 Not Found` → Wrong API URL
- ❌ `401 Unauthorized` → Wrong credentials

---

## Common Errors & Solutions

### Error: `ERR_CONNECTION_REFUSED`

**Problem:** Backend server is not running

**Solution:**
```powershell
cd Task-Tracker-main1\backend
npm start
```

### Error: `404 Route not found`

**Problem:** API URL is wrong

**Check browser console:**
- Should show: `http://localhost:5001/api/users/login`
- NOT: `http://localhost:5001/users/login` (missing /api)

**Solution:** The code now auto-fixes this, but restart frontend:
```powershell
cd Task-Tracker-main1\frontend
# Stop (Ctrl+C) and restart
npm run dev
```

### Error: `401 Invalid credentials`

**Problem:** Wrong email/password or user doesn't exist

**Solution:**
```powershell
cd Task-Tracker-main1\backend
npm run create-admin
```

Then use the credentials shown.

### Error: Database connection failed

**Problem:** MySQL not running or database doesn't exist

**Solution:**
1. Start MySQL (XAMPP/WAMP)
2. Create database:
   ```powershell
   cd Task-Tracker-main1\backend
   npm run create-db
   npm run setup-db
   npm start
   ```

---

## Quick Test Checklist

- [ ] Backend server is running (check terminal)
- [ ] http://localhost:5001/api/health works
- [ ] Browser console shows correct API URL
- [ ] No `ERR_CONNECTION_REFUSED` errors
- [ ] Frontend is running on http://localhost:3000
- [ ] Can see login page

---

## Expected Flow (When Working)

1. **User enters email/password**
2. **Frontend sends:** `POST http://localhost:5001/api/users/login`
3. **Backend receives:** `POST /api/users/login`
4. **Backend responds:** `{ token: "...", user: {...} }`
5. **Frontend stores token and redirects to dashboard**

---

## Still Having Issues?

1. **Check both terminals are running:**
   - Terminal 1: Backend (port 5001)
   - Terminal 2: Frontend (port 3000)

2. **Check browser console for exact error**

3. **Verify backend health endpoint works**

4. **Try creating a new admin user**

5. **Check MySQL is running**

---

## Success Indicators

✅ Backend terminal shows: `✅ Server is running successfully!`
✅ http://localhost:5001/api/health returns JSON
✅ Browser console shows correct API URL with `/api`
✅ Login redirects to dashboard (not error)
✅ No connection refused errors

