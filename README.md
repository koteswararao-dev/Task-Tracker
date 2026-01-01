# Task Tracker Application

A full-stack web application for tracking daily tasks with Admin and User roles. Features include task creation, reminders, analytics, and notifications.

## Features

### Admin Panel
- Create user accounts (one-time registration per user)
- View list of all users
- View user analytics (daily, weekly, monthly, or overall performance)

### User Panel
- Create daily tasks
- View today's tasks dashboard
- Daily reminder notifications at 11:30 PM (email + in-app)
- Analytics dashboard with charts and graphs
- Weekly task overview (Excel-like checkbook view)
- Export tasks to Excel
- In-app notifications

## Tech Stack

### Backend
- Node.js + Express
- MySQL/MariaDB with Sequelize ORM (compatible with phpMyAdmin)
- JWT Authentication
- Node-cron for scheduled reminders
- Nodemailer for email notifications

### Frontend
- React.js with Vite
- React Router for navigation
- Material-UI for components
- Recharts for analytics charts
- Axios for API calls
- XLSX for Excel export

## Installation

### Prerequisites
- Node.js (v16 or higher)
- MySQL or MariaDB (with phpMyAdmin)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```env
PORT=5000

# MySQL Database Configuration
DB_HOST=localhost
DB_PORT=3306
DB_NAME=tasktracker
DB_USER=root
DB_PASSWORD=your_mysql_password

# JWT Secret
JWT_SECRET=your_jwt_secret_key_here

# Email Configuration (for notifications)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password_here

# Frontend URL
FRONTEND_URL=http://localhost:3000

# Sync database (set to true to auto-create tables)
SYNC_DB=true
```

4. Create MySQL database:
   - Open phpMyAdmin (usually at `http://localhost/phpmyadmin`)
   - Create a new database named `tasktracker`
   - Or run: `CREATE DATABASE tasktracker;` in MySQL

5. Setup database tables:
```bash
npm run setup-db
```

4. Start the backend server:
```bash
npm run dev
```

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the frontend directory (optional):
```env
VITE_API_URL=http://localhost:5000/api
```

4. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## Email Configuration (Gmail)

To enable email notifications:

1. Enable 2-Step Verification on your Google account
2. Generate an App Password:
   - Go to Google Account settings
   - Security → 2-Step Verification → App passwords
   - Generate a password for "Mail"
3. Use this app password in the `EMAIL_PASS` environment variable

## Creating the First Admin User

After setting up the database, create the first admin user using the provided script:

```bash
cd backend
npm run create-admin
```

This will create an admin user with:
- Email: `admin@example.com`
- Password: `admin123`

**Important**: Change the password after first login for security.

Alternatively, you can create an admin user manually in phpMyAdmin by inserting into the `users` table, but make sure to hash the password with bcrypt first.

## Usage

1. **Login**: Use admin credentials to log in
2. **Admin Dashboard**: 
   - Create new users
   - View all users
   - Click "View Analytics" to see user performance
3. **User Dashboard**:
   - Create tasks
   - View today's tasks
   - Check analytics
   - Use weekly checkbook to track tasks
   - Export tasks to Excel

## API Endpoints

### Authentication
- `POST /api/users/login` - Login

### Admin Routes (requires admin role)
- `POST /api/users/create` - Create user
- `GET /api/users/all` - Get all users
- `GET /api/users/:userId/analytics?period={daily|weekly|monthly|overall}` - Get user analytics

### Task Routes (requires authentication)
- `POST /api/tasks` - Create task
- `GET /api/tasks` - Get tasks (with optional query params: date, status)
- `GET /api/tasks/today` - Get today's tasks
- `GET /api/tasks/analytics?period={daily|weekly|monthly|overall}` - Get analytics
- `GET /api/tasks/weekly-checkbook?weekStart={date}` - Get weekly checkbook
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

### Notification Routes (requires authentication)
- `GET /api/notifications` - Get notifications
- `GET /api/notifications/unread-count` - Get unread count
- `PUT /api/notifications/:id/read` - Mark as read
- `PUT /api/notifications/read-all` - Mark all as read

## Scheduled Reminders

The application sends daily reminders at 11:30 PM for pending tasks:
- Email notification via Nodemailer
- In-app notification (stored in database)

## Deployment

### Backend Deployment
1. Set environment variables on your hosting platform (Heroku, Render, AWS, etc.)
2. Ensure MySQL/MariaDB database is configured (can use cloud providers like AWS RDS, Google Cloud SQL, or managed MySQL)
3. Update `SYNC_DB=false` in production (use migrations instead)
4. Deploy the backend

### Frontend Deployment
1. Build the frontend: `npm run build`
2. Deploy to Vercel, Netlify, or any static hosting
3. Update `VITE_API_URL` to point to your deployed backend

## Project Structure

```
TASK/
├── backend/
│   ├── config/
│   │   └── email.js
│   ├── controllers/
│   │   ├── notificationController.js
│   │   ├── taskController.js
│   │   └── userController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── Notification.js
│   │   ├── Task.js
│   │   └── User.js
│   ├── routes/
│   │   ├── notificationRoutes.js
│   │   ├── taskRoutes.js
│   │   └── userRoutes.js
│   ├── services/
│   │   └── scheduler.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── AnalyticsChart.jsx
│   │   │   ├── NotificationPanel.jsx
│   │   │   ├── TaskForm.jsx
│   │   │   ├── TaskList.jsx
│   │   │   ├── UserAnalytics.jsx
│   │   │   ├── UserDashboard.jsx
│   │   │   ├── UserList.jsx
│   │   │   └── WeeklyCheckBook.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   └── Login.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── utils/
│   │   │   └── requestNotificationPermission.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
└── README.md
```

## License

MIT

