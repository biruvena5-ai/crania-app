# 🚀 QUICK START GUIDE - CRANIORA ACADEMY

## ✅ Prerequisites Checklist

Before running the application, make sure you have:

- [x] Node.js 18+ installed
- [ ] PostgreSQL 15+ installed
- [ ] Git installed (optional)

---

## 📦 Step 1: Install PostgreSQL

### Windows:
1. Download PostgreSQL from: https://www.postgresql.org/download/windows/
2. Run the installer
3. During installation:
   - Set password for `postgres` user (remember this!)
   - Port: 5432 (default)
   - Locale: Default
4. After installation, open Command Prompt or PowerShell

### Create Database:
```bash
# Login to PostgreSQL
psql -U postgres

# Enter your password when prompted

# Create database
CREATE DATABASE craniora_academy;

# Verify database created
\l

# Exit
\q
```

---

## ⚙️ Step 2: Configure Environment Variables

### Backend Configuration:
```bash
# Navigate to backend folder
cd C:\craniora\backend

# Open .env file and update:
DB_PASSWORD=your_postgres_password_here
```

**Important**: Replace `your_postgres_password_here` with the password you set during PostgreSQL installation.

### Frontend Configuration:
Frontend `.env` is already configured. No changes needed.

---

## 🎯 Step 3: Run the Application

### Terminal 1 - Backend:
```bash
# Navigate to backend
cd C:\craniora\backend

# Install dependencies (if not done)
npm install

# Run database seed (create default users)
npm run seed

# Start backend server
npm run start:dev
```

**Expected Output:**
```
🚀 Application is running on: http://localhost:3000/api/v1
```

### Terminal 2 - Frontend:
```bash
# Open NEW terminal
# Navigate to frontend
cd C:\craniora\frontend

# Install dependencies (if not done)
npm install

# Start frontend server
npm run dev
```

**Expected Output:**
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

---

## 🧪 Step 4: Test the Application

### 1. Open Browser
Navigate to: **http://localhost:5173**

### 2. Login with Default Accounts

**Admin Account:**
- Email: `admin@fkunp.ac.id`
- Password: `Admin123!`

**Bendahara Account:**
- Email: `bendahara@fkunp.ac.id`
- Password: `Bendahara123!`

**Mahasiswa Account:**
- Email: `mahasiswa1@fkunp.ac.id`
- Password: `Mahasiswa123!`

### 3. Test Features
After login, you should see:
- ✅ Dashboard with stats
- ✅ Sidebar navigation
- ✅ Jadwal page (empty for now)
- ✅ Tugas page (empty for now)
- ✅ Direktori page (showing all users)
- ✅ Forum page (coming soon)
- ✅ Kas Kelas page (coming soon)

---

## 🔧 Troubleshooting

### Problem: Backend won't start

**Error: "Cannot connect to database"**
```bash
# Solution 1: Check if PostgreSQL is running
# Windows: Open Services, find PostgreSQL, make sure it's running

# Solution 2: Verify database exists
psql -U postgres -c "\l"

# Solution 3: Check .env file
# Make sure DB_PASSWORD matches your PostgreSQL password
```

**Error: "Port 3000 already in use"**
```bash
# Find process using port 3000
netstat -ano | findstr :3000

# Kill the process (replace PID with actual number)
taskkill /PID <PID> /F

# Or change port in backend/.env
PORT=3001
```

---

### Problem: Frontend won't start

**Error: "Port 5173 already in use"**
```bash
# Vite will automatically use next available port (5174, 5175, etc.)
# Or manually kill the process
netstat -ano | findstr :5173
taskkill /PID <PID> /F
```

**Error: "Cannot connect to API"**
```bash
# Make sure backend is running on port 3000
# Check backend terminal for errors
# Verify VITE_API_URL in frontend/.env
VITE_API_URL=http://localhost:3000/api/v1
```

---

### Problem: Login not working

**Error: "Invalid credentials"**
```bash
# Make sure you ran the seed command
cd C:\craniora\backend
npm run seed

# Try default credentials again
Email: admin@fkunp.ac.id
Password: Admin123!
```

**Error: "Network Error"**
```bash
# Check if backend is running
# Open http://localhost:3000/api/v1/users in browser
# Should return JSON data

# If not, check backend terminal for errors
```

---

## 📊 API Endpoints

### Test API with Browser or Postman:

**Get All Users:**
```
GET http://localhost:3000/api/v1/users
```

**Get All Schedules:**
```
GET http://localhost:3000/api/v1/schedules
```

**Get All Assignments:**
```
GET http://localhost:3000/api/v1/assignments
```

**Register New User:**
```
POST http://localhost:3000/api/v1/auth/register
Content-Type: application/json

{
  "email": "newuser@fkunp.ac.id",
  "nim": "2025000010",
  "password": "NewUser123!",
  "fullName": "New User Name"
}
```

**Login:**
```
POST http://localhost:3000/api/v1/auth/login
Content-Type: application/json

{
  "email": "admin@fkunp.ac.id",
  "password": "Admin123!"
}
```

---

## 🎨 Features Implemented

### ✅ Completed:
- [x] User authentication (register, login, logout)
- [x] JWT token management
- [x] Role-based access (admin, moderator, bendahara, mahasiswa)
- [x] Dashboard with stats
- [x] Responsive sidebar navigation
- [x] Jadwal module (backend ready)
- [x] Tugas module (backend ready)
- [x] Direktori kelas (showing all users)
- [x] User profile display
- [x] Notifications bell (UI only)

### 🚧 In Progress:
- [ ] Forum diskusi (backend ready, frontend coming soon)
- [ ] Kas kelas (backend pending)
- [ ] Absensi (backend pending)
- [ ] Dokumen sharing (backend pending)
- [ ] Kalender akademik (backend pending)
- [ ] Sistem voting (backend pending)

### 📝 To Do:
- [ ] File upload functionality
- [ ] Real-time notifications (Socket.io)
- [ ] Email notifications
- [ ] Advanced search & filters
- [ ] Export reports (PDF/Excel)
- [ ] Mobile app (React Native)

---

## 🔐 Default User Accounts

| Role | Email | NIM | Password |
|------|-------|-----|----------|
| Admin | admin@fkunp.ac.id | 2025000001 | Admin123! |
| Bendahara | bendahara@fkunp.ac.id | 2025000002 | Bendahara123! |
| Mahasiswa | mahasiswa1@fkunp.ac.id | 2025000003 | Mahasiswa123! |
| Mahasiswa | mahasiswa2@fkunp.ac.id | 2025000004 | Mahasiswa123! |
| Mahasiswa | mahasiswa3@fkunp.ac.id | 2025000005 | Mahasiswa123! |
| Mahasiswa | mahasiswa4@fkunp.ac.id | 2025000006 | Mahasiswa123! |
| Mahasiswa | mahasiswa5@fkunp.ac.id | 2025000007 | Mahasiswa123! |

---

## 📱 Accessing from Other Devices

### Same Network:
1. Find your computer's IP address:
```bash
ipconfig
# Look for IPv4 Address (e.g., 192.168.1.100)
```

2. Update frontend .env:
```bash
VITE_API_URL=http://192.168.1.100:3000/api/v1
```

3. Access from other device:
```
http://192.168.1.100:5173
```

---

## 🛑 Stopping the Application

### Stop Backend:
```bash
# In backend terminal, press:
Ctrl + C
```

### Stop Frontend:
```bash
# In frontend terminal, press:
Ctrl + C
```

---

## 🔄 Restarting the Application

### Quick Restart:
```bash
# Terminal 1 - Backend
cd C:\craniora\backend
npm run start:dev

# Terminal 2 - Frontend
cd C:\craniora\frontend
npm run dev
```

---

## 📚 Next Steps

1. **Add More Data:**
   - Register more users
   - Create schedules (via API or future admin panel)
   - Create assignments
   - Create announcements

2. **Customize:**
   - Update logo (replace `logo crania.jpg`)
   - Modify colors in `tailwind.config.js`
   - Add more features

3. **Deploy:**
   - Follow `SETUP_GUIDE.md` for VPS deployment
   - Configure domain & SSL
   - Setup automated backups

---

## 💡 Tips

- Keep both terminals open while developing
- Backend auto-reloads on file changes
- Frontend auto-reloads on file changes
- Check browser console for errors (F12)
- Check terminal for backend errors
- Use Postman for API testing

---

## 📞 Need Help?

If you encounter issues:
1. Check error messages carefully
2. Verify PostgreSQL is running
3. Verify .env files are correct
4. Check if ports are available
5. Try restarting both servers

---

**Last Updated**: 2026-04-23  
**Version**: 1.0  
**Status**: Development Ready

---

## 🎉 Success!

If you can see the dashboard and navigate between pages, congratulations! 🎊

The foundation of Craniora Academy is now running. You can start adding more features, customizing the UI, and deploying to production.

**Happy Coding! 🚀**
