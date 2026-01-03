# 📁 Project Folder Structure

## Root Directory
```
Task-Tracker-main1/
├── backend/                    # Backend Node.js/Express application
├── frontend/                   # Frontend React application
├── FEATURE_ROADMAP.md          # Feature implementation roadmap
├── IMPLEMENTATION_GUIDE.md     # Implementation guide
├── UPGRADE_SUMMARY.md          # Upgrade summary
├── QUICK_START_ADVANCED.md     # Quick start guide
├── TROUBLESHOOTING.md          # Troubleshooting guide
├── WEEKLY_CHECKBOOK_UPDATE.md  # Weekly checkbook update notes
├── REAL_DATA_VERIFICATION.md   # Real data verification checklist
├── TEMPLATES_GUIDE.md          # Templates guide
├── ADVANCED_EXERCISES_FEATURES.md  # Exercises features documentation
└── FOLDER_STRUCTURE.md         # This file
```

## Backend Structure
```
backend/
├── config/
│   └── database.js             # Database configuration (Sequelize)
├── controllers/                # Request handlers
│   ├── taskController.js      # Task CRUD operations
│   ├── subtaskController.js   # Subtask management
│   ├── timeEntryController.js # Time tracking
│   ├── habitController.js     # Habit tracking
│   ├── templateController.js  # Task templates
│   ├── categoryController.js  # Category management
│   └── authController.js      # Authentication
├── models/                     # Database models (Sequelize)
│   ├── index.js               # Model associations
│   ├── User.js                 # User model
│   ├── Task.js                 # Task model (enhanced)
│   ├── Subtask.js              # Subtask model
│   ├── TimeEntry.js            # Time entry model
│   ├── Habit.js                # Habit model
│   ├── HabitCompletion.js      # Habit completion tracking
│   ├── TaskTemplate.js         # Task template model
│   ├── Category.js             # Category model
│   └── Notification.js         # Notification model
├── routes/                     # API routes
│   ├── taskRoutes.js           # Task endpoints
│   ├── subtaskRoutes.js       # Subtask endpoints
│   ├── timeEntryRoutes.js     # Time entry endpoints
│   ├── habitRoutes.js          # Habit endpoints
│   ├── templateRoutes.js      # Template endpoints
│   ├── categoryRoutes.js       # Category endpoints
│   └── authRoutes.js           # Authentication endpoints
├── services/                   # Business logic services
│   └── automationService.js    # Automation tasks (cron jobs)
├── middleware/                 # Express middleware
│   └── auth.js                 # JWT authentication middleware
├── scripts/                    # Utility scripts
│   ├── migrateAdvancedFeatures.js  # Database migration
│   ├── seedDefaultTemplates.js     # Seed popular templates
│   ├── createAdmin.js              # Create admin user
│   ├── setupDatabase.js             # Database setup
│   └── generateMockData.js          # Mock data generator
├── server.js                   # Express server entry point
└── package.json                # Backend dependencies
```

## Frontend Structure
```
frontend/
├── public/                      # Static assets
│   └── favicon.ico
├── src/
│   ├── components/             # React components
│   │   ├── Sidebar.jsx         # Navigation sidebar
│   │   ├── UserDashboard.jsx  # Main dashboard
│   │   ├── TaskForm.jsx        # Task creation form
│   │   ├── TaskList.jsx        # Task list display
│   │   ├── TaskManagement.jsx  # Task management
│   │   ├── WeeklyCheckBook.jsx # Weekly checkbook view
│   │   ├── AnalyticsChart.jsx # Analytics dashboard
│   │   ├── CalendarView.jsx    # Calendar view
│   │   ├── FocusTimer.jsx     # Pomodoro timer
│   │   ├── Exercises.jsx      # Exercise recommendations
│   │   ├── BodyConditionCalculator.jsx  # BMI & health calculator
│   │   ├── LanguageLearning.jsx        # Language learning
│   │   ├── Profile.jsx         # User profile
│   │   ├── Settings.jsx        # Settings page
│   │   ├── Help.jsx            # Help page
│   │   └── NotificationPanel.jsx  # Notifications
│   ├── context/                # React context
│   │   └── AuthContext.jsx     # Authentication context
│   ├── services/               # API services
│   │   └── api.js              # API client functions
│   ├── utils/                   # Utility functions
│   │   └── requestNotificationPermission.js  # Browser notifications
│   ├── App.jsx                  # Main app component
│   ├── index.js                 # React entry point
│   └── index.css                # Global styles
├── package.json                 # Frontend dependencies
└── vite.config.js              # Vite configuration
```

## Key Files by Feature

### Task Management
- `backend/models/Task.js` - Task model with priorities, categories, due dates
- `backend/controllers/taskController.js` - Task operations
- `frontend/src/components/TaskForm.jsx` - Task creation
- `frontend/src/components/TaskList.jsx` - Task display
- `frontend/src/components/TaskManagement.jsx` - Task management

### Exercises & Fitness
- `frontend/src/components/Exercises.jsx` - Exercise recommendations
- `frontend/src/components/BodyConditionCalculator.jsx` - BMI calculator
- Exercise data with difficulty levels, videos, images

### Language Learning
- `frontend/src/components/LanguageLearning.jsx` - Multi-language learning
- 8 languages with basic/advanced lessons
- Daily progress tracking

### Focus Timer
- `frontend/src/components/FocusTimer.jsx` - Pomodoro timer
- Custom time settings (1-120 minutes)
- Task attachment for time tracking

### Analytics
- `frontend/src/components/AnalyticsChart.jsx` - Analytics dashboard
- `backend/controllers/taskController.js` - Analytics calculations

### Weekly Checkbook
- `frontend/src/components/WeeklyCheckBook.jsx` - Weekly task view
- Real-time data updates

## Database Tables

```
MySQL Database:
├── users                       # User accounts
├── tasks                       # Tasks (enhanced with new fields)
├── subtasks                    # Task subtasks
├── time_entries                # Time tracking entries
├── habits                      # Habit definitions
├── habit_completions           # Daily habit completions
├── task_templates              # Task templates
├── categories                  # Task categories
└── notifications               # User notifications
```

## API Endpoints Structure

```
/api/
├── /auth
│   ├── POST /register          # User registration
│   └── POST /login             # User login
├── /tasks
│   ├── GET /                   # Get all tasks
│   ├── POST /                  # Create task
│   ├── PUT /:id                # Update task
│   ├── DELETE /:id              # Delete task
│   ├── GET /today               # Get today's tasks
│   ├── GET /analytics          # Get analytics
│   └── GET /weekly-checkbook   # Get weekly checkbook
├── /subtasks
│   ├── GET /task/:taskId       # Get subtasks
│   ├── POST /                  # Create subtask
│   ├── PUT /:id                # Update subtask
│   └── DELETE /:id             # Delete subtask
├── /time-entries
│   ├── POST /start             # Start timer
│   ├── POST /stop              # Stop timer
│   ├── GET /running            # Get running timer
│   └── GET /task/:taskId       # Get time entries
├── /habits
│   ├── GET /                   # Get habits
│   ├── POST /                  # Create habit
│   ├── PUT /:id                # Update habit
│   ├── DELETE /:id             # Delete habit
│   └── POST /:id/complete      # Mark habit complete
├── /templates
│   ├── GET /                   # Get templates
│   ├── POST /                  # Create template
│   ├── PUT /:id                # Update template
│   ├── DELETE /:id             # Delete template
│   └── POST /:id/use           # Use template
└── /categories
    ├── GET /                   # Get categories
    ├── POST /                  # Create category
    ├── PUT /:id                # Update category
    └── DELETE /:id             # Delete category
```

## Component Hierarchy

```
App.jsx
└── UserDashboard.jsx
    ├── Sidebar.jsx
    ├── TaskList.jsx (tabValue: 0)
    ├── TaskManagement.jsx (tabValue: 1)
    ├── AnalyticsChart.jsx (tabValue: 2)
    ├── WeeklyCheckBook.jsx (tabValue: 3)
    ├── Profile.jsx (tabValue: 4)
    ├── Settings.jsx (tabValue: 5)
    ├── CalendarView.jsx (tabValue: 6)
    ├── FocusTimer.jsx (tabValue: 7)
    ├── Exercises.jsx (tabValue: 14)
    ├── BodyConditionCalculator.jsx (tabValue: 15)
    ├── LanguageLearning.jsx (tabValue: 16)
    └── NotificationPanel.jsx
```

## Configuration Files

```
Backend:
├── .env                        # Environment variables
│   ├── DB_HOST
│   ├── DB_USER
│   ├── DB_PASSWORD
│   ├── DB_NAME
│   ├── JWT_SECRET
│   └── PORT
└── package.json                # Dependencies & scripts

Frontend:
├── .env                        # Environment variables
│   └── VITE_API_URL
├── package.json                # Dependencies & scripts
└── vite.config.js             # Vite build config
```

## Scripts Available

### Backend Scripts:
```bash
npm start                      # Start server
npm run dev                    # Development mode (nodemon)
npm run migrate-advanced-features  # Run database migration
npm run seed-templates         # Seed popular templates
npm run create-admin           # Create admin user
npm run setup-db               # Setup database
```

### Frontend Scripts:
```bash
npm run dev                    # Development server
npm run build                  # Production build
npm run preview                # Preview production build
```

## Data Flow

```
User Action
    ↓
Frontend Component
    ↓
API Service (api.js)
    ↓
Backend Route
    ↓
Controller
    ↓
Model (Sequelize)
    ↓
MySQL Database
    ↓
Response → Frontend Update
```

## Key Features by Component

### Exercises.jsx
- Day-wise exercise recommendations
- Difficulty levels (Easy/Medium/Hard)
- Video tutorials (YouTube embeds)
- Exercise images (Unsplash)
- Body part focus per day

### BodyConditionCalculator.jsx
- BMI calculation
- Healthy weight range
- BMR & TDEE calculation
- Personalized exercise suggestions
- Activity level tracking

### LanguageLearning.jsx
- 8 languages available
- Basic & Advanced levels
- Daily lesson tracking
- Streak counter
- Open source resource links
- Progress tracking

### FocusTimer.jsx
- Custom time (1-120 minutes)
- Task attachment
- Session tracking
- Break reminders

### WeeklyCheckBook.jsx
- Weekly task view
- Real-time updates
- Task management

## File Naming Conventions

- **Components**: PascalCase (e.g., `TaskForm.jsx`)
- **Utilities**: camelCase (e.g., `api.js`)
- **Models**: PascalCase (e.g., `Task.js`)
- **Controllers**: camelCase (e.g., `taskController.js`)
- **Routes**: camelCase (e.g., `taskRoutes.js`)

## Dependencies

### Backend:
- express - Web framework
- sequelize - ORM
- mysql2 - MySQL driver
- jsonwebtoken - JWT authentication
- bcryptjs - Password hashing
- node-cron - Scheduled tasks
- dotenv - Environment variables

### Frontend:
- react - UI library
- react-router-dom - Routing
- @mui/material - Material-UI components
- @mui/icons-material - Material icons
- date-fns - Date utilities
- axios - HTTP client

