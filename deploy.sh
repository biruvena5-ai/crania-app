#!/bin/bash

# Craniora Academy - Auto Deployment Script
# VPS: 208.76.40.195:1741

echo "🚀 Craniora Academy - Auto Deployment Script"
echo "=============================================="
echo ""

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Configuration
VPS_IP="208.76.40.195"
VPS_PORT="1741"
VPS_USER="ubuntu"
PROJECT_DIR="/home/ubuntu/craniora-academy"

echo "📋 Deployment Configuration:"
echo "   VPS IP: $VPS_IP"
echo "   Port: $VPS_PORT"
echo "   User: $VPS_USER"
echo "   Project Dir: $PROJECT_DIR"
echo ""

# Step 1: Check Node.js
echo "1️⃣  Checking Node.js..."
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo -e "${GREEN}✅ Node.js installed: $NODE_VERSION${NC}"
else
    echo -e "${RED}❌ Node.js not found. Installing...${NC}"
    curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
    sudo apt-get install -y nodejs
    echo -e "${GREEN}✅ Node.js installed${NC}"
fi
echo ""

# Step 2: Check PM2
echo "2️⃣  Checking PM2..."
if command -v pm2 &> /dev/null; then
    echo -e "${GREEN}✅ PM2 installed${NC}"
else
    echo -e "${YELLOW}⚠️  PM2 not found. Installing...${NC}"
    sudo npm install -g pm2
    echo -e "${GREEN}✅ PM2 installed${NC}"
fi
echo ""

# Step 3: Check PostgreSQL
echo "3️⃣  Checking PostgreSQL..."
if command -v psql &> /dev/null; then
    echo -e "${GREEN}✅ PostgreSQL installed${NC}"
else
    echo -e "${RED}❌ PostgreSQL not found. Please install PostgreSQL first.${NC}"
    exit 1
fi
echo ""

# Step 4: Check Nginx
echo "4️⃣  Checking Nginx..."
if command -v nginx &> /dev/null; then
    echo -e "${GREEN}✅ Nginx installed${NC}"
else
    echo -e "${YELLOW}⚠️  Nginx not found. Installing...${NC}"
    sudo apt update
    sudo apt install nginx -y
    echo -e "${GREEN}✅ Nginx installed${NC}"
fi
echo ""

# Step 5: Create project directory
echo "5️⃣  Creating project directory..."
mkdir -p $PROJECT_DIR
cd $PROJECT_DIR
echo -e "${GREEN}✅ Project directory ready${NC}"
echo ""

# Step 6: Setup database
echo "6️⃣  Setting up database..."
echo "Please enter PostgreSQL password:"
read -s POSTGRES_PASSWORD

sudo -u postgres psql << EOF
CREATE DATABASE IF NOT EXISTS craniora_academy;
\q
EOF

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Database created${NC}"
else
    echo -e "${YELLOW}⚠️  Database might already exist${NC}"
fi
echo ""

# Step 7: Backend setup
echo "7️⃣  Setting up backend..."
if [ -d "$PROJECT_DIR/backend" ]; then
    cd $PROJECT_DIR/backend
    
    # Install dependencies
    echo "   Installing dependencies..."
    npm install
    
    # Create .env if not exists
    if [ ! -f ".env" ]; then
        echo "   Creating .env file..."
        cat > .env << EOF
NODE_ENV=production
PORT=3000
APP_URL=http://$VPS_IP:3000
FRONTEND_URL=http://$VPS_IP

DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=$POSTGRES_PASSWORD
DB_DATABASE=craniora_academy

JWT_SECRET=craniora_super_secret_jwt_key_production_2025
JWT_EXPIRES_IN=15m
JWT_REFRESH_SECRET=craniora_super_secret_refresh_key_production_2025
JWT_REFRESH_EXPIRES_IN=7d

CORS_ORIGIN=http://$VPS_IP

THROTTLE_TTL=60
THROTTLE_LIMIT=100

LOG_LEVEL=info
EOF
    fi
    
    # Run seed
    echo "   Seeding database..."
    npm run seed
    
    # Build
    echo "   Building backend..."
    npm run build
    
    # Start with PM2
    echo "   Starting backend with PM2..."
    pm2 delete craniora-backend 2>/dev/null
    pm2 start dist/main.js --name craniora-backend
    pm2 save
    
    echo -e "${GREEN}✅ Backend setup complete${NC}"
else
    echo -e "${RED}❌ Backend directory not found${NC}"
    echo "   Please upload backend files to $PROJECT_DIR/backend"
fi
echo ""

# Step 8: Frontend setup
echo "8️⃣  Setting up frontend..."
if [ -d "$PROJECT_DIR/frontend" ]; then
    cd $PROJECT_DIR/frontend
    
    # Install dependencies
    echo "   Installing dependencies..."
    npm install
    
    # Create .env if not exists
    if [ ! -f ".env" ]; then
        echo "   Creating .env file..."
        cat > .env << EOF
VITE_API_URL=http://$VPS_IP:3000/api/v1
VITE_SOCKET_URL=http://$VPS_IP:3000
VITE_APP_NAME=Craniora Academy
VITE_APP_VERSION=1.0.0
EOF
    fi
    
    # Build
    echo "   Building frontend..."
    npm run build
    
    echo -e "${GREEN}✅ Frontend setup complete${NC}"
else
    echo -e "${RED}❌ Frontend directory not found${NC}"
    echo "   Please upload frontend files to $PROJECT_DIR/frontend"
fi
echo ""

# Step 9: Configure Nginx
echo "9️⃣  Configuring Nginx..."
sudo tee /etc/nginx/sites-available/craniora-academy > /dev/null << EOF
server {
    listen 80;
    server_name $VPS_IP;

    location / {
        root $PROJECT_DIR/frontend/dist;
        try_files \$uri \$uri/ /index.html;
    }

    location /api {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host \$host;
        proxy_cache_bypass \$http_upgrade;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
    }

    location /uploads {
        alias $PROJECT_DIR/backend/uploads;
    }
}
EOF

sudo ln -sf /etc/nginx/sites-available/craniora-academy /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl restart nginx

echo -e "${GREEN}✅ Nginx configured${NC}"
echo ""

# Step 10: Setup firewall
echo "🔟 Configuring firewall..."
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw allow $VPS_PORT/tcp
echo -e "${GREEN}✅ Firewall configured${NC}"
echo ""

# Final status
echo "=============================================="
echo "🎉 Deployment Complete!"
echo "=============================================="
echo ""
echo "📊 Status:"
pm2 status
echo ""
echo "🌐 Access your application:"
echo "   Frontend: http://$VPS_IP"
echo "   Backend API: http://$VPS_IP/api/v1/users"
echo ""
echo "🔐 Default Login:"
echo "   Email: admin@fkunp.ac.id"
echo "   Password: Admin123!"
echo ""
echo "📝 Useful commands:"
echo "   pm2 status              - Check backend status"
echo "   pm2 logs craniora-backend - View backend logs"
echo "   pm2 restart craniora-backend - Restart backend"
echo "   sudo systemctl status nginx - Check Nginx status"
echo ""
echo "✅ Deployment successful!"
