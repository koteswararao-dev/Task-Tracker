# Quick Start Guide - Fix Connection Errors

## ❌ Error: `ERR_CONNECTION_REFUSED`

This means the **backend server is not running**. Follow these steps:

## Step-by-Step Setup

### 1. Start MySQL/MariaDB

**Windows (XAMPP/WAMP):**
- Open XAMPP/WAMP Control Panel
- Click **"Start"** next to **MySQL**
- Wait until it shows green "Running"

**Verify:** Open `http://localhost/phpmyadmin` in your browser

### 2. Create Database (if not done)

1. Open phpMyAdmin: `http://localhost/phpmyadmin`
2. Click **"New"** in left sidebar
3. Database name: `tasktracker`
4. Click **"Create"**

### 3. Configure Backend

Open terminal/command prompt:

```bash
cd backend
```

Check if `.env` file exists. If not, create it:

**Windows:**
```bash
copy .env.example .env
```

**Mac/Linux:**
```bash
cp .env.example .env
```

Edit `.env` file with these settings:
```env
PORT=5000

DB_HOST=localhost
DB_PORT=3306
DB_NAME=tasktracker
DB_USER=root
DB_PASSWORD=

JWT_SECRET=your_secret_key_here
SYNC_DB=true

EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_password
FRONTEND_URL=http://localhost:3000
```

**Important:** 
- If your MySQL has a password, set `DB_PASSWORD=your_password`
- Otherwise leave it empty: `DB_PASSWORD=`

### 4. Install Dependencies (if not done)

```bash
cd backend
npm install
```

### 5. Setup Database Tables

```bash
npm run setup-db
```

Expected output:
```
Setting up database...
Database tables created/verified successfully!
```

### 6. Create Admin User

```bash
npm run create-admin
```

Expected output:
```
Connected to MySQL database
Admin user created successfully!
Email: admin@example.com
Password: admin123
```

### 7. 🚀 START THE BACKEND SERVER

**This is the most important step!**

```bash
npm run dev
```

**You should see:**
```
Connected to MySQL database
MySQL connection has been established successfully.
Database tables synced
Daily reminder scheduler started
Server is running on port 5000
```

**✅ Keep this terminal window open!** The server must stay running.

### 8. Start Frontend (in a NEW terminal)

Open a **new terminal/command prompt window**:

```bash
cd frontend
npm install
npm run dev
```

**You should see:**
```
VITE v4.x.x  ready in xxx ms

➜  Local:   http://localhost:3000/
```

### 9. Test the Connection

1. Open browser: `http://localhost:3000`
2. You should see the login page
3. Login with:
   - Email: `admin@example.com`
   - Password: `admin123`

## ✅ Verify Backend is Running

**Test in browser:**
- Open: `http://localhost:5000/api/health`
- Should show: `{"status":"OK","message":"Server is running"}`

**Test in terminal:**
```bash
curl http://localhost:5000/api/health
```

## Common Issues

### ❌ "Cannot connect to MySQL database"

**Solutions:**
1. Make sure MySQL is running in XAMPP/WAMP
2. Check `.env` file has correct database name: `DB_NAME=tasktracker`
3. Verify database exists in phpMyAdmin
4. Check `DB_USER` and `DB_PASSWORD` are correct

### ❌ "Port 5000 already in use"

**Solution:**
Change port in `backend/.env`:
```env
PORT=5001
```

Then update `frontend/.env`:
```env
VITE_API_URL=http://localhost:5001/api
```

### ❌ "Table doesn't exist"

**Solution:**
Run database setup again:
```bash
cd backend
npm run setup-db
```

### ❌ Server starts but crashes immediately

**Check:**
1. MySQL is running
2. Database `tasktracker` exists
3. `.env` file has correct settings
4. Check terminal for error messages

## Important Notes

1. **Two Terminal Windows Required:**
   - Terminal 1: Backend server (must stay running)
   - Terminal 2: Frontend (must stay running)

2. **Order of Startup:**
   - MySQL → Database → Backend → Frontend

3. **Don't close the backend terminal** - The server stops if you close it!

## Quick Checklist

- [ ] MySQL/MariaDB is running
- [ ] Database `tasktracker` created in phpMyAdmin
- [ ] `.env` file configured in `backend/` folder
- [ ] Dependencies installed (`npm install` in backend)
- [ ] Database tables created (`npm run setup-db`)
- [ ] Admin user created (`npm run create-admin`)
- [ ] Backend server running (`npm run dev` in backend)
- [ ] Frontend server running (`npm run dev` in frontend)
- [ ] Both terminal windows stay open

## Need Help?

1. Check the backend terminal for error messages
2. Verify MySQL is running
3. Test `http://localhost:5000/api/health` in browser
4. Check `backend/.env` file exists and has correct values

