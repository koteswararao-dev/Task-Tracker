# 🚀 Start Backend Server - Quick Guide

## The Problem

You're seeing this error:
```
ERR_CONNECTION_REFUSED
POST http://localhost:5001/users/login
```

This means **the backend server is not running**.

## Solution: Start the Backend Server

### Step 1: Open a New Terminal

**Open PowerShell/Terminal and run:**

```powershell
cd Task-Tracker-main1\backend
npm start
```

### Step 2: Wait for Success Message

You should see:
```
🚀 Starting Task Tracker Backend Server...
✅ MySQL connection has been established successfully.
✅ Server is running successfully!
📍 Backend API: http://localhost:5001
📍 Health Check: http://localhost:5001/api/health
```

### Step 3: Keep Terminal Open

**⚠️ IMPORTANT:** Keep this terminal window open! Closing it will stop the server.

### Step 4: Test the Server

Open in browser: http://localhost:5001/api/health

Should see: `{"status":"OK","message":"Server is running"}`

---

## If You Get Port Already in Use Error

```powershell
# Kill the process
taskkill /IM node.exe /F

# Or find specific process
netstat -ano | findstr :5001
taskkill /PID <PID> /F
```

---

## If You Get Database Error

```powershell
# Make sure MySQL is running (XAMPP/WAMP)
# Then create database if needed
npm run create-db
npm run setup-db
npm start
```

---

## Quick Checklist

- [ ] MySQL/MariaDB is running
- [ ] Database `tasktracker` exists
- [ ] Backend server is running (terminal shows success message)
- [ ] Can access http://localhost:5001/api/health
- [ ] Frontend is running (separate terminal)

---

## Running Both Servers

You need **TWO terminals**:

**Terminal 1 - Backend:**
```powershell
cd Task-Tracker-main1\backend
npm start
```

**Terminal 2 - Frontend:**
```powershell
cd Task-Tracker-main1\frontend
npm run dev
```

Both must be running at the same time!

