# Quick Setup Guide

## Troubleshooting Login Issues

If you're getting a 500 error on login, check the following:

### 1. Ensure MySQL/MariaDB is Running

Make sure MySQL or MariaDB is installed and running:

**Windows (XAMPP/WAMP):**
- Open XAMPP/WAMP Control Panel
- Start Apache and MySQL services
- Open phpMyAdmin at `http://localhost/phpmyadmin`

**Mac/Linux:**
```bash
# Check if MySQL is running
sudo systemctl status mysql
# or
sudo systemctl status mariadb

# Start MySQL if not running
sudo systemctl start mysql
```

### 2. Create Database

Open phpMyAdmin (`http://localhost/phpmyadmin`) and:
1. Click "New" in the left sidebar
2. Database name: `tasktracker`
3. Collation: `utf8mb4_unicode_ci`
4. Click "Create"

Or run SQL:
```sql
CREATE DATABASE tasktracker CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 3. Check MySQL Connection

Verify your MySQL connection in `backend/.env`:

```env
DB_HOST=localhost
DB_PORT=3306
DB_NAME=tasktracker
DB_USER=root
DB_PASSWORD=your_password
```

### 3. Create Admin User

Before logging in, you need to create an admin user:

```bash
cd backend
npm run create-admin
```

This creates:
- Email: `admin@example.com`
- Password: `admin123`

### 4. Setup Database Tables

Before starting the server, run:
```bash
cd backend
npm run setup-db
```

This will create all necessary tables in your MySQL database.

### 5. Check Backend Server Logs

When you start the backend server, you should see:
```
MySQL connection has been established successfully.
Database tables synced
Daily reminder scheduler started
Server is running on port 5000
```

If you see "Unable to connect to MySQL database", check:
- MySQL/MariaDB is running
- Database `tasktracker` exists
- Connection credentials in `.env` are correct
- User has permissions to access the database

### 5. Verify Backend is Running

Test the health endpoint:
```bash
curl http://localhost:5000/api/health
```

Should return: `{"status":"OK","message":"Server is running"}`

### 6. Common Issues

**Issue: "Unable to connect to MySQL database"**
- Solution: 
  - Ensure MySQL/MariaDB is running
  - Check database exists in phpMyAdmin
  - Verify credentials in `.env` file
  - Check if user has permissions

**Issue: "Access denied for user"**
- Solution: 
  - Check DB_USER and DB_PASSWORD in `.env`
  - In phpMyAdmin, go to User Accounts and check permissions
  - Default XAMPP user is `root` with no password

**Issue: "Table doesn't exist"**
- Solution: Run `npm run setup-db` to create tables

**Issue: "Invalid credentials"**
- Solution: Make sure you created the admin user with `npm run create-admin`

**Issue: "Validation error"**
- Solution: Ensure email format is correct (e.g., user@example.com)

**Issue: CORS errors**
- Solution: Ensure backend allows requests from frontend origin (check server.js cors settings)

## Testing the Setup

1. Start MySQL/MariaDB (XAMPP/WAMP or service)
2. Create database `tasktracker` in phpMyAdmin
3. Install backend dependencies: `cd backend && npm install`
4. Setup database tables: `npm run setup-db`
5. Create admin user: `npm run create-admin`
6. Start backend: `npm run dev`
7. Install frontend dependencies: `cd frontend && npm install`
8. Start frontend: `npm run dev`
9. Open browser to `http://localhost:3000`
10. Login with: `admin@example.com` / `admin123`

