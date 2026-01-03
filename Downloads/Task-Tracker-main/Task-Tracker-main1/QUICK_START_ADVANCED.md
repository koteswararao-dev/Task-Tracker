# Quick Start Guide - Advanced Features

## 🚀 Getting Started with Advanced Features

### Step 1: Run Database Migration

First, update your database schema to support the new features:

```bash
cd backend
npm run migrate-advanced-features
```

This will:
- Add new columns to the `tasks` table (priority, category, dueDate, etc.)
- Create `subtasks`, `time_entries`, and `recurring_task_templates` tables
- Set up proper indexes for performance

**Note**: If you see "Column already exists" errors, that's okay - it means the migration has already been run.

### Step 2: Start the Backend

```bash
cd backend
npm run dev
```

The server will automatically:
- Start automation services (overdue task mover, recurring task creator, reminders)
- Sync database models
- Start on port 5000 (or your configured port)

### Step 3: Start the Frontend

```bash
cd frontend
npm run dev
```

The frontend will start on port 3000 (or your configured port).

## 🎯 Using New Features

### Creating Tasks with Priorities

1. Go to "Create Task"
2. Fill in the task details
3. Select a **Priority** (Low, Medium, High, Urgent)
4. Enter a **Category** (e.g., "Work", "Personal", "Health")
5. Optionally set a **Due Date** and **Estimated Time**
6. Click "Create Task"

### Viewing Tasks

Tasks are now displayed with:
- **Priority badges** (color-coded)
- **Category chips**
- **Overdue indicators** (red badge for overdue tasks)

Tasks are automatically sorted by priority (Urgent → High → Medium → Low).

### Time Tracking

**Coming Soon**: Time tracking UI components will be added. For now, you can use the API:

```javascript
// Start timer
POST /api/time-entries/task/:taskId/start

// Stop timer
POST /api/time-entries/task/:taskId/stop

// Get running timer
GET /api/time-entries/task/:taskId/running
```

### Subtasks

**Coming Soon**: Subtask UI components will be added. For now, you can use the API:

```javascript
// Create subtask
POST /api/subtasks/task/:taskId
Body: { title: "Subtask title", description: "Optional", order: 0 }

// Get subtasks
GET /api/subtasks/task/:taskId

// Update subtask
PUT /api/subtasks/:id
Body: { status: "completed" }

// Get progress
GET /api/subtasks/task/:taskId/progress
```

### Analytics

View enhanced analytics with:
- Category breakdowns
- Priority distributions
- Productivity heatmaps
- Burnout detection

Access via: `/api/tasks/analytics?period=daily|weekly|monthly|overall`

## 🤖 Automation Features

The following automations run automatically:

1. **Overdue Task Mover** (Daily at midnight)
   - Moves overdue pending tasks to today

2. **Recurring Task Creator** (Daily at 1 AM)
   - Creates tasks from recurring templates

3. **Smart Reminders** (Every 6 hours)
   - Sends notifications for upcoming deadlines

4. **Auto-Create Next Recurring Task** (On task completion)
   - Automatically creates the next instance when a recurring task is completed

## 📊 Example API Calls

### Create Task with All Features

```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Complete project",
    "description": "Finish the documentation",
    "date": "2026-01-15T00:00:00Z",
    "priority": "high",
    "category": "Work",
    "dueDate": "2026-01-20T00:00:00Z",
    "estimatedTime": 120
  }'
```

### Start Time Tracking

```bash
curl -X POST http://localhost:5000/api/time-entries/task/1/start \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Create Subtask

```bash
curl -X POST http://localhost:5000/api/subtasks/task/1 \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Write introduction",
    "description": "Write the project introduction",
    "order": 0
  }'
```

## 🔍 Troubleshooting

### Migration Fails

If the migration script fails:
1. Check MySQL is running
2. Verify database connection in `.env`
3. Ensure you have proper permissions
4. Check if tables already exist

### Automation Not Working

If automation services aren't running:
1. Check server logs for errors
2. Verify cron jobs are enabled
3. Ensure server is running continuously
4. Check `scheduleAutomationTasks()` is called in `server.js`

### Frontend Not Showing New Fields

If new fields don't appear:
1. Clear browser cache
2. Restart frontend server
3. Check browser console for errors
4. Verify API is returning new fields

## 📚 Documentation

- **Full Guide**: See `IMPLEMENTATION_GUIDE.md`
- **Feature Roadmap**: See `FEATURE_ROADMAP.md`
- **Upgrade Summary**: See `UPGRADE_SUMMARY.md`

## ✅ Verification Checklist

After setup, verify:

- [ ] Database migration completed successfully
- [ ] Backend server starts without errors
- [ ] Frontend displays priority and category fields
- [ ] Tasks can be created with new fields
- [ ] Task list shows priority badges and categories
- [ ] Analytics endpoint returns new metrics
- [ ] Automation services are scheduled (check server logs)

## 🎉 You're Ready!

Your Task Tracker is now upgraded with advanced features. Start creating tasks with priorities and categories, and explore the enhanced analytics!

For detailed information, refer to the `IMPLEMENTATION_GUIDE.md` file.

