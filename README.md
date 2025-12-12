# TaskManager - Android To-Do App

A full-stack task management application with React Native mobile app and Node.js/Express backend API.

## Project Structure

```
android-todo-app/
├── backend/          # Node.js/Express API server
├── mobile/           # React Native mobile app
└── README.md         # This file
```

## Features

### User Features
- View assigned tasks
- Create personal tasks
- Start and complete tasks
- Filter tasks by status (All, Not Started, In Progress, Completed)

### Admin Features
- View all tasks from all users
- Create, edit, reassign, and delete tasks
- Set task priority and due dates
- User management (create, edit, delete users)
- Promote users to admin
- View statistics (users, tasks by status)

### Security
- JWT-based authentication
- Role-based access control
- Secure password handling (ready for hashing)

## Quick Start

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
cp .env.example .env
```

4. Update `.env` with your configuration:
```
PORT=3000
JWT_SECRET=your-secret-key-change-this-in-production
NODE_ENV=development
```

5. Start the server:
```bash
npm start
# or for development with auto-reload:
npm run dev
```

The API will be available at `http://localhost:3000`

### Mobile App Setup

1. Navigate to mobile directory:
```bash
cd mobile
```

2. Install dependencies:
```bash
npm install
```

3. Update API URL in `services/api.js`:
   - For Android emulator: `http://10.0.2.2:3000/api`
   - For physical device: `http://YOUR_COMPUTER_IP:3000/api`
   - For production: Your deployed backend URL

4. Start Expo:
```bash
npm start
```

5. Run on Android:
```bash
npm run android
```

## Default Admin Account

- **Email**: `admin@taskmanager.com`
- **Password**: `admin`

## API Endpoints

### Authentication
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user

### Users (Admin only)
- `GET /api/users` - Get all users
- `POST /api/users` - Create user
- `PUT /api/users/:id` - Update user
- `PATCH /api/users/:id/promote` - Promote to admin
- `DELETE /api/users/:id` - Delete user

### Tasks
- `GET /api/tasks` - Get tasks (all for admin, assigned for user)
- `POST /api/tasks` - Create task
- `PUT /api/tasks/:id` - Update task
- `PATCH /api/tasks/:id/reassign` - Reassign task
- `POST /api/tasks/:id/start` - Start task
- `POST /api/tasks/:id/complete` - Complete task
- `DELETE /api/tasks/:id` - Delete task (admin only)

## Mock Data

Currently, the backend uses in-memory mock data. The database integration will be added later. The mock data includes:

- Default admin user
- Sample users
- Sample tasks

## Technology Stack

### Backend
- Node.js
- Express.js
- JWT for authentication
- CORS enabled

### Mobile
- React Native
- Expo
- React Navigation
- Axios for API calls
- AsyncStorage for token persistence

## Development Notes

- The backend currently uses mock data stored in memory
- Database integration (MongoDB/MySQL) can be added later
- All API responses follow a consistent format:
  ```json
  {
    "success": true/false,
    "data": {...},
    "message": "..."
  }
  ```
- JWT tokens expire after 7 days
- Admin tabs are conditionally rendered based on user role

## Next Steps

1. **Database Integration**: Replace mock data with MongoDB/MySQL
2. **Password Hashing**: Implement bcrypt for password hashing
3. **Input Validation**: Add comprehensive validation
4. **Error Handling**: Improve error messages and handling
5. **Testing**: Add unit and integration tests
6. **Offline Support**: Add local caching for offline functionality
7. **Push Notifications**: Notify users of new task assignments

## Building for Production

### Backend
- Set `NODE_ENV=production`
- Use a strong `JWT_SECRET`
- Enable HTTPS
- Set up proper database connection

### Mobile
- Use EAS Build or Expo Build Service
- Configure app.json with production settings
- Update API URL to production backend
- Sign the APK with your keystore

## License

This project is private and proprietary.

## Support

For issues or questions, please contact the development team.

