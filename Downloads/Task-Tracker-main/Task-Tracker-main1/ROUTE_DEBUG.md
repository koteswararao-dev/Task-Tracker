# Route Debugging Guide

## Understanding the "Route not found" Error

### Expected API Flow:

1. **Frontend Call:**
   ```javascript
   // In api.js
   const API_URL = 'http://localhost:5001/api'
   api.post('/users/login', { email, password })
   // Results in: POST http://localhost:5001/api/users/login
   ```

2. **Backend Route:**
   ```javascript
   // In server.js
   app.use('/api/users', userRoutes);
   
   // In userRoutes.js
   router.post('/login', userController.login);
   // Full path: /api/users/login
   ```

### How to Debug:

1. **Check Backend Console:**
   - Look for: `📥 POST /api/users/login` or `📥 POST /users/login`
   - If you see `/users/login` (without `/api`), the baseURL is wrong
   - If you see nothing, the request isn't reaching the server

2. **Check Browser Network Tab:**
   - Open DevTools → Network tab
   - Look for the login request
   - Check the Request URL
   - Check the Response status and message

3. **Test the Health Endpoint:**
   ```
   http://localhost:5001/api/health
   ```
   Should return: `{ "status": "OK", "message": "Server is running" }`

4. **Test Login Endpoint Directly:**
   ```bash
   curl -X POST http://localhost:5001/api/users/login \
     -H "Content-Type: application/json" \
     -d '{"email":"admin@example.com","password":"admin123"}'
   ```

### Common Issues:

1. **Port Mismatch:**
   - Frontend: `http://localhost:5000/api` ❌
   - Backend: Running on `5001` ✅
   - Fix: Update frontend to use port `5001`

2. **Missing `/api` prefix:**
   - Frontend calls: `/users/login` ❌
   - Should be: `/api/users/login` ✅
   - Fix: Check `baseURL` in `api.js`

3. **Server Not Running:**
   - Check: `http://localhost:5001/api/health`
   - If fails: Start backend server

4. **CORS Issues:**
   - Check browser console for CORS errors
   - Backend should have `app.use(cors())`

5. **Route Order:**
   - 404 handler must be LAST
   - Routes must be registered BEFORE 404 handler

### Quick Fixes:

1. **Restart Backend:**
   ```powershell
   cd backend
   npm start
   ```

2. **Restart Frontend:**
   ```powershell
   cd frontend
   npm run dev
   ```

3. **Clear Browser Cache:**
   - Hard refresh: `Ctrl + Shift + R`
   - Or clear cache in DevTools

4. **Check Environment Variables:**
   - Frontend: Check if `VITE_API_URL` is set
   - Backend: Check if `PORT` is set to `5001`

