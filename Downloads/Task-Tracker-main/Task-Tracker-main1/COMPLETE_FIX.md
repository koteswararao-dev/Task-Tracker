# 🔧 Complete Fix for Connection Issues

## Issues Found

1. ❌ **Backend server is NOT running** - `ERR_CONNECTION_REFUSED`
2. ❌ **API URL missing `/api`** - Shows `http://localhost:5001` instead of `http://localhost:5001/api`

## Step-by-Step Fix

### Step 1: Fix API URL (Already Fixed in Code)

The code now automatically ensures `/api` is included. If you have a `.env` file in `frontend/` folder, make sure it says:

```env
VITE_API_URL=http://localhost:5001/api
```

**NOT:**
```env
VITE_API_URL=http://localhost:5001  ❌ Missing /api
```

### Step 2: Start Backend Server (CRITICAL)

**Open a NEW terminal window and run:**

```powershell
cd Task-Tracker-main1\backend
npm start
```

**Wait for this message:**
```
✅ Server is running successfully!
📍 Backend API: http://localhost:5001
📍 Health Check: http://localhost:5001/api/health
```

**⚠️ KEEP THIS TERMINAL OPEN!** Closing it stops the server.

### Step 3: Verify Backend is Running

**Open in browser:** http://localhost:5001/api/health

**Should see:**
```json
{
  "status": "OK",
  "message": "Server is running"
}
```

### Step 4: Restart Frontend (if needed)

If you changed the `.env` file, restart the frontend:

```powershell
# Stop frontend (Ctrl+C)
# Then restart:
cd Task-Tracker-main1\frontend
npm run dev
```

### Step 5: Test Login

1. Open frontend: http://localhost:3000
2. Try to login
3. Check browser console - should now show:
   ```
   🔧 API Base URL: http://localhost:5001/api
   🌐 API Request: POST http://localhost:5001/api/users/login
   ```

---

## Quick Checklist

- [ ] Backend server is running (check terminal)
- [ ] Can access http://localhost:5001/api/health
- [ ] API URL includes `/api` (check browser console)
- [ ] Frontend is running
- [ ] No `.env` file overriding API_URL incorrectly

---

## If Backend Won't Start

### Error: Port already in use

```powershell
# Kill the process
taskkill /IM node.exe /F

# Or find specific process
netstat -ano | findstr :5001
taskkill /PID <PID> /F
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

---

## Expected Console Output (After Fix)

**Browser Console:**
```
🔧 API Base URL: http://localhost:5001/api
🌐 API Request: POST http://localhost:5001/api/users/login
```

**Backend Terminal:**
```
📥 POST /api/users/login
```

**No more errors!** ✅

---

## Still Having Issues?

1. **Check both servers are running:**
   - Backend: http://localhost:5001/api/health
   - Frontend: http://localhost:3000

2. **Check browser console for exact error**

3. **Verify API URL in console shows `/api` at the end**

4. **Make sure no firewall is blocking port 5001**

