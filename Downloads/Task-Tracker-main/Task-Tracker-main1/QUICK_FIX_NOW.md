# ✅ Quick Fix - Run These Commands Now

## Step 1: Re-run Migration (to add columns to tasks table)

The migration created the `tasks` table, but the columns weren't added because the table didn't exist yet. Now that the table exists, we need to add the columns:

```powershell
cd Task-Tracker-main1\backend
npm run migrate-advanced-features
```

This will now add the missing columns (priority, category, dueDate, etc.) to the tasks table.

## Step 2: Start Server

```powershell
npm start
```

The server should now start on port 5002 (or check your .env file for the PORT setting).

## Step 3: Verify

Open in browser: http://localhost:5002/api/health

Should see: `{"status":"OK","message":"Server is running"}`

---

## If Port 5002 is Still in Use

```powershell
# Find process
netstat -ano | findstr :5002

# Kill it (replace <PID> with the number)
taskkill /PID <PID> /F

# Or kill all Node.js
taskkill /IM node.exe /F
```

---

## Note About Database Name

I noticed your database is `task_tracker` (with underscore), but the default is `tasktracker` (no underscore). Make sure your `.env` file has:

```env
DB_NAME=task_tracker
```

Or change it to match your database name.

