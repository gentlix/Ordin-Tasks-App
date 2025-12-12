# Quick Start Guide

## 1. Start Backend (Terminal 1)

```bash
cd backend
npm install
npm start
```

Backend runs on: `http://localhost:3000`

## 2. Start Mobile App (Terminal 2)

```bash
cd mobile
npm install
npm start
```

Then press `a` for Android emulator or scan QR code with Expo Go.

## 3. Login

- Email: `admin@taskmanager.com`
- Password: `admin`

## API URL Configuration

**For Android Emulator** (default):
- Already configured: `http://10.0.2.2:3000/api`

**For Physical Device**:
1. Find your computer's IP:
   - Windows: `ipconfig` → IPv4 Address
   - Mac/Linux: `ifconfig` → inet
2. Update `mobile/services/api.js`:
   ```javascript
   const API_BASE_URL = 'http://YOUR_IP:3000/api';
   ```

## Project Structure

```
android-todo-app/
├── backend/          # Node.js API
│   ├── routes/       # API endpoints
│   ├── middleware/   # Auth middleware
│   └── mockData.js   # Mock data (replace with DB later)
└── mobile/           # React Native app
    ├── screens/      # App screens
    ├── components/   # Reusable components
    └── services/     # API client
```

## Features

✅ Login/Logout  
✅ My Tasks (view, start, complete)  
✅ Admin Dashboard (all tasks, stats, filters)  
✅ User Management (CRUD, promote to admin)  
✅ Role-based UI (admin tabs only for admins)  

## Next: Add Database

Replace `backend/mockData.js` with MongoDB/MySQL connection.

