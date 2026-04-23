# ⚠️ IMPORTANT: PostgreSQL Required for Testing

Craniora Academy menggunakan PostgreSQL sebagai database. Sebelum testing, Anda perlu:

## 📋 Quick Setup Checklist

- [ ] Install PostgreSQL 15+ 
- [ ] Create database `craniora_academy`
- [ ] Update backend `.env` dengan password PostgreSQL
- [ ] Run `npm run seed` untuk create default users
- [ ] Start backend & frontend

---

## 🚀 Quick Start (Assuming PostgreSQL Already Installed)

### 1. Create Database
```bash
psql -U postgres
CREATE DATABASE craniora_academy;
\q
```

### 2. Configure Backend
```bash
cd C:\craniora\backend
# Edit .env file - update DB_PASSWORD with your PostgreSQL password
```

### 3. Seed Database
```bash
npm run seed
```

Expected output:
```
🌱 Seeding database...
✅ Admin user created
✅ Bendahara user created
✅ Student Ahmad Rizki created
... (5 more students)
🎉 Seeding completed!
```

### 4. Start Backend
```bash
npm run start:dev
```

Expected output:
```
🚀 Application is running on: http://localhost:3000/api/v1
```

### 5. Start Frontend (New Terminal)
```bash
cd C:\craniora\frontend
npm run dev
```

Expected output:
```
➜  Local:   http://localhost:5173/
```

### 6. Test Application
1. Open: http://localhost:5173
2. Login:
   - Email: `admin@fkunp.ac.id`
   - Password: `Admin123!`
3. Explore the app! ✅

---

## 📖 Detailed Guides

### If PostgreSQL Not Installed:
👉 **See [INSTALL_POSTGRESQL.md](./INSTALL_POSTGRESQL.md)** for complete installation guide

### For Complete Setup Guide:
👉 **See [QUICK_START.md](./QUICK_START.md)** for detailed instructions

### For Troubleshooting:
👉 **See [SETUP_GUIDE.md](./SETUP_GUIDE.md)** for common issues & solutions

---

## 🎯 Default Test Accounts

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@fkunp.ac.id | Admin123! |
| Bendahara | bendahara@fkunp.ac.id | Bendahara123! |
| Mahasiswa | mahasiswa1@fkunp.ac.id | Mahasiswa123! |

---

## ✅ What You Can Test

After successful setup, you can test:

1. **Authentication**
   - Register new user
   - Login/Logout
   - View profile

2. **Dashboard**
   - View stats
   - Quick navigation

3. **Jadwal** (Schedule)
   - View schedules (empty initially)
   - Backend API ready for CRUD

4. **Tugas** (Assignments)
   - View assignments (empty initially)
   - Backend API ready for CRUD & submissions

5. **Direktori** (Directory)
   - View all users (7 default users)
   - Search users
   - See role badges

6. **Navigation**
   - Sidebar menu
   - Responsive design
   - Mobile menu

---

## 🐛 Common Issues

### Backend won't start
```
Error: Cannot connect to database
```
**Solution**: 
1. Check PostgreSQL is running
2. Verify password in `.env` is correct
3. Verify database `craniora_academy` exists

### Seed fails
```
Error: relation "users" does not exist
```
**Solution**: 
- Backend will auto-create tables on first run
- Just run `npm run seed` again

### Frontend can't connect to API
```
Network Error
```
**Solution**:
- Make sure backend is running on port 3000
- Check `VITE_API_URL` in frontend `.env`

---

## 📊 Current Status

**✅ MVP READY FOR TESTING**

- Backend: 7 modules implemented
- Frontend: 6 pages implemented
- Database: 16 tables designed (7 implemented)
- Authentication: Fully functional
- API: 20+ endpoints ready

---

## 🔜 Next Steps After Testing

1. Test all features
2. Report any bugs
3. Add more data via API
4. Continue development of advanced features:
   - Treasury (Kas kelas)
   - Attendance (Absensi)
   - Documents (Sharing materi)
   - Calendar (Kalender akademik)
   - Voting (Polling)
   - Real-time notifications

---

**Need Help?** Check the documentation files in the root folder!

**Last Updated**: 2026-04-23  
**Version**: 1.0  
**Status**: Ready for Testing (PostgreSQL Required)
