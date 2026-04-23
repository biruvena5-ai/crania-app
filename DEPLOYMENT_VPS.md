# 🚀 DEPLOYMENT GUIDE - VPS

## VPS Information
- **IP**: 208.76.40.195
- **Port**: 1741
- **Username**: ubuntu
- **Password**: biru@VPS

---

## 📋 Pre-Deployment Checklist

### 1. Connect to VPS
```bash
ssh -p 1741 ubuntu@208.76.40.195
# Enter password: biru@VPS
```

### 2. Check Environment
```bash
# Check Node.js
node --version
# Should be 18+ or install it

# Check PostgreSQL
psql --version
# Should be installed

# Check PM2 (process manager)
pm2 --version
# If not installed: npm install -g pm2

# Check Nginx
nginx -v
# If not installed: sudo apt install nginx
```

---

## 🔧 Step 1: Install Required Software (If Needed)

### Install Node.js 18+ (if not installed)
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
node --version
```

### Install PM2 (Process Manager)
```bash
sudo npm install -g pm2
pm2 --version
```

### Install Nginx (if not installed)
```bash
sudo apt update
sudo apt install nginx -y
sudo systemctl status nginx
```

### Verify PostgreSQL
```bash
sudo systemctl status postgresql
# Should be running
```

---

## 🗄️ Step 2: Setup Database

### Connect to PostgreSQL
```bash
sudo -u postgres psql
```

### Create Database & User
```sql
-- Create database
CREATE DATABASE craniora_academy;

-- Create user (optional, or use existing postgres user)
CREATE USER craniora_user WITH PASSWORD 'your_secure_password_here';

-- Grant privileges
GRANT ALL PRIVILEGES ON DATABASE craniora_academy TO craniora_user;

-- Exit
\q
```

---

## 📦 Step 3: Upload Project Files

### Option A: Using Git (Recommended)
```bash
# On VPS
cd /home/ubuntu
git clone https://github.com/your-username/craniora-academy.git
cd craniora-academy
```

### Option B: Using SCP (From Your Local Machine)
```bash
# On your local machine (Windows PowerShell)
# Compress project first
cd C:\craniora
tar -czf craniora-academy.tar.gz backend frontend

# Upload to VPS
scp -P 1741 craniora-academy.tar.gz ubuntu@208.76.40.195:/home/ubuntu/

# On VPS, extract
ssh -p 1741 ubuntu@208.76.40.195
cd /home/ubuntu
tar -xzf craniora-academy.tar.gz
```

### Option C: Using SFTP Client (FileZilla, WinSCP)
1. Open FileZilla/WinSCP
2. Host: 208.76.40.195
3. Port: 1741
4. Username: ubuntu
5. Password: biru@VPS
6. Upload `backend` and `frontend` folders to `/home/ubuntu/craniora-academy/`

---

## ⚙️ Step 4: Configure Backend

### Navigate to backend folder
```bash
cd /home/ubuntu/craniora-academy/backend
```

### Create .env file
```bash
nano .env
```

### Add configuration (copy-paste this):
```env
# Application
NODE_ENV=production
PORT=3000
APP_URL=http://208.76.40.195:3000
FRONTEND_URL=http://208.76.40.195

# Database (PostgreSQL)
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_postgres_password_here
DB_DATABASE=craniora_academy

# JWT
JWT_SECRET=craniora_super_secret_jwt_key_production_2025_change_this
JWT_EXPIRES_IN=15m
JWT_REFRESH_SECRET=craniora_super_secret_refresh_key_production_2025_change_this
JWT_REFRESH_EXPIRES_IN=7d

# Email (Optional for now)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_SECURE=false
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-gmail-app-password
EMAIL_FROM=Craniora Academy <noreply@craniora-academy.com>

# File Upload
MAX_FILE_SIZE=10485760
UPLOAD_PATH=./uploads
ALLOWED_IMAGE_TYPES=jpg,jpeg,png,gif
ALLOWED_DOCUMENT_TYPES=pdf,doc,docx,ppt,pptx,xls,xlsx

# CORS
CORS_ORIGIN=http://208.76.40.195

# Rate Limiting
THROTTLE_TTL=60
THROTTLE_LIMIT=100

# Logging
LOG_LEVEL=info
```

**Save**: Ctrl+O, Enter, Ctrl+X

### Install dependencies
```bash
npm install
```

### Run database seed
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

### Build backend
```bash
npm run build
```

### Start backend with PM2
```bash
pm2 start dist/main.js --name craniora-backend
pm2 save
pm2 startup
```

### Check backend status
```bash
pm2 status
pm2 logs craniora-backend
```

### Test backend API
```bash
curl http://localhost:3000/api/v1/users
# Should return JSON with users
```

---

## 🎨 Step 5: Configure Frontend

### Navigate to frontend folder
```bash
cd /home/ubuntu/craniora-academy/frontend
```

### Create .env file
```bash
nano .env
```

### Add configuration:
```env
VITE_API_URL=http://208.76.40.195:3000/api/v1
VITE_SOCKET_URL=http://208.76.40.195:3000
VITE_APP_NAME=Craniora Academy
VITE_APP_VERSION=1.0.0
VITE_ENABLE_ANALYTICS=false
VITE_ENABLE_ERROR_TRACKING=false
```

**Save**: Ctrl+O, Enter, Ctrl+X

### Install dependencies
```bash
npm install
```

### Build frontend
```bash
npm run build
```

This will create a `dist` folder with production files.

---

## 🌐 Step 6: Configure Nginx

### Create Nginx configuration
```bash
sudo nano /etc/nginx/sites-available/craniora-academy
```

### Add this configuration:
```nginx
# Backend API
server {
    listen 80;
    server_name 208.76.40.195;

    # Frontend
    location / {
        root /home/ubuntu/craniora-academy/frontend/dist;
        try_files $uri $uri/ /index.html;
    }

    # Backend API
    location /api {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Uploads
    location /uploads {
        alias /home/ubuntu/craniora-academy/backend/uploads;
    }
}
```

**Save**: Ctrl+O, Enter, Ctrl+X

### Enable site
```bash
sudo ln -s /etc/nginx/sites-available/craniora-academy /etc/nginx/sites-enabled/
```

### Test Nginx configuration
```bash
sudo nginx -t
```

### Restart Nginx
```bash
sudo systemctl restart nginx
```

---

## 🔥 Step 7: Configure Firewall

### Allow necessary ports
```bash
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw allow 1741/tcp
sudo ufw status
```

---

## ✅ Step 8: Test Application

### 1. Test Backend API
```bash
curl http://208.76.40.195/api/v1/users
```

Should return JSON with users.

### 2. Test Frontend
Open browser: **http://208.76.40.195**

You should see the login page!

### 3. Login
- Email: `admin@fkunp.ac.id`
- Password: `Admin123!`

---

## 🔄 Step 9: Setup Auto-Restart

### Make PM2 start on boot
```bash
pm2 startup
# Copy and run the command it gives you

pm2 save
```

### Restart backend if needed
```bash
pm2 restart craniora-backend
pm2 logs craniora-backend
```

---

## 📊 Monitoring

### Check backend logs
```bash
pm2 logs craniora-backend
```

### Check Nginx logs
```bash
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log
```

### Check backend status
```bash
pm2 status
pm2 monit
```

---

## 🔧 Troubleshooting

### Backend not starting
```bash
pm2 logs craniora-backend --lines 100
# Check for errors

# Restart
pm2 restart craniora-backend
```

### Database connection error
```bash
# Check PostgreSQL is running
sudo systemctl status postgresql

# Check database exists
sudo -u postgres psql -c "\l"

# Verify .env file
cat /home/ubuntu/craniora-academy/backend/.env
```

### Frontend not loading
```bash
# Check Nginx is running
sudo systemctl status nginx

# Check Nginx configuration
sudo nginx -t

# Check frontend build exists
ls -la /home/ubuntu/craniora-academy/frontend/dist
```

### Port already in use
```bash
# Check what's using port 3000
sudo lsof -i :3000

# Kill process if needed
sudo kill -9 <PID>
```

---

## 🔄 Update Application

### Update backend
```bash
cd /home/ubuntu/craniora-academy/backend
git pull  # or upload new files
npm install
npm run build
pm2 restart craniora-backend
```

### Update frontend
```bash
cd /home/ubuntu/craniora-academy/frontend
git pull  # or upload new files
npm install
npm run build
# No restart needed, Nginx serves static files
```

---

## 🔐 Security Recommendations

### 1. Change default passwords
```bash
# Change PostgreSQL password
sudo -u postgres psql
ALTER USER postgres WITH PASSWORD 'new_strong_password';
\q
```

### 2. Setup SSL (Optional but recommended)
```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx

# Get SSL certificate (if you have domain)
sudo certbot --nginx -d your-domain.com
```

### 3. Setup firewall
```bash
sudo ufw enable
sudo ufw status
```

---

## 📝 Quick Commands Reference

```bash
# SSH to VPS
ssh -p 1741 ubuntu@208.76.40.195

# Check backend status
pm2 status

# View backend logs
pm2 logs craniora-backend

# Restart backend
pm2 restart craniora-backend

# Restart Nginx
sudo systemctl restart nginx

# Check Nginx status
sudo systemctl status nginx

# View Nginx logs
sudo tail -f /var/log/nginx/error.log
```

---

## 🎉 Success Checklist

- [ ] SSH connection works
- [ ] Node.js installed (18+)
- [ ] PostgreSQL running
- [ ] Database created
- [ ] Backend files uploaded
- [ ] Backend .env configured
- [ ] Dependencies installed
- [ ] Database seeded
- [ ] Backend running with PM2
- [ ] Frontend files uploaded
- [ ] Frontend built
- [ ] Nginx configured
- [ ] Can access http://208.76.40.195
- [ ] Can login to application

---

**Last Updated**: 2026-04-23  
**VPS**: 208.76.40.195:1741  
**Status**: Ready for Deployment
