# Troubleshooting Guide - 500 Internal Server Errors

## Problem: 500 Internal Server Error on API Endpoints

If you're seeing 500 errors on endpoints like `/api/tasks/today`, `/api/tasks`, etc., this is likely because:

1. **Database columns don't exist yet** - The migration hasn't been run
2. **Database tables don't exist** - New tables (subtasks, time_entries) haven't been created
3. **Model associations failing** - Subtask model might not be properly loaded

## Solution 1: Run Database Migration (RECOMMENDED)

The easiest fix is to run the migration script to add all new columns and tables:

```bash
cd backend
npm run migrate-advanced-features
```

This will:
- Add new columns to the `tasks` table (priority, category, dueDate, etc.)
- Create `subtasks`, `time_entries`, and `recurring_task_templates` tables
- Set up proper indexes

## Solution 2: Use Sequelize Sync (Alternative)

If migration fails, you can use Sequelize's sync feature:

1. Make sure `SYNC_DB=true` in your `.env` file
2. Restart the backend server
3. Sequelize will automatically create missing tables

**Note**: This only creates tables, not new columns. You'll still need to run the migration for new columns.

## Solution 3: Manual Database Update

If both above fail, you can manually add columns:

```sql
-- Add new columns to tasks table
ALTER TABLE tasks 
  ADD COLUMN priority ENUM('low', 'medium', 'high', 'urgent') DEFAULT 'medium',
  ADD COLUMN category VARCHAR(255) DEFAULT 'General',
  ADD COLUMN dueDate DATETIME NULL,
  ADD COLUMN estimatedTime INT NULL,
  ADD COLUMN actualTime INT DEFAULT 0,
  ADD COLUMN recurringPattern ENUM('daily', 'weekly', 'monthly', 'custom') NULL,
  ADD COLUMN recurringConfig JSON NULL;
```

## Solution 4: Temporary Workaround (Code Already Updated)

The code has been updated to handle missing columns gracefully. The API should now work even without the migration, but with limited functionality:

- Tasks will work without priority/category fields
- Subtasks won't be available until table is created
- Time tracking won't work until table is created
- Analytics will work but without new metrics

## Verification Steps

1. **Check Backend Logs**: Look for specific error messages
   ```bash
   # In backend terminal, you should see error details
   ```

2. **Check Database Connection**: Verify MySQL is running
   ```bash
   # Check if you can connect to MySQL
   mysql -u root -p
   ```

3. **Verify Tables Exist**: Check in phpMyAdmin or MySQL
   ```sql
   SHOW TABLES;
   DESCRIBE tasks;
   ```

4. **Test API Directly**: Use curl or Postman
   ```bash
   curl http://localhost:5000/api/health
   ```

## Common Error Messages

### "Column 'priority' doesn't exist"
- **Fix**: Run migration script
- **Workaround**: Code now handles this gracefully

### "Table 'subtasks' doesn't exist"
- **Fix**: Run migration script
- **Workaround**: Subtasks won't be included in responses

### "Cannot find module './Subtask'"
- **Fix**: Check if `backend/models/Subtask.js` exists
- **Workaround**: Code now handles missing Subtask model

### "Association not found"
- **Fix**: Restart backend server after migration
- **Workaround**: Code now skips associations if they fail

## After Migration

Once migration is complete:

1. **Restart Backend Server**: 
   ```bash
   # Stop server (Ctrl+C) and restart
   npm run dev
   ```

2. **Clear Browser Cache**: Hard refresh (Ctrl+Shift+R)

3. **Test Endpoints**: 
   - `/api/tasks/today` should work
   - `/api/tasks` should work
   - `/api/tasks/analytics` should work

## Still Having Issues?

1. **Check Server Logs**: Look for detailed error messages
2. **Verify .env File**: Ensure database credentials are correct
3. **Check MySQL Version**: Ensure you're using MySQL 5.7+ or MariaDB 10.2+
4. **Review Migration Script**: Check `backend/scripts/migrateAdvancedFeatures.js` for syntax errors

## Quick Test

Test if the basic endpoint works:

```bash
curl http://localhost:5000/api/health
```

Should return: `{"status":"OK","message":"Server is running"}`

If this fails, the issue is with server startup, not the migration.

