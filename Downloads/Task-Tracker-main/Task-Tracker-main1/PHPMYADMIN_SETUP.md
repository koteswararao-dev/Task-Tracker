# phpMyAdmin Setup Guide

This guide will help you set up the Task Tracker application with phpMyAdmin (MySQL/MariaDB).

## Prerequisites

- XAMPP, WAMP, or LAMP installed (includes Apache, MySQL, and phpMyAdmin)
- Node.js (v16 or higher)
- npm or yarn

## Step-by-Step Setup

### 1. Start MySQL Server

**Using XAMPP:**
- Open XAMPP Control Panel
- Click "Start" next to Apache and MySQL
- Both should show green "Running" status

**Using WAMP:**
- Open WAMP Server
- Click the WAMP icon in system tray
- Ensure Apache and MySQL services are running (icon should be green)

### 2. Access phpMyAdmin

Open your browser and go to:
- XAMPP: `http://localhost/phpmyadmin`
- WAMP: `http://localhost/phpmyadmin`

Default credentials:
- Username: `root`
- Password: (usually empty/blank)

### 3. Create Database

1. In phpMyAdmin, click **"New"** in the left sidebar
2. Database name: `tasktracker`
3. Collation: Select `utf8mb4_unicode_ci` (recommended)
4. Click **"Create"**

Alternatively, run this SQL in phpMyAdmin SQL tab:
```sql
CREATE DATABASE tasktracker CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 4. Configure Backend

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (copy from `.env.example`):
```bash
# On Windows
copy .env.example .env

# On Mac/Linux
cp .env.example .env
```

4. Edit `.env` file with your MySQL credentials:
```env
PORT=5000

# MySQL Database Configuration
DB_HOST=localhost
DB_PORT=3306
DB_NAME=tasktracker
DB_USER=root
DB_PASSWORD=

# If you set a MySQL root password, enter it above
# DB_PASSWORD=your_password

JWT_SECRET=your_jwt_secret_key_here
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password_here
FRONTEND_URL=http://localhost:3000
SYNC_DB=true
```

**Note:** If your MySQL root user has a password, update `DB_PASSWORD` in the `.env` file.

### 5. Create Database Tables

Run the setup script to create all necessary tables:
```bash
npm run setup-db
```

You should see:
```
Setting up database...
Database tables created/verified successfully!
```

**Verify in phpMyAdmin:**
- Refresh phpMyAdmin
- Select `tasktracker` database
- You should see 3 tables: `users`, `tasks`, `notifications`

### 6. Create Admin User

Create the first admin user:
```bash
npm run create-admin
```

You should see:
```
Connected to MySQL database
Admin user created successfully!
Email: admin@example.com
Password: admin123
```

### 7. Start Backend Server

```bash
npm run dev
```

You should see:
```
MySQL connection has been established successfully.
Database tables synced
Daily reminder scheduler started
Server is running on port 5000
```

### 8. Start Frontend

Open a new terminal:
```bash
cd frontend
npm install
npm run dev
```

Frontend will run on `http://localhost:3000`

### 9. Login

1. Open browser: `http://localhost:3000`
2. Login with:
   - Email: `admin@example.com`
   - Password: `admin123`

## Troubleshooting

### Issue: "Access denied for user 'root'@'localhost'"

**Solution:**
- Check if MySQL root password is set
- Update `DB_PASSWORD` in `.env` file
- Or reset MySQL root password in phpMyAdmin

### Issue: "Database 'tasktracker' doesn't exist"

**Solution:**
- Make sure you created the database in phpMyAdmin
- Check database name in `.env` matches exactly

### Issue: "Table doesn't exist"

**Solution:**
- Run `npm run setup-db` to create tables
- Check `SYNC_DB=true` in `.env` file

### Issue: MySQL service won't start

**Solution:**
- Check if port 3306 is already in use
- Stop other MySQL instances
- Check XAMPP/WAMP error logs

### Issue: Can't connect to phpMyAdmin

**Solution:**
- Ensure Apache is running (required for phpMyAdmin)
- Try `http://127.0.0.1/phpmyadmin` instead
- Check firewall settings

## Managing Database in phpMyAdmin

### View Data
- Select `tasktracker` database
- Click on any table (`users`, `tasks`, `notifications`)
- Click "Browse" to view records

### Manual Admin Creation (Alternative)
If the script doesn't work, you can create admin manually:

1. Go to `users` table in phpMyAdmin
2. Click "Insert" tab
3. Fill in:
   - `name`: Admin
   - `email`: admin@example.com
   - `password`: (You need to hash this with bcrypt - use the script instead!)
   - `role`: admin
4. Click "Go"

**Note:** Password must be hashed with bcrypt. It's easier to use `npm run create-admin` script.

### Export/Import Database
- **Export**: Select database → Click "Export" → Choose format → Go
- **Import**: Select database → Click "Import" → Choose file → Go

## Production Notes

For production:
1. Change `SYNC_DB=false` in `.env`
2. Use database migrations instead of sync
3. Set strong `JWT_SECRET`
4. Use a dedicated database user (not root)
5. Set secure MySQL password
6. Enable SSL for database connections

