# 🐘 INSTALL POSTGRESQL - PANDUAN LENGKAP

## Untuk Testing Craniora Academy

Aplikasi Craniora Academy membutuhkan PostgreSQL sebagai database. Berikut panduan instalasi lengkap untuk Windows.

---

## 📥 Download PostgreSQL

1. Buka browser dan kunjungi: https://www.postgresql.org/download/windows/
2. Klik "Download the installer"
3. Pilih versi **PostgreSQL 15.x** atau **16.x** (Windows x86-64)
4. Download file installer (sekitar 300MB)

---

## 🔧 Instalasi PostgreSQL

### Step 1: Run Installer
1. Double-click file installer yang sudah didownload
2. Klik "Next" pada welcome screen

### Step 2: Installation Directory
- Biarkan default: `C:\Program Files\PostgreSQL\15`
- Klik "Next"

### Step 3: Select Components
Pastikan semua tercentang:
- [x] PostgreSQL Server
- [x] pgAdmin 4
- [x] Stack Builder
- [x] Command Line Tools

Klik "Next"

### Step 4: Data Directory
- Biarkan default: `C:\Program Files\PostgreSQL\15\data`
- Klik "Next"

### Step 5: Password
**PENTING!** Set password untuk superuser `postgres`

Contoh password yang mudah diingat untuk development:
- `postgres` (simple)
- `admin123` (simple)
- `P@ssw0rd` (medium)

**⚠️ INGAT PASSWORD INI!** Anda akan membutuhkannya nanti.

Klik "Next"

### Step 6: Port
- Biarkan default: `5432`
- Klik "Next"

### Step 7: Locale
- Biarkan default: `[Default locale]`
- Klik "Next"

### Step 8: Pre Installation Summary
- Review semua settings
- Klik "Next"

### Step 9: Installation
- Klik "Next" untuk mulai instalasi
- Tunggu proses instalasi selesai (5-10 menit)

### Step 10: Completing Setup
- Uncheck "Launch Stack Builder at exit" (tidak perlu)
- Klik "Finish"

---

## ✅ Verifikasi Instalasi

### Method 1: Via Command Prompt
```bash
# Open Command Prompt atau PowerShell
psql --version

# Expected output:
# psql (PostgreSQL) 15.x
```

### Method 2: Via pgAdmin
1. Cari "pgAdmin 4" di Start Menu
2. Buka pgAdmin 4
3. Masukkan master password (bisa sama dengan password postgres)
4. Expand "Servers" → "PostgreSQL 15"
5. Masukkan password postgres yang tadi dibuat
6. Jika berhasil connect, instalasi sukses! ✅

---

## 🗄️ Create Database

### Method 1: Via Command Prompt (Recommended)
```bash
# Login ke PostgreSQL
psql -U postgres

# Masukkan password saat diminta

# Create database
CREATE DATABASE craniora_academy;

# Verify database created
\l

# You should see craniora_academy in the list

# Exit
\q
```

### Method 2: Via pgAdmin
1. Buka pgAdmin 4
2. Connect ke PostgreSQL 15
3. Right-click "Databases" → "Create" → "Database"
4. Database name: `craniora_academy`
5. Owner: `postgres`
6. Klik "Save"

---

## ⚙️ Configure Craniora Academy

### Update Backend .env File

1. Navigate ke folder backend:
```bash
cd C:\craniora\backend
```

2. Open `.env` file dengan text editor (Notepad, VS Code, dll)

3. Update baris berikut dengan password PostgreSQL Anda:
```env
# Database (PostgreSQL)
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_password_here  # <-- GANTI INI!
DB_DATABASE=craniora_academy
```

4. Save file

**Contoh:**
Jika password PostgreSQL Anda adalah `postgres`, maka:
```env
DB_PASSWORD=postgres
```

---

## 🚀 Run Craniora Academy

Sekarang Anda siap menjalankan aplikasi!

### Terminal 1 - Backend:
```bash
cd C:\craniora\backend

# Seed database (create default users)
npm run seed

# Start backend
npm run start:dev
```

**Expected Output:**
```
🌱 Seeding database...
✅ Admin user created
✅ Bendahara user created
✅ Student Ahmad Rizki created
✅ Student Siti Nurhaliza created
✅ Student Budi Santoso created
✅ Student Dewi Lestari created
✅ Student Eko Prasetyo created
🎉 Seeding completed!

🚀 Application is running on: http://localhost:3000/api/v1
```

### Terminal 2 - Frontend:
```bash
cd C:\craniora\frontend
npm run dev
```

**Expected Output:**
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
```

---

## 🧪 Test the Application

1. Open browser: **http://localhost:5173**
2. You should see the login page
3. Login with:
   - Email: `admin@fkunp.ac.id`
   - Password: `Admin123!`
4. You should be redirected to Dashboard ✅

---

## 🔧 Troubleshooting

### Problem: "psql: command not found"

**Solution:** Add PostgreSQL to PATH

1. Open System Properties → Environment Variables
2. Edit "Path" variable
3. Add: `C:\Program Files\PostgreSQL\15\bin`
4. Click OK
5. Restart Command Prompt
6. Try `psql --version` again

---

### Problem: "password authentication failed"

**Solution:** Reset password

```bash
# Method 1: Via pgAdmin
1. Open pgAdmin
2. Right-click "PostgreSQL 15" → Properties
3. Connection tab → Update password
4. Save

# Method 2: Via Command Prompt (as admin)
psql -U postgres
ALTER USER postgres WITH PASSWORD 'new_password';
\q
```

---

### Problem: "database does not exist"

**Solution:** Create database

```bash
psql -U postgres
CREATE DATABASE craniora_academy;
\q
```

---

### Problem: "port 5432 already in use"

**Solution:** PostgreSQL might already be running

1. Open Services (services.msc)
2. Find "postgresql-x64-15"
3. Right-click → Restart

---

## 📝 Important Notes

### Default Credentials
- **Username**: `postgres`
- **Password**: (yang Anda set saat instalasi)
- **Port**: `5432`
- **Database**: `craniora_academy`

### Security Tips
- Jangan gunakan password simple di production
- Backup database secara regular
- Jangan share password PostgreSQL

### Useful Commands
```bash
# Login to PostgreSQL
psql -U postgres

# List all databases
\l

# Connect to database
\c craniora_academy

# List all tables
\dt

# View table structure
\d users

# Exit
\q
```

---

## 🎉 Success!

Jika Anda bisa:
1. ✅ Login ke PostgreSQL
2. ✅ Create database `craniora_academy`
3. ✅ Run `npm run seed` tanpa error
4. ✅ Backend running di port 3000
5. ✅ Login ke aplikasi

**Congratulations!** PostgreSQL sudah terinstall dengan benar dan Craniora Academy siap digunakan! 🚀

---

## 📞 Need Help?

Jika masih ada masalah:
1. Screenshot error message
2. Check PostgreSQL service is running
3. Verify password is correct
4. Make sure port 5432 is not blocked by firewall

---

**Last Updated**: 2026-04-23  
**Version**: 1.0  
**For**: Craniora Academy Testing
