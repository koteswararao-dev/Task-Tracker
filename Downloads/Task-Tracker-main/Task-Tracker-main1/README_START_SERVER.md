# ⚠️ CRITICAL: You Must Start the Backend Server!

## The Error You're Seeing

```
ERR_CONNECTION_REFUSED
Failed to load resource: net::ERR_CONNECTION_REFUSED
```

**This means: BACKEND SERVER IS NOT RUNNING**

---

## 🚀 SIMPLE FIX (3 Steps)

### Step 1: Open PowerShell in Backend Folder

**Method A - Right-click:**
1. Go to: `Task-Tracker-main1\backend` folder
2. Right-click in the folder
3. Select "Open in Terminal" or "Open PowerShell window here"

**Method B - Manual:**
1. Open PowerShell
2. Type: `cd "C:\Users\ADMIN\Downloads\Task-Tracker-main\Task-Tracker-main1\backend"`
3. Press Enter

---

### Step 2: Start the Server

**Type this command:**
```powershell
npm start
```

**Press Enter**

---

### Step 3: Wait for This Message

**You MUST see:**
```
✅ Server is running successfully!
📍 Backend API: http://localhost:5001
```

**✅ When you see this, the server is running!**

**⚠️ KEEP THIS WINDOW OPEN!** (Don't close it)

---

## ✅ Verify It's Working

**Open this in your browser:**
```
http://localhost:5001/api/health
```

**Should see:**
```json
{"status":"OK","message":"Server is running"}
```

**If you see this, backend is working! ✅**

---

## 🎯 Then Try Login

1. Go to: http://localhost:3000
2. Try to login
3. **It will work now!** ✅

---

## ❌ If You See Errors

### Error: "Cannot connect to database"

**Fix:**
```powershell
# Make sure MySQL is running (XAMPP/WAMP)
npm run create-db
npm run setup-db
npm start
```

### Error: "Port already in use"

**Fix:**
```powershell
taskkill /IM node.exe /F
npm start
```

### Error: "Cannot find module"

**Fix:**
```powershell
npm install
npm start
```

---

## 📋 Quick Checklist

- [ ] Opened PowerShell in backend folder
- [ ] Ran `npm start`
- [ ] See "✅ Server is running successfully!"
- [ ] http://localhost:5001/api/health works
- [ ] Terminal window is still open
- [ ] Login now works!

---

## 💡 Remember

**You need TWO things running:**

1. ✅ **Backend Server** (Terminal 1) - `npm start` in backend folder
2. ✅ **Frontend Dev Server** (Terminal 2) - `npm run dev` in frontend folder

**Both must be running at the same time!**

---

## 🆘 Still Not Working?

**Copy and paste the EXACT error message you see when running `npm start`**

This will help identify the specific problem.

