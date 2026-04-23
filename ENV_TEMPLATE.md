# ENVIRONMENT VARIABLES TEMPLATE

## Backend (.env)

```env
# ============================================
# APPLICATION
# ============================================
NODE_ENV=development
PORT=3000
APP_URL=http://localhost:3000
FRONTEND_URL=http://localhost:5173

# ============================================
# DATABASE (PostgreSQL)
# ============================================
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_secure_password_here
DB_DATABASE=craniora_academy

# ============================================
# REDIS
# ============================================
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=

# ============================================
# JWT
# ============================================
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRES_IN=15m
JWT_REFRESH_SECRET=your_super_secret_refresh_key_change_this_in_production
JWT_REFRESH_EXPIRES_IN=7d

# ============================================
# EMAIL (Gmail SMTP)
# ============================================
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_SECURE=false
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-gmail-app-password
EMAIL_FROM=Craniora Academy <noreply@craniora-academy.com>

# ============================================
# FILE UPLOAD
# ============================================
MAX_FILE_SIZE=10485760
UPLOAD_PATH=./uploads
ALLOWED_IMAGE_TYPES=jpg,jpeg,png,gif
ALLOWED_DOCUMENT_TYPES=pdf,doc,docx,ppt,pptx,xls,xlsx

# ============================================
# CORS
# ============================================
CORS_ORIGIN=http://localhost:5173

# ============================================
# RATE LIMITING
# ============================================
THROTTLE_TTL=60
THROTTLE_LIMIT=100

# ============================================
# LOGGING
# ============================================
LOG_LEVEL=debug
```

---

## Frontend (.env)

```env
# ============================================
# API
# ============================================
VITE_API_URL=http://localhost:3000/api/v1
VITE_SOCKET_URL=http://localhost:3000

# ============================================
# APPLICATION
# ============================================
VITE_APP_NAME=Craniora Academy
VITE_APP_VERSION=1.0.0

# ============================================
# FEATURES
# ============================================
VITE_ENABLE_ANALYTICS=false
VITE_ENABLE_ERROR_TRACKING=false
```

---

## Production Environment Variables

### Backend (.env.production)

```env
# ============================================
# APPLICATION
# ============================================
NODE_ENV=production
PORT=3000
APP_URL=https://api.craniora-academy.com
FRONTEND_URL=https://craniora-academy.com

# ============================================
# DATABASE (PostgreSQL)
# ============================================
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=craniora_user
DB_PASSWORD=STRONG_PASSWORD_HERE
DB_DATABASE=craniora_academy_prod

# ============================================
# REDIS
# ============================================
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=REDIS_PASSWORD_HERE

# ============================================
# JWT
# ============================================
JWT_SECRET=VERY_STRONG_SECRET_KEY_MINIMUM_32_CHARACTERS
JWT_EXPIRES_IN=15m
JWT_REFRESH_SECRET=VERY_STRONG_REFRESH_SECRET_KEY_MINIMUM_32_CHARACTERS
JWT_REFRESH_EXPIRES_IN=7d

# ============================================
# EMAIL (Gmail SMTP)
# ============================================
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_SECURE=false
EMAIL_USER=noreply@craniora-academy.com
EMAIL_PASSWORD=GMAIL_APP_PASSWORD_HERE
EMAIL_FROM=Craniora Academy <noreply@craniora-academy.com>

# ============================================
# FILE UPLOAD
# ============================================
MAX_FILE_SIZE=10485760
UPLOAD_PATH=/var/www/craniora-academy/uploads
ALLOWED_IMAGE_TYPES=jpg,jpeg,png,gif
ALLOWED_DOCUMENT_TYPES=pdf,doc,docx,ppt,pptx,xls,xlsx

# ============================================
# CORS
# ============================================
CORS_ORIGIN=https://craniora-academy.com

# ============================================
# RATE LIMITING
# ============================================
THROTTLE_TTL=60
THROTTLE_LIMIT=100

# ============================================
# LOGGING
# ============================================
LOG_LEVEL=info
```

---

### Frontend (.env.production)

```env
# ============================================
# API
# ============================================
VITE_API_URL=https://api.craniora-academy.com/api/v1
VITE_SOCKET_URL=https://api.craniora-academy.com

# ============================================
# APPLICATION
# ============================================
VITE_APP_NAME=Craniora Academy
VITE_APP_VERSION=1.0.0

# ============================================
# FEATURES
# ============================================
VITE_ENABLE_ANALYTICS=true
VITE_ENABLE_ERROR_TRACKING=true
```

---

## Docker Compose Environment Variables

```env
# ============================================
# POSTGRES
# ============================================
POSTGRES_USER=craniora_user
POSTGRES_PASSWORD=STRONG_PASSWORD_HERE
POSTGRES_DB=craniora_academy

# ============================================
# REDIS
# ============================================
REDIS_PASSWORD=REDIS_PASSWORD_HERE

# ============================================
# BACKEND
# ============================================
NODE_ENV=production
PORT=3000
DB_HOST=postgres
REDIS_HOST=redis
```

---

## 📝 NOTES

### Generating Secure Secrets

**For JWT Secrets (Node.js):**
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

**For JWT Secrets (OpenSSL):**
```bash
openssl rand -hex 32
```

---

### Gmail App Password

1. Go to Google Account Settings
2. Security → 2-Step Verification
3. App passwords
4. Generate new app password
5. Copy password to EMAIL_PASSWORD

---

### File Upload Limits

- MAX_FILE_SIZE: 10MB = 10485760 bytes
- Adjust based on your needs
- Consider VPS storage capacity

---

### CORS Configuration

**Development:**
- Allow localhost:5173

**Production:**
- Allow only your domain
- Use specific origins, not wildcard (*)

---

### Rate Limiting

**THROTTLE_TTL**: Time window in seconds (60 = 1 minute)  
**THROTTLE_LIMIT**: Max requests per time window (100 = 100 requests per minute)

Adjust based on your needs:
- Higher for production with many users
- Lower to prevent abuse

---

### Database Connection

**Development:**
- Use localhost
- Simple password OK

**Production:**
- Use strong password (min 16 characters)
- Consider using connection pooling
- Enable SSL if possible

---

### Redis Configuration

**Development:**
- No password OK

**Production:**
- Always use password
- Consider using Redis Sentinel for HA

---

### Logging Levels

- **debug**: All logs (development)
- **info**: Important events (production)
- **warn**: Warning messages
- **error**: Error messages only

---

## ⚠️ SECURITY WARNINGS

1. **NEVER commit .env files to Git**
2. **Always use strong passwords in production**
3. **Change all default secrets**
4. **Use different secrets for each environment**
5. **Rotate secrets regularly**
6. **Use environment-specific .env files**
7. **Restrict file permissions (chmod 600 .env)**

---

## 📋 Checklist Before Deployment

- [ ] All secrets changed from defaults
- [ ] Strong passwords used (min 16 characters)
- [ ] JWT secrets are random & unique
- [ ] Gmail app password configured
- [ ] CORS origin set to production domain
- [ ] Database credentials secured
- [ ] Redis password set
- [ ] File upload path configured
- [ ] Log level set to 'info' or 'warn'
- [ ] .env file permissions restricted
- [ ] .env file NOT in Git

---

**Last Updated**: 2026-04-23  
**Version**: 1.0  
**Status**: Planning Phase
