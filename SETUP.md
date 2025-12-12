# Setup Instructions

## Prerequisites

- Node.js (v14 or higher) - [Download](https://nodejs.org/)
- npm (comes with Node.js)
- Android Studio (for Android development) - [Download](https://developer.android.com/studio)
- Expo CLI: `npm install -g expo-cli`

## Step 1: Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
# On Windows (PowerShell)
Copy-Item .env.example .env

# On Mac/Linux
cp .env.example .env
```

4. Edit `.env` file (optional - defaults work for development):
```
PORT=3000
JWT_SECRET=your-secret-key-change-this-in-production
NODE_ENV=development
```

5. Start the backend server:
```bash
npm start
```

The server should now be running on `http://localhost:3000`

**Keep this terminal window open!**

## Step 2: Mobile App Setup

1. Open a **new terminal window** and navigate to the mobile directory:
```bash
cd mobile
```

2. Install dependencies:
```bash
npm install
```

3. Configure API URL:
   - Open `mobile/services/api.js`
   - For **Android Emulator**: Already set to `http://10.0.2.2:3000/api` (default)
   - For **Physical Device**: 
     - Find your computer's IP address:
       - Windows: Open Command Prompt and run `ipconfig` (look for IPv4 Address)
       - Mac/Linux: Open Terminal and run `ifconfig` (look for inet)
     - Update the API_BASE_URL in `mobile/services/api.js`:
     ```javascript
     const API_BASE_URL = 'http://YOUR_IP_ADDRESS:3000/api';
     ```

4. Start Expo:
```bash
npm start
```

5. Run on Android:
   - Press `a` in the Expo terminal to open on Android emulator
   - OR scan the QR code with Expo Go app on your physical device

## Step 3: Login

Use the default admin account:
- **Email**: `admin@taskmanager.com`
- **Password**: `admin`

## Troubleshooting

### Backend Issues

**Port already in use:**
- Change the PORT in `backend/.env` to a different port (e.g., 3001)
- Update the API_BASE_URL in `mobile/services/api.js` accordingly

**Cannot connect to backend:**
- Make sure the backend server is running
- Check that the port matches in both backend and mobile app
- For physical device, ensure both devices are on the same network

### Mobile App Issues

**Cannot connect to API:**
- Verify backend is running
- Check API_BASE_URL in `mobile/services/api.js`
- For Android emulator, use `10.0.2.2` instead of `localhost`
- For physical device, use your computer's IP address

**Expo not starting:**
- Clear cache: `expo start -c`
- Reinstall dependencies: `rm -rf node_modules && npm install`

**Android emulator not found:**
- Make sure Android Studio is installed
- Start an Android emulator from Android Studio
- Or use a physical device with Expo Go app

## Development Workflow

1. Start backend server (Terminal 1):
```bash
cd backend
npm run dev  # Auto-reloads on changes
```

2. Start mobile app (Terminal 2):
```bash
cd mobile
npm start
```

3. Make changes to code - both will auto-reload!

## Next Steps

- Add database (MongoDB/MySQL) to replace mock data
- Deploy backend to a free server (Heroku, Railway, etc.)
- Build production APK
- Add more features as needed

