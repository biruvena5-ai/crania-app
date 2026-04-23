# 🧪 TESTING GUIDE - Frontend Only

## ✅ Frontend is Running!

**URL**: http://localhost:5173

---

## 🎯 What You Can Test

### 1. UI/UX Testing
- ✅ Login page design
- ✅ Register page design
- ✅ Responsive layout (resize browser)
- ✅ Color scheme (Navy Blue & Cream)
- ✅ Navigation menu
- ✅ Loading states
- ✅ Form validation

### 2. Pages Available
- ✅ Login page (/)
- ✅ Register page (/register)
- ✅ Dashboard (requires login - will show error)
- ✅ All other pages (requires backend)

---

## 🔧 Current Limitations (Frontend Only Mode)

❌ Cannot login (no backend API)
❌ Cannot register (no backend API)
❌ Cannot fetch data (no backend API)

---

## 💡 What You Can Do Now

### Option 1: Test UI Only
1. Open http://localhost:5173
2. See login page design
3. Try register page: http://localhost:5173/register
4. Check responsive design (resize browser)
5. Inspect colors and layout

### Option 2: Enable Full Testing

To test with full functionality, you need backend running.

**Quick Setup (30 minutes):**
1. Install PostgreSQL (see INSTALL_POSTGRESQL.md)
2. Run backend:
   ```bash
   cd C:\craniora\backend
   npm run seed
   npm run start:dev
   ```
3. Refresh frontend
4. Login with: admin@fkunp.ac.id / Admin123!

**Or Deploy to VPS (recommended):**
- Follow DEPLOY_QUICK.md
- Access via http://208.76.40.195

---

## 🎨 UI Testing Checklist

### Login Page
- [ ] Logo visible
- [ ] Email input field
- [ ] Password input field
- [ ] Login button
- [ ] Register link
- [ ] Responsive on mobile

### Register Page
- [ ] Full name input
- [ ] Email input
- [ ] NIM input (10 digits)
- [ ] Password input
- [ ] Password requirements shown
- [ ] Register button
- [ ] Login link
- [ ] Responsive on mobile

### Colors
- [ ] Primary: Navy Blue (#001B46)
- [ ] Secondary: Cream (#EBE6DD)
- [ ] Buttons: Navy Blue
- [ ] Background: Light Cream

### Responsive
- [ ] Desktop (1920px)
- [ ] Laptop (1366px)
- [ ] Tablet (768px)
- [ ] Mobile (375px)

---

## 📸 Screenshots

Take screenshots of:
1. Login page (desktop)
2. Login page (mobile)
3. Register page (desktop)
4. Register page (mobile)

---

## 🐛 Known Issues (Frontend Only)

1. **Login fails** - Expected, no backend
2. **API errors in console** - Expected, no backend
3. **Cannot access dashboard** - Expected, requires authentication

---

## ✅ Next Steps

### To Enable Full Testing:

**Easiest: Deploy to VPS**
```bash
# 1. Upload files with WinSCP
# 2. SSH to VPS
# 3. Run: bash deploy.sh
# 4. Access: http://208.76.40.195
```

**Or: Install PostgreSQL Locally**
```bash
# 1. Follow INSTALL_POSTGRESQL.md
# 2. Run backend
# 3. Test everything!
```

---

## 📞 Current Status

✅ Frontend running: http://localhost:5173
❌ Backend not running (expected)
⚠️ Limited testing available

**To unlock full testing, choose one:**
1. Install PostgreSQL locally (30 min)
2. Deploy to VPS (15 min)

---

**Last Updated**: 2026-04-23
**Status**: Frontend Only Mode
