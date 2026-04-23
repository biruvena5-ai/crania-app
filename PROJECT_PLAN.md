# CRANIORA ACADEMY - PROJECT PLAN

## 📋 OVERVIEW

**Nama Aplikasi**: Craniora Academy  
**Target User**: Mahasiswa Fakultas Kedokteran UNP Angkatan 2025  
**Tujuan**: Sistem manajemen kelas untuk memudahkan koordinasi akademik dan administrasi kelas  
**Platform**: Web Application + Mobile Application (React Native)  
**Timeline**: 10-12 Minggu (Backend + Web Frontend)

---

## 🎯 FITUR UTAMA

### 1. Manajemen Jadwal
- View jadwal mingguan/bulanan
- CRUD jadwal (moderator only)
- Export jadwal ke calendar
- Reminder notifications

### 2. Manajemen Tugas
- List tugas dengan filter & sorting
- Submit tugas (upload file)
- Track status submission
- Deadline reminders
- CRUD tugas (moderator only)

### 3. Direktori Kelas
- Daftar semua mahasiswa dengan foto
- Search & filter mahasiswa
- Contact information
- Role badges

### 4. Uang Kas
- Dashboard kas (pemasukan, pengeluaran, saldo)
- History transaksi
- Upload bukti pembayaran
- Verifikasi pembayaran (bendahara)
- Laporan keuangan (export PDF/Excel)
- Grafik visualisasi

### 5. Pengumuman
- Create & manage announcements
- Priority levels (low, medium, high, urgent)
- Attachment support
- Push notifications
- Mark as read/unread

### 6. Forum Diskusi
- Create posts dengan categories
- Comment & nested replies
- Mention users (@username)
- Pin important posts
- Rich text editor
- Search functionality

### 7. Absensi
- Manual input (moderator)
- QR code check-in
- History & statistics
- Export attendance report

### 8. Kalender Akademik
- Integrated calendar view
- Multiple event types (ujian, praktikum, acara, deadline)
- Sync dengan jadwal & tugas
- Export/import events

### 9. Sharing Materi/Dokumen
- Upload files (PDF, DOC, PPT, etc.)
- Organize by category/subject
- Search & filter
- Preview & download

### 10. Sistem Notifikasi
- Real-time push notifications
- Email notifications
- Notification center in-app
- Customizable preferences

### 11. Sistem Voting
- Create polls dengan multiple options
- Anonymous/public voting
- Real-time results
- Deadline voting
- Export results

---

## 👥 USER ROLES & PERMISSIONS

### Admin/Moderator (Perangkat Kelas)
- ✅ Full CRUD semua fitur
- ✅ Approve/reject kas kelas
- ✅ Pin/unpin forum posts
- ✅ Manage users (activate/deactivate)
- ✅ View analytics & reports
- ✅ Manage schedules, assignments, announcements

### Bendahara
- ✅ Full access treasury management
- ✅ Verify payments
- ✅ Generate financial reports
- ✅ View all financial data
- ✅ Approve/reject transactions

### Mahasiswa
- ✅ View jadwal, tugas, pengumuman, direktori
- ✅ Submit tugas
- ✅ Post & comment di forum
- ✅ View kas kelas (read-only)
- ✅ Upload payment proof
- ✅ Vote pada polling
- ❌ Cannot create/edit/delete (except own forum posts/comments)

---

## 🛠️ TECH STACK

### Backend
- **Framework**: NestJS (TypeScript)
- **Database**: PostgreSQL
- **ORM**: TypeORM
- **Cache**: Redis
- **Authentication**: JWT + Passport.js
- **Email**: Nodemailer + Gmail SMTP
- **File Upload**: Multer + Sharp
- **Real-time**: Socket.io
- **Validation**: class-validator + class-transformer
- **Documentation**: Swagger/OpenAPI

### Frontend Web
- **Framework**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS + shadcn/ui
- **State Management**: Zustand
- **Data Fetching**: TanStack Query (React Query v5)
- **Forms**: React Hook Form + Zod
- **Routing**: React Router v6
- **Icons**: Lucide React
- **Charts**: Recharts
- **Rich Text**: Tiptap
- **Date**: date-fns + react-day-picker
- **Notifications**: React Hot Toast

### DevOps
- **Containerization**: Docker + Docker Compose
- **Web Server**: Nginx
- **Process Manager**: PM2
- **CI/CD**: GitHub Actions
- **SSL**: Let's Encrypt

---

## 📊 IMPLEMENTATION ROADMAP

### PHASE 1: Backend Foundation (Week 1)
- ✅ Setup NestJS project
- ✅ Configure PostgreSQL + TypeORM
- ✅ Configure Redis
- ✅ Create User entity & module
- ✅ Implement authentication (register, login, JWT)
- ✅ Implement email service (verification, forgot password)
- ✅ Create role-based guards
- ✅ Setup file upload service
- ✅ Create Swagger documentation

**Deliverables**: Working authentication API with email verification

---

### PHASE 2: Core Modules Backend (Week 2)
- ✅ Create Schedule module (CRUD)
- ✅ Create Assignment module (CRUD + submission)
- ✅ Create Announcement module (CRUD)
- ✅ Create Directory endpoint
- ✅ Implement pagination & filtering
- ✅ Add validation for all DTOs

**Deliverables**: 4 core modules with tested endpoints

---

### PHASE 3: Frontend Foundation (Week 3)
- ✅ Setup React + Vite + TypeScript
- ✅ Configure Tailwind CSS + shadcn/ui
- ✅ Setup React Router
- ✅ Create layout components
- ✅ Implement authentication pages
- ✅ Setup Zustand stores
- ✅ Configure axios with interceptors
- ✅ Implement protected routes

**Deliverables**: Working authentication UI with layout structure

---

### PHASE 4: Core Features Frontend (Week 4)
- ✅ Dashboard page
- ✅ Schedule page
- ✅ Assignment page
- ✅ Announcement page
- ✅ Directory page
- ✅ Profile page

**Deliverables**: 6 main pages with CRUD operations

---

### PHASE 5: Advanced Modules Backend (Week 5)
- ✅ Create Forum module
- ✅ Create Treasury module
- ✅ Create Attendance module
- ✅ Create Document module
- ✅ Create Calendar module
- ✅ Create Voting module
- ✅ Implement search functionality

**Deliverables**: 6 advanced modules with tested endpoints

---

### PHASE 6: Advanced Features Frontend (Week 6)
- ✅ Forum page
- ✅ Treasury page
- ✅ Attendance page
- ✅ Document page
- ✅ Calendar page
- ✅ Voting page
- ✅ Rich text editor
- ✅ Charts for treasury

**Deliverables**: All advanced features functional

---

### PHASE 7: Real-time & Notifications (Week 7)
- ✅ Setup Socket.io gateway
- ✅ Create notification service
- ✅ Implement notification triggers
- ✅ Frontend Socket.io client
- ✅ Notification bell with dropdown
- ✅ Real-time updates
- ✅ Email notifications

**Deliverables**: Real-time notifications working

---

### PHASE 8: Polish & Optimization (Week 8)
- ✅ UI/UX improvements
- ✅ Responsive design
- ✅ Performance optimization
- ✅ SEO optimization
- ✅ Accessibility improvements
- ✅ Error handling
- ✅ Search functionality
- ✅ Export functionality

**Deliverables**: Polished, responsive, optimized app

---

### PHASE 9: Testing & Bug Fixes (Week 9)
- ✅ Backend unit tests
- ✅ Backend integration tests
- ✅ Backend E2E tests
- ✅ Frontend unit tests
- ✅ Frontend integration tests
- ✅ Manual testing
- ✅ Security audit
- ✅ Performance testing

**Deliverables**: Test coverage > 70%, bugs fixed

---

### PHASE 10: Deployment & Documentation (Week 10)
- ✅ Setup Docker containers
- ✅ Configure Nginx + SSL
- ✅ Deploy to VPS
- ✅ Setup PM2
- ✅ Configure backups
- ✅ Setup monitoring
- ✅ Write documentation
- ✅ Setup CI/CD

**Deliverables**: App deployed to production

---

## 🎨 UI/UX DESIGN CONCEPT

### Color Scheme
- **Primary**: Navy Blue (#001B46) - trust, professionalism, medical authority
- **Secondary**: Cream (#EBE6DD) - warmth, elegance, sophistication
- **Accent**: Orange (#F97316) - energy, notifications
- **Success**: Green (#10B981)
- **Warning**: Yellow (#F59E0B)
- **Error**: Red (#EF4444)
- **Neutral**: Gray scale (#F9FAFB to #111827)

### Layout Structure
```
┌─────────────────────────────────────────────────┐
│  Navbar (Logo, Search, Notifications, Profile)  │
├──────────┬──────────────────────────────────────┤
│          │                                       │
│ Sidebar  │         Main Content Area            │
│          │                                       │
│ - Home   │  ┌─────────────────────────────┐    │
│ - Jadwal │  │                             │    │
│ - Tugas  │  │      Page Content           │    │
│ - Forum  │  │                             │    │
│ - Kas    │  │                             │    │
│ - ...    │  └─────────────────────────────┘    │
│          │                                       │
└──────────┴──────────────────────────────────────┘
```

### Key UI Components
- Dashboard cards with stats & icons
- Calendar widget in sidebar
- Notification dropdown with badge
- Sortable & filterable data tables
- Modal forms for create/edit
- Toast notifications for feedback
- Skeleton loading states
- Empty states with illustrations
- Mobile-first responsive design

---

## 🔐 AUTHENTICATION FLOW

### Register Flow
1. User fills form (email, NIM, password, full_name, photo)
2. Backend validates & hashes password
3. Create user (is_active: false)
4. Send verification email
5. User clicks link in email
6. Backend verifies token & activates user
7. Redirect to login

### Login Flow
1. User enters email/NIM + password
2. Backend validates credentials
3. Check if user is_active
4. Generate JWT access token (15min) + refresh token (7 days)
5. Return tokens + user data
6. Frontend stores tokens
7. Redirect to dashboard

### Forgot Password Flow
1. User enters email
2. Backend checks if email exists
3. Generate reset token (valid 1 hour)
4. Send reset link via email
5. User clicks link
6. Frontend shows reset password form
7. User enters new password
8. Backend validates token & updates password
9. Redirect to login

### Token Refresh Flow
1. Access token expires
2. Frontend detects 401
3. Call refresh endpoint with refresh token
4. Backend validates refresh token
5. Generate new access token
6. Retry original request

---

## 📦 DEPLOYMENT STRATEGY

### VPS Requirements
- **CPU**: 2-4 cores
- **RAM**: 4-8 GB
- **Storage**: 50-100 GB SSD
- **Bandwidth**: Unlimited atau minimal 1TB/bulan

### Domain Structure
- `craniora-academy.com` → Frontend Web
- `api.craniora-academy.com` → Backend API

### Deployment Steps
1. Install Docker & Docker Compose
2. Setup Nginx as reverse proxy
3. Configure SSL certificate (Let's Encrypt)
4. Setup PostgreSQL container
5. Setup Redis container
6. Deploy backend container
7. Deploy frontend (static files via Nginx)
8. Setup PM2 for process management
9. Configure automated database backups
10. Setup monitoring & logging

### CI/CD Pipeline
- GitHub Actions for automated testing
- Auto-deploy to VPS on push to main branch
- Automated database migrations
- Health checks & rollback on failure

---

## 🔒 SECURITY CONSIDERATIONS

1. ✅ Password hashing (bcrypt)
2. ✅ JWT with refresh tokens
3. ✅ Rate limiting (prevent brute force)
4. ✅ Input validation & sanitization
5. ✅ SQL injection prevention (ORM)
6. ✅ XSS prevention
7. ✅ CORS configuration
8. ✅ File upload validation (type, size)
9. ✅ HTTPS only
10. ✅ Environment variables for secrets

---

## 📈 SUCCESS METRICS

### Technical Metrics
- API response time < 200ms
- Page load time < 2s
- Test coverage > 70%
- Zero critical security vulnerabilities
- 99.9% uptime

### User Metrics
- User registration rate
- Daily active users
- Feature adoption rate
- User satisfaction score
- Bug report frequency

---

## 📝 NOTES

- Prioritas: Backend + Web Frontend dulu, Mobile menyusul
- Database: PostgreSQL (relational, robust)
- Email: Gmail SMTP (gratis, 500 emails/day)
- File Storage: Local VPS (untuk MVP)
- Real-time: Socket.io (notifications, live updates)
- Testing: Unit + Integration + E2E
- Documentation: Swagger (API) + User Guide

---

## 📞 SUPPORT & MAINTENANCE

### Post-Launch Support
- Bug fixes & patches
- Feature enhancements
- Performance monitoring
- Security updates
- Database backups
- User support

### Maintenance Schedule
- Daily: Automated backups
- Weekly: Performance monitoring
- Monthly: Security audits
- Quarterly: Feature updates

---

**Last Updated**: 2026-04-23  
**Version**: 1.0  
**Status**: Planning Phase
