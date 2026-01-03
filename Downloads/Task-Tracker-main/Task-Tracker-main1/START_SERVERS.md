# 🚀 How to Start the Application

## Quick Start Guide

### Step 1: Start Backend Server

**Open Terminal 1 (Backend):**
```powershell
cd Task-Tracker-main1\backend
npm install
npm start
```

**Expected Output:**
```
🚀 Starting Task Tracker Backend Server...
✅ MySQL connection has been established successfully.
✅ Server is running successfully!
📍 Backend API: http://localhost:5001
📍 Health Check: http://localhost:5001/api/health
```

**If you see database errors:**
```powershell
# Create database first
npm run create-db

# Run migrations
npm run migrate-advanced-features

# Then start server
npm start
```

---

### Step 2: Start Frontend Server

**Open Terminal 2 (Frontend):**
```powershell
cd Task-Tracker-main1\frontend
npm install
npm run dev
```

**Expected Output:**
```
  VITE v4.4.5  ready in 500 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
```

**If port 3000 is taken, Vite will automatically use 3001, 3002, etc.**

---

### Step 3: Verify Everything is Working

1. **Test Backend Health:**
   - Open: http://localhost:5001/api/health
   - Should see: `{"status":"OK","message":"Server is running"}`

2. **Test Backend Test Endpoint:**
   - Open: http://localhost:5001/api/test
   - Should see available routes

3. **Open Frontend:**
   - Open: http://localhost:3000 (or the port shown in terminal)
   - Should see login page

4. **Test Login:**
   - Email: `admin@example.com`
   - Password: `admin123`
   - (Or create a user first using admin panel)

---

## Troubleshooting

### Error: `ERR_CONNECTION_REFUSED` on port 5001

**Problem:** Backend server is not running

**Solution:**
```powershell
# Make sure backend is running
cd Task-Tracker-main1\backend
npm start

# Check if port 5001 is in use
netstat -ano | findstr :5001

# Kill process if needed
taskkill /PID <PID> /F
```

---

### Error: `ERR_CONNECTION_REFUSED` on port 3000/3002

**Problem:** Frontend dev server is not running

**Solution:**
```powershell
# Make sure frontend is running
cd Task-Tracker-main1\frontend
npm run dev

# Check if port is in use
netstat -ano | findstr :3000
```

---

### Error: `Unknown database 'tasktracker'`

**Problem:** Database doesn't exist

**Solution:**
```powershell
cd Task-Tracker-main1\backend
npm run create-db
npm run migrate-advanced-features
npm start
```

---

### Error: `Route not found` or `404`

**Problem:** API URL mismatch

**Check:**
1. Backend is running on port 5001
2. Frontend API URL is `http://localhost:5001/api`
3. Check browser console for actual API calls

**Verify API URL:**
```javascript
// In browser console:
console.log(import.meta.env.VITE_API_URL || 'http://localhost:5001/api');
```

---

### Error: Port Already in Use

**Problem:** Another process is using the port

**Solution:**
```powershell
# Find process using port 5001
netstat -ano | findstr :5001

# Kill the process
taskkill /PID <PID> /F

# Or kill all Node.js processes
taskkill /IM node.exe /F
```

---

## Complete Startup Sequence

```powershell
# Terminal 1 - Backend
cd Task-Tracker-main1\backend
npm install
npm run create-db          # First time only
npm run migrate-advanced-features  # First time only
npm start

# Terminal 2 - Frontend
cd Task-Tracker-main1\frontend
npm install
npm run dev
```

---

## Verify Backend is Running

**Test in browser or PowerShell:**
```powershell
# PowerShell
Invoke-WebRequest -Uri http://localhost:5001/api/health

# Or in browser
http://localhost:5001/api/health
```

**Should return:**
```json
{
  "status": "OK",
  "message": "Server is running"
}
```

---

## Verify Frontend Can Connect

1. Open browser DevTools (F12)
2. Go to Network tab
3. Try to login
4. Check the request URL:
   - Should be: `http://localhost:5001/api/users/login`
   - NOT: `http://localhost:5001/users/login` (missing /api)

---

## Environment Variables

### Backend (.env in `backend/` folder):
```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=tasktracker
PORT=5001
JWT_SECRET=your-secret-key-here
```

### Frontend (.env in `frontend/` folder - optional):
```env
VITE_API_URL=http://localhost:5001/api
```

---

## Common Issues Checklist

- [ ] MySQL/MariaDB is running (XAMPP/WAMP)
- [ ] Backend server is running on port 5001
- [ ] Frontend dev server is running (port 3000 or other)
- [ ] Database `tasktracker` exists
- [ ] Migrations have been run
- [ ] No port conflicts
- [ ] `.env` files are configured correctly

---

## Quick Commands Reference

```powershell
# Backend
cd backend
npm start                    # Start server
npm run create-db            # Create database
npm run migrate-advanced-features  # Run migrations
npm run create-admin         # Create admin user

# Frontend
cd frontend
npm run dev                  # Start dev server
npm run build                # Build for production

# Kill processes
taskkill /IM node.exe /F     # Kill all Node.js
netstat -ano | findstr :5001 # Find process on port
```

---

## Still Having Issues?

1. **Check both terminals are running**
2. **Check browser console for errors**
3. **Check backend console for request logs**
4. **Verify ports are not blocked by firewall**
5. **Try restarting both servers**
