# SETUP GUIDE - CRANIORA ACADEMY

## 📋 Prerequisites Installation

### 1. Install PostgreSQL

**Download & Install:**
1. Download PostgreSQL 15 dari: https://www.postgresql.org/download/windows/
2. Run installer
3. Set password untuk user `postgres` (ingat password ini!)
4. Port default: 5432
5. Finish installation

**Create Database:**
```bash
# Open Command Prompt atau PowerShell
# Login ke PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE craniora_academy;

# Exit
\q
```

---

### 2. Install Redis (Optional - untuk production)

**Option A: Redis for Windows (Unofficial)**
1. Download dari: https://github.com/microsoftarchive/redis/releases
2. Extract dan run `redis-server.exe`

**Option B: Skip Redis untuk development**
- Comment out Redis configuration di backend untuk sementara
- Akan dibutuhkan nanti untuk real-time features

---

## 🚀 Running the Application

### Backend Setup

```bash
# Navigate to backend folder
cd C:\craniora\backend

# Install dependencies (if not done)
npm install

# Update .env file dengan PostgreSQL password Anda
# Edit: DB_PASSWORD=your_postgres_password

# Run backend
npm run start:dev
```

Backend akan running di: **http://localhost:3000**

---

### Frontend Setup

```bash
# Open new terminal
# Navigate to frontend folder
cd C:\craniora\frontend

# Install dependencies (if not done)
npm install

# Run frontend
npm run dev
```

Frontend akan running di: **http://localhost:5173**

---

## 🧪 Testing the Application

### 1. Test Backend API

**Health Check:**
```bash
# Open browser or use curl/Postman
GET http://localhost:3000/api/v1/users
```

**Register User:**
```bash
POST http://localhost:3000/api/v1/auth/register
Content-Type: application/json

{
  "email": "test@fkunp.ac.id",
  "nim": "2025000001",
  "password": "Test123!",
  "fullName": "Test User"
}
```

**Login:**
```bash
POST http://localhost:3000/api/v1/auth/login
Content-Type: application/json

{
  "email": "test@fkunp.ac.id",
  "password": "Test123!"
}
```

---

### 2. Test Frontend

1. Open browser: http://localhost:5173
2. Click "Register here"
3. Fill form:
   - Full Name: Test User
   - Email: test@fkunp.ac.id
   - NIM: 2025000001
   - Password: Test123!
4. Click Register
5. Login dengan credentials yang sama
6. Should redirect to Dashboard

---

## 🐛 Troubleshooting

### Backend won't start

**Error: "Cannot connect to database"**
```bash
# Check if PostgreSQL is running
# Windows: Open Services, find PostgreSQL, make sure it's running

# Check database exists
psql -U postgres -c "\l"

# Check .env file has correct credentials
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_actual_password
DB_DATABASE=craniora_academy
```

**Error: "Port 3000 already in use"**
```bash
# Change port in .env
PORT=3001

# Or kill process using port 3000
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

---

### Frontend won't start

**Error: "Port 5173 already in use"**
```bash
# Vite will automatically use next available port
# Or manually change in vite.config.ts
```

**Error: "Cannot connect to API"**
```bash
# Make sure backend is running
# Check .env file
VITE_API_URL=http://localhost:3000/api/v1
```

---

## 📁 Project Structure

```
craniora-academy/
├── backend/                 # NestJS Backend
│   ├── src/
│   │   ├── config/         # Configuration files
│   │   ├── modules/        # Feature modules
│   │   │   ├── auth/       # Authentication
│   │   │   └── users/      # User management
│   │   └── main.ts         # Entry point
│   ├── .env                # Environment variables
│   └── package.json
│
├── frontend/               # React Frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── pages/          # Page components
│   │   ├── services/       # API services
│   │   ├── store/          # State management
│   │   ├── hooks/          # Custom hooks
│   │   └── App.tsx         # Main app
│   ├── .env                # Environment variables
│   └── package.json
│
└── docs/                   # Documentation
```

---

## 🎯 Next Steps

After successful setup:

1. ✅ Backend running on port 3000
2. ✅ Frontend running on port 5173
3. ✅ Can register new user
4. ✅ Can login
5. ✅ Can access dashboard

**What's Next:**
- Add more features (schedules, assignments, etc.)
- Add JWT authentication guards
- Add file upload functionality
- Add more pages (forum, treasury, etc.)

---

## 📞 Need Help?

If you encounter any issues:
1. Check the error message carefully
2. Verify all prerequisites are installed
3. Check .env files have correct values
4. Make sure PostgreSQL is running
5. Check if ports are available

---

## 🔐 Default Test Credentials

After running the app, you can create test users:

**Admin:**
- Email: admin@fkunp.ac.id
- NIM: 2025000001
- Password: Admin123!

**Mahasiswa:**
- Email: mahasiswa@fkunp.ac.id
- NIM: 2025000002
- Password: Mahasiswa123!

---

**Last Updated**: 2026-04-23  
**Version**: 1.0  
**Status**: Development
