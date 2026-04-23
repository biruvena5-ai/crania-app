# 🚀 QUICK DEPLOYMENT TO VPS

## VPS Details
- **IP**: 208.76.40.195
- **Port**: 1741
- **Username**: ubuntu
- **Password**: biru@VPS

---

## 🎯 Quick Start (3 Steps)

### Step 1: Upload Files to VPS

**Option A: Using WinSCP (Easiest)**
1. Download WinSCP: https://winscp.net/eng/download.php
2. Install and open
3. Connect:
   - Host: `208.76.40.195`
   - Port: `1741`
   - Username: `ubuntu`
   - Password: `biru@VPS`
4. Upload folders:
   - `backend` → `/home/ubuntu/craniora-academy/backend`
   - `frontend` → `/home/ubuntu/craniora-academy/frontend`
   - `deploy.sh` → `/home/ubuntu/craniora-academy/deploy.sh`

**Option B: Using PowerShell Script**
```powershell
cd C:\craniora
.\upload-to-vps.ps1
```

---

### Step 2: SSH to VPS

**Using PowerShell:**
```powershell
ssh -p 1741 ubuntu@208.76.40.195
# Password: biru@VPS
```

**Using PuTTY:**
1. Download PuTTY: https://www.putty.org/
2. Open PuTTY
3. Host: `208.76.40.195`
4. Port: `1741`
5. Click "Open"
6. Login: `ubuntu`
7. Password: `biru@VPS`

---

### Step 3: Run Deployment Script

```bash
cd /home/ubuntu/craniora-academy
chmod +x deploy.sh
bash deploy.sh
```

The script will:
- ✅ Check/install Node.js
- ✅ Check/install PM2
- ✅ Check/install Nginx
- ✅ Create database
- ✅ Setup backend
- ✅ Setup frontend
- ✅ Configure Nginx
- ✅ Start application

---

## 🎉 Access Your Application

After deployment completes:

**Frontend**: http://208.76.40.195

**Backend API**: http://208.76.40.195/api/v1/users

**Login**:
- Email: `admin@fkunp.ac.id`
- Password: `Admin123!`

---

## 📋 Manual Deployment (If Script Fails)

### 1. Install Node.js
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

### 2. Install PM2
```bash
sudo npm install -g pm2
```

### 3. Install Nginx
```bash
sudo apt update
sudo apt install nginx -y
```

### 4. Create Database
```bash
sudo -u postgres psql
CREATE DATABASE craniora_academy;
\q
```

### 5. Setup Backend
```bash
cd /home/ubuntu/craniora-academy/backend

# Create .env
nano .env
# Copy content from DEPLOYMENT_VPS.md

npm install
npm run seed
npm run build
pm2 start dist/main.js --name craniora-backend
pm2 save
```

### 6. Setup Frontend
```bash
cd /home/ubuntu/craniora-academy/frontend

# Create .env
nano .env
# Add:
# VITE_API_URL=http://208.76.40.195:3000/api/v1
# VITE_SOCKET_URL=http://208.76.40.195:3000

npm install
npm run build
```

### 7. Configure Nginx
```bash
sudo nano /etc/nginx/sites-available/craniora-academy
# Copy content from DEPLOYMENT_VPS.md

sudo ln -s /etc/nginx/sites-available/craniora-academy /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

---

## 🔧 Useful Commands

```bash
# Check backend status
pm2 status

# View backend logs
pm2 logs craniora-backend

# Restart backend
pm2 restart craniora-backend

# Check Nginx status
sudo systemctl status nginx

# Restart Nginx
sudo systemctl restart nginx

# View Nginx error logs
sudo tail -f /var/log/nginx/error.log
```

---

## 🐛 Troubleshooting

### Backend not starting
```bash
pm2 logs craniora-backend --lines 50
# Check for errors
```

### Database connection error
```bash
# Check PostgreSQL password in .env
cat /home/ubuntu/craniora-academy/backend/.env

# Test database connection
sudo -u postgres psql -c "\l"
```

### Frontend not loading
```bash
# Check if build exists
ls -la /home/ubuntu/craniora-academy/frontend/dist

# Rebuild if needed
cd /home/ubuntu/craniora-academy/frontend
npm run build
```

### Port 3000 already in use
```bash
# Find process
sudo lsof -i :3000

# Kill process
sudo kill -9 <PID>

# Restart backend
pm2 restart craniora-backend
```

---

## 🔄 Update Application

### Update backend
```bash
cd /home/ubuntu/craniora-academy/backend
# Upload new files via WinSCP
npm install
npm run build
pm2 restart craniora-backend
```

### Update frontend
```bash
cd /home/ubuntu/craniora-academy/frontend
# Upload new files via WinSCP
npm install
npm run build
# Nginx will serve new files automatically
```

---

## 📊 Check Deployment Status

### 1. Backend Health
```bash
curl http://localhost:3000/api/v1/users
# Should return JSON
```

### 2. Frontend
```bash
curl http://208.76.40.195
# Should return HTML
```

### 3. PM2 Status
```bash
pm2 status
# craniora-backend should be "online"
```

### 4. Nginx Status
```bash
sudo systemctl status nginx
# Should be "active (running)"
```

---

## ✅ Success Checklist

- [ ] Files uploaded to VPS
- [ ] SSH connection works
- [ ] Node.js installed
- [ ] PM2 installed
- [ ] Nginx installed
- [ ] Database created
- [ ] Backend .env configured
- [ ] Backend running (pm2 status shows "online")
- [ ] Frontend built
- [ ] Nginx configured
- [ ] Can access http://208.76.40.195
- [ ] Can login with admin credentials

---

## 📞 Need Help?

Check these files for detailed guides:
- **DEPLOYMENT_VPS.md** - Complete deployment guide
- **SETUP_GUIDE.md** - Troubleshooting guide
- **README.md** - Project overview

---

**Last Updated**: 2026-04-23  
**VPS**: 208.76.40.195:1741  
**Status**: Ready for Deployment
