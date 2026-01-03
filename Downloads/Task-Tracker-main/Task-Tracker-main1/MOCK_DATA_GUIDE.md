# Mock Data Generation Guide

This guide explains how to generate mock task data for testing and demonstration purposes.

## Quick Start

### Option 1: Create User with Mock Data (Recommended)

This creates a new user and automatically generates one month of mock data:

```bash
cd backend
npm run create-user-with-data
```

This will:
- Create a user: `john.doe@example.com` / `password123`
- Generate ~90 tasks (about 3 per day) for the current month
- Mix of completed and pending tasks

**Login credentials:**
- Email: `john.doe@example.com`
- Password: `password123`

### Option 2: Generate Mock Data for Existing User

Generate mock data for a specific user ID:

```bash
cd backend
npm run generate-mock-data [USER_ID]
```

**Examples:**
```bash
# Generate for user ID 1
npm run generate-mock-data 1

# Generate for specific month (YYYY-MM-DD format)
node scripts/generateMockData.js 1 2024-01-01
```

If no user ID is provided, it will use the first available user.

## What Gets Generated

- **Time Period**: One full month (current month by default)
- **Task Count**: ~90 tasks (average 3 tasks per day)
- **Task Status**: 
  - ~70% completed tasks
  - ~30% pending tasks
- **Task Distribution**: Randomly distributed across the month
- **Task Content**: 30 different realistic task titles and descriptions

## Generated Task Examples

Tasks include titles like:
- Complete project documentation
- Review code changes
- Team meeting preparation
- Update database schema
- Write unit tests
- Fix bug in login module
- And 24 more variations...

## Viewing Mock Data

### In the Application

1. Login with the test user credentials
2. Go to **Analytics** tab to see charts and statistics
3. Go to **Weekly Checkbook** to see the Excel-like view
4. Navigate through different date ranges

### In phpMyAdmin

1. Open phpMyAdmin: `http://localhost/phpmyadmin`
2. Select `tasktracker` database
3. Click on `tasks` table
4. Click "Browse" to view all tasks
5. Use filters to search by date, status, or user

## Clearing Mock Data

To delete all tasks for a user:

**In phpMyAdmin:**
```sql
DELETE FROM tasks WHERE userId = [USER_ID];
```

**Via Script:**
You can create a simple script to clear data:
```javascript
const { Task } = require('./models');
Task.destroy({ where: { userId: 1 } });
```

## Customization

You can modify the mock data generation by editing:
- `backend/scripts/generateMockData.js` - Main generation script
- `backend/scripts/createUserWithMockData.js` - User creation with data

### Adjust Task Count

Edit `backend/scripts/generateMockData.js`:
```javascript
// Change from 3 tasks per day to 5 tasks per day
const totalTasks = daysInMonth * 5;
```

### Adjust Completion Rate

Edit `backend/scripts/generateMockData.js`:
```javascript
// Change from 30% pending to 50% pending
const isCompleted = Math.random() > 0.5;
```

### Add Custom Task Titles

Edit the `taskTitles` array in `generateMockData.js`:
```javascript
const taskTitles = [
  'Your custom task 1',
  'Your custom task 2',
  // ... add more
];
```

## Use Cases

1. **Development Testing**: Quickly populate database for testing features
2. **Demo Purposes**: Show analytics and charts with realistic data
3. **UI/UX Testing**: Test how the interface handles various data volumes
4. **Performance Testing**: Generate large datasets to test performance

## Tips

- **Multiple Users**: Run the script multiple times with different user IDs
- **Different Months**: Generate data for past months by specifying dates
- **Realistic Data**: The script generates realistic task titles and descriptions
- **Mixed Status**: Includes both completed and pending tasks for realistic analytics

## Troubleshooting

**Error: "No users found"**
- Solution: Create a user first with `npm run create-admin` or use the create-user-with-data script

**Error: "User with ID X not found"**
- Solution: Check user ID exists in phpMyAdmin or create a new user

**Error: "Duplicate entry"**
- Solution: Clear existing tasks or generate data for a different month

