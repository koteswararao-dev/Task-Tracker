# 🔧 Fix Migration and Port Issues

## Issues Found

1. **Migration Error**: `ER_FK_CANNOT_OPEN_PARENT` - `tasks` table doesn't exist when creating `subtasks`
2. **Port Conflict**: Port 5002 is already in use

## Solutions

### Step 1: Kill Process on Port 5002

```powershell
# Find process using port 5002
netstat -ano | findstr :5002

# Kill the process (replace <PID> with the number from above)
taskkill /PID <PID> /F

# Or kill all Node.js processes
taskkill /IM node.exe /F
```

### Step 2: Ensure Base Tables Exist First

**Option A: Use setup-db (Recommended)**
```powershell
cd Task-Tracker-main1\backend
npm run setup-db
```

This will create all base tables (users, tasks, notifications) using Sequelize.

**Option B: Create tasks table manually**
If setup-db doesn't work, the migration script now checks for `tasks` table and creates it if missing.

### Step 3: Run Migration

```powershell
cd Task-Tracker-main1\backend
npm run migrate-advanced-features
```

### Step 4: Start Server

```powershell
npm start
```

---

## Complete Setup Sequence

```powershell
# 1. Kill any running processes
taskkill /IM node.exe /F

# 2. Create database (if not exists)
npm run create-db

# 3. Create base tables
npm run setup-db

# 4. Run advanced features migration
npm run migrate-advanced-features

# 5. (Optional) Seed templates
npm run seed-templates

# 6. (Optional) Create admin user
npm run create-admin

# 7. Start server
npm start
```

---

## What Was Fixed

1. **Migration Script**: Now checks if `tasks` table exists before creating `subtasks`
2. **Error Handling**: Better error messages if referenced tables don't exist
3. **Auto-Create**: If `tasks` table is missing, it will be created automatically

---

## Troubleshooting

### Error: "Failed to open the referenced table 'tasks'"

**Solution:**
```powershell
# Run setup-db first to create base tables
npm run setup-db

# Then run migration
npm run migrate-advanced-features
```

### Error: Port already in use

**Solution:**
```powershell
# Find and kill the process
netstat -ano | findstr :5002
taskkill /PID <PID> /F

# Or change port in .env file
# PORT=5003
```

### Error: Database doesn't exist

**Solution:**
```powershell
npm run create-db
```

---

## Verify Setup

1. **Check tables exist:**
   ```sql
   -- In phpMyAdmin or MySQL client
   USE tasktracker;
   SHOW TABLES;
   ```

2. **Should see:**
   - users
   - tasks
   - subtasks
   - time_entries
   - habits
   - habit_completions
   - task_templates
   - categories
   - notifications
   - recurring_task_templates

3. **Test server:**
   ```powershell
   # Should return: {"status":"OK","message":"Server is running"}
   Invoke-WebRequest -Uri http://localhost:5001/api/health
   ```

