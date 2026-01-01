# How to Start the Servers

## ⚠️ IMPORTANT: You Need TWO Terminal Windows

The backend and frontend must run **simultaneously** in **separate terminal windows**.

---

## Terminal 1: Backend Server

### Step 1: Navigate to backend folder
```bash
cd backend
```

### Step 2: Make sure MySQL is running
- Open XAMPP/WAMP Control Panel
- Start MySQL service
- Wait for green "Running" status

### Step 3: Check .env file exists
```bash
# Windows
dir .env

# Mac/Linux
ls .env
```

If file doesn't exist, create it:
```bash
# Windows
copy .env.example .env

# Mac/Linux  
cp .env.example .env
```

Then edit `.env` and set:
```env
DB_HOST=localhost
DB_NAME=tasktracker
DB_USER=root
DB_PASSWORD=          # Leave empty if no password
SYNC_DB=true
```

### Step 4: Install dependencies (first time only)
```bash
npm install
```

### Step 5: Setup database (first time only)
```bash
npm run setup-db
```

### Step 6: Create admin user (first time only)
```bash
npm run create-admin
```

### Step 7: START THE BACKEND
```bash
npm run dev
```

**✅ Success looks like:**
```
✅ MySQL connection has been established successfully.
✅ Database tables synced
⏰ Daily reminder scheduler started
═══════════════════════════════════════════════
✅ Server is running successfully!
📍 Backend API: http://localhost:5000
📍 Health Check: http://localhost:5000/api/health
═══════════════════════════════════════════════
```

**⚠️ DO NOT CLOSE THIS TERMINAL!** The server must keep running.

---

## Terminal 2: Frontend Server

### Step 1: Open a NEW terminal window

### Step 2: Navigate to frontend folder
```bash
cd frontend
```

### Step 3: Install dependencies (first time only)
```bash
npm install
```

### Step 4: START THE FRONTEND
```bash
npm run dev
```

**✅ Success looks like:**
```
VITE v4.x.x  ready in xxx ms

➜  Local:   http://localhost:3000/
➜  Network: use --host to expose
```

**⚠️ DO NOT CLOSE THIS TERMINAL!** The frontend must keep running.

---

## Step 5: Open Browser

1. Go to: `http://localhost:3000`
2. You should see the login page
3. Login with:
   - Email: `admin@example.com`
   - Password: `admin123`

---

## Quick Verification

### Check Backend is Running:
Open in browser: `http://localhost:5000/api/health`

Should show: `{"status":"OK","message":"Server is running"}`

### Check Frontend is Running:
Open in browser: `http://localhost:3000`

Should show: Login page

---

## Troubleshooting

### Backend won't start:
1. ✅ MySQL is running in XAMPP/WAMP?
2. ✅ Database `tasktracker` exists in phpMyAdmin?
3. ✅ `.env` file exists in `backend/` folder?
4. ✅ Check terminal error messages

### Frontend shows connection errors:
1. ✅ Is backend running in Terminal 1?
2. ✅ Can you access `http://localhost:5000/api/health`?
3. ✅ Check browser console for specific errors

### Both terminals show errors:
1. ✅ Did you run `npm install` in both folders?
2. ✅ Are you in the correct directories?
3. ✅ Check for any error messages in terminals

---

## Quick Commands Reference

```bash
# Backend
cd backend
npm install          # First time only
npm run setup-db     # First time only
npm run create-admin # First time only
npm run dev          # Start server (keep running)

# Frontend
cd frontend
npm install          # First time only
npm run dev          # Start server (keep running)
```

---

## Remember:

- 🟢 **Green** = Server is running (keep terminal open)
- 🔴 **Red** = Error (check the error message)
- ⚠️ **Don't close terminal windows** while using the app!

