# ✅ Backend Server Status Check

## Current Status

Your API URL is **CORRECT**: `http://localhost:5001/api/users/login` ✅

But you're getting `ERR_CONNECTION_REFUSED` which means:
**❌ Backend server is NOT running**

## Solution: Start the Backend Server NOW

### Method 1: Use the Batch File (Easiest)

**Double-click this file:**
```
START_SERVER.bat
```
(Located in the root folder: `Task-Tracker-main1/`)

### Method 2: Manual Start

**Open a NEW PowerShell/Terminal window:**

```powershell
cd Task-Tracker-main1\backend
npm start
```

**You MUST see this message:**
```
✅ Server is running successfully!
📍 Backend API: http://localhost:5001
📍 Health Check: http://localhost:5001/api/health
```

**⚠️ CRITICAL: Keep this terminal window OPEN!**
Closing it will stop the server.

---

## Verify Backend is Running

### Test 1: Health Check

**Open in your browser:**
```
http://localhost:5001/api/health
```

**Should see:**
```json
{
  "status": "OK",
  "message": "Server is running"
}
```

✅ If you see this, backend is working!

### Test 2: Check Port

**In PowerShell:**
```powershell
netstat -ano | findstr :5001 | findstr LISTENING
```

**Should show:**
```
TCP    0.0.0.0:5001           0.0.0.0:0              LISTENING       <PID>
```

✅ If you see `LISTENING`, server is running!

---

## After Backend Starts

1. **Go back to your frontend** (http://localhost:3000)
2. **Try login again**
3. **Check browser console** - should see successful request

---

## If Backend Won't Start

### Error: Port already in use

```powershell
# Find and kill the process
netstat -ano | findstr :5001
taskkill /PID <PID> /F

# Or kill all Node.js
taskkill /IM node.exe /F
```

### Error: Database connection failed

```powershell
# Make sure MySQL is running (XAMPP/WAMP)
# Then:
cd Task-Tracker-main1\backend
npm run create-db
npm run setup-db
npm start
```

### Error: Cannot find module

```powershell
cd Task-Tracker-main1\backend
npm install
npm start
```

---

## Quick Checklist

- [ ] Backend terminal is open and running
- [ ] See "✅ Server is running successfully!" message
- [ ] http://localhost:5001/api/health works
- [ ] Port 5001 shows LISTENING status
- [ ] Frontend can now connect (no ERR_CONNECTION_REFUSED)

---

## Remember

**You need TWO terminals running:**

1. **Terminal 1:** Backend server (`npm start` in backend folder)
2. **Terminal 2:** Frontend dev server (`npm run dev` in frontend folder)

**Both must be running at the same time!**

