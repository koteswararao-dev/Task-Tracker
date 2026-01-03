# 🚀 Quick Fix Guide

## Common Issues & Solutions

### Issue 1: Port 5001 Already in Use (EADDRINUSE)

**Error:**
```
Error: listen EADDRINUSE: address already in use :::5001
```

**Solution - PowerShell Commands:**

```powershell
# Find process using port 5001
netstat -ano | findstr :5001

# Kill the process (replace PID with the number from above)
taskkill /PID <PID> /F

# Or kill all Node.js processes
taskkill /IM node.exe /F
```

**Alternative - Find and Kill in One Command:**
```powershell
# Find and kill process on port 5001
$port = 5001
$process = Get-NetTCPConnection -LocalPort $port -ErrorAction SilentlyContinue
if ($process) {
    $pid = $process.OwningProcess
    Stop-Process -Id $pid -Force
    Write-Host "✅ Killed process $pid on port $port"
} else {
    Write-Host "ℹ️  No process found on port $port"
}
```

---

### Issue 2: Database Doesn't Exist

**Error:**
```
❌ Unable to connect to MySQL database: Unknown database 'task_tracker'
```

**Solution:**

1. **Create the database:**
   ```powershell
   cd backend
   npm run create-db
   ```

2. **Run migrations:**
   ```powershell
   npm run migrate-advanced-features
   ```

3. **Optional - Seed default templates:**
   ```powershell
   npm run seed-templates
   ```

4. **Optional - Create admin user:**
   ```powershell
   npm run create-admin
   ```

---

### Complete Setup Process

**Step 1: Kill any running server**
```powershell
# Kill Node.js processes
taskkill /IM node.exe /F
```

**Step 2: Ensure MySQL is running**
- Open XAMPP/WAMP Control Panel
- Start MySQL service
- Verify it's running (green indicator)

**Step 3: Create database**
```powershell
cd Task-Tracker-main1\backend
npm run create-db
```

**Step 4: Run migrations**
```powershell
npm run migrate-advanced-features
```

**Step 5: Start the server**
```powershell
npm start
# or for development with auto-reload:
npm run dev
```

---

### Check Database Configuration

**Create/Edit `.env` file in `backend/` folder:**

```env
# Database Configuration
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=tasktracker

# Server Configuration
PORT=5001
NODE_ENV=development

# JWT Secret (generate a random string)
JWT_SECRET=your-secret-key-here

# Optional: Sync database on startup
SYNC_DB=false
```

**Note:** 
- If your MySQL password is not empty, set `DB_PASSWORD=yourpassword`
- If your database name is different, set `DB_NAME=your_database_name`
- Default database name is `tasktracker` (not `task_tracker`)

---

### Verify Database Connection

**Test MySQL connection:**
```powershell
# In MySQL command line or phpMyAdmin SQL tab
mysql -u root -p

# Then run:
SHOW DATABASES;
USE tasktracker;
SHOW TABLES;
```

**Or use phpMyAdmin:**
1. Open http://localhost/phpmyadmin
2. Check if `tasktracker` database exists
3. If not, create it manually or run `npm run create-db`

---

### Troubleshooting Checklist

- [ ] MySQL/MariaDB is running (XAMPP/WAMP)
- [ ] Database `tasktracker` exists
- [ ] `.env` file exists in `backend/` folder
- [ ] `.env` has correct DB_USER and DB_PASSWORD
- [ ] Port 5001 is not in use (kill existing process)
- [ ] Node.js dependencies installed (`npm install`)
- [ ] Migrations have been run

---

### Quick Commands Reference

```powershell
# Navigate to backend
cd Task-Tracker-main1\backend

# Install dependencies
npm install

# Create database
npm run create-db

# Run migrations
npm run migrate-advanced-features

# Seed templates (optional)
npm run seed-templates

# Create admin user (optional)
npm run create-admin

# Start server
npm start

# Development mode (auto-reload)
npm run dev

# Kill Node.js processes
taskkill /IM node.exe /F
```

---

### Still Having Issues?

1. **Check MySQL is running:**
   ```powershell
   # Test MySQL connection
   mysql -u root -p -e "SELECT 1"
   ```

2. **Check port availability:**
   ```powershell
   netstat -ano | findstr :5001
   ```

3. **Check Node.js version:**
   ```powershell
   node --version
   ```

4. **Clear npm cache (if needed):**
   ```powershell
   npm cache clean --force
   ```

5. **Reinstall dependencies:**
   ```powershell
   rm -r node_modules
   npm install
   ```

---

## Success Indicators

✅ **Server running successfully:**
```
✅ Server is running successfully!
📍 Backend API: http://localhost:5001
📍 Health Check: http://localhost:5001/api/health
```

✅ **Database connected:**
```
✅ MySQL connection has been established successfully.
```

✅ **Migrations complete:**
```
✅ Migration completed successfully!
```

