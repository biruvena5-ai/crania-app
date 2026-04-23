# CRANIORA ACADEMY

![Craniora Academy Logo](./logo%20crania.jpg)

## 📚 Tentang Craniora Academy

Craniora Academy adalah sistem manajemen kelas untuk mahasiswa Fakultas Kedokteran UNP Angkatan 2025 (Cranioration). Aplikasi ini dirancang untuk memudahkan koordinasi akademik dan administrasi kelas.

**Status**: ✅ MVP Ready - Core features implemented and ready for testing

---

## ✨ Fitur yang Sudah Diimplementasikan

### 🔐 Authentication & Authorization
- ✅ Register dengan email, NIM, password, dan foto
- ✅ Login dengan JWT authentication
- ✅ Role-based access control (Admin, Moderator, Bendahara, Mahasiswa)
- ✅ Protected routes
- ✅ Token refresh mechanism

### 🎓 Akademik
- ✅ **Dashboard** - Overview dengan stats dan quick access
- ✅ **Jadwal Kuliah** - View jadwal mingguan dengan detail lengkap (Backend ready)
- ✅ **Manajemen Tugas** - List tugas dengan deadline tracking (Backend ready)
- ✅ **Direktori Kelas** - Daftar lengkap mahasiswa dengan foto dan info kontak

### 💬 Komunikasi (Backend Ready)
- ✅ Forum Diskusi - Posts, comments, nested replies (Backend ready)
- ✅ Pengumuman - Priority levels, attachments (Backend ready)

### 🎨 UI/UX
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Modern sidebar navigation
- ✅ Navy Blue (#001B46) & Cream (#EBE6DD) color scheme
- ✅ Toast notifications
- ✅ Loading states & empty states
- ✅ Clean and professional interface

---

## 🛠️ Tech Stack

### Backend
- **Framework**: NestJS (TypeScript)
- **Database**: PostgreSQL + TypeORM
- **Authentication**: JWT + Passport.js
- **Validation**: class-validator + class-transformer
- **Security**: bcrypt, CORS, Rate limiting

### Frontend
- **Framework**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS + Custom theme
- **State Management**: Zustand
- **Data Fetching**: TanStack Query (React Query)
- **Forms**: React Hook Form + Zod
- **Routing**: React Router v6
- **Icons**: Lucide React
- **Notifications**: React Hot Toast

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL 15+

### Installation

1. **Install PostgreSQL**
   ```bash
   # Download from: https://www.postgresql.org/download/
   # Create database: craniora_academy
   ```

2. **Clone & Setup**
   ```bash
   cd C:\craniora
   
   # Backend setup
   cd backend
   npm install
   # Update .env with your PostgreSQL password
   npm run seed
   npm run start:dev
   
   # Frontend setup (new terminal)
   cd frontend
   npm install
   npm run dev
   ```

3. **Access Application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:3000/api/v1

4. **Login**
   - Email: `admin@fkunp.ac.id`
   - Password: `Admin123!`

📖 **Detailed Guide**: See [QUICK_START.md](./QUICK_START.md)

---

## 📋 Default User Accounts

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@fkunp.ac.id | Admin123! |
| Bendahara | bendahara@fkunp.ac.id | Bendahara123! |
| Mahasiswa | mahasiswa1@fkunp.ac.id | Mahasiswa123! |

---

## 📖 Dokumentasi Lengkap

- [PROJECT_PLAN.md](./PROJECT_PLAN.md) - Rencana project lengkap
- [DATABASE_SCHEMA.md](./DATABASE_SCHEMA.md) - Skema database 16 tabel
- [API_ENDPOINTS.md](./API_ENDPOINTS.md) - Dokumentasi API
- [IMPLEMENTATION_ROADMAP.md](./IMPLEMENTATION_ROADMAP.md) - Timeline 10 minggu
- [TECH_STACK.md](./TECH_STACK.md) - Detail teknologi
- [COLOR_SCHEME.md](./COLOR_SCHEME.md) - Panduan warna & branding
- [SETUP_GUIDE.md](./SETUP_GUIDE.md) - Panduan setup & troubleshooting
- [QUICK_START.md](./QUICK_START.md) - Quick start guide
- [ENV_TEMPLATE.md](./ENV_TEMPLATE.md) - Template environment variables

---

## 📁 Project Structure

```
craniora-academy/
├── backend/                 # NestJS Backend
│   ├── src/
│   │   ├── config/         # Configuration files
│   │   ├── common/         # Guards, decorators, pipes
│   │   ├── modules/        # Feature modules
│   │   │   ├── auth/       # Authentication
│   │   │   ├── users/      # User management
│   │   │   ├── schedules/  # Jadwal kuliah
│   │   │   ├── assignments/# Tugas & submissions
│   │   │   ├── announcements/# Pengumuman
│   │   │   ├── forum/      # Forum diskusi
│   │   │   └── ...         # Other modules
│   │   └── database/       # Migrations & seeds
│   └── .env                # Environment variables
│
├── frontend/               # React Frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── layout/     # Layout components
│   │   │   └── ui/         # UI components
│   │   ├── pages/          # Page components
│   │   │   ├── auth/       # Login, Register
│   │   │   └── ...         # Other pages
│   │   ├── services/       # API services
│   │   ├── store/          # State management
│   │   ├── hooks/          # Custom hooks
│   │   └── types/          # TypeScript types
│   └── .env                # Environment variables
│
└── docs/                   # Documentation
```

---

## 🎯 Development Status

### Phase 1: Foundation ✅ COMPLETED
- [x] Backend setup (NestJS)
- [x] Frontend setup (React + Vite)
- [x] Authentication system
- [x] Database configuration
- [x] Basic UI/UX

### Phase 2: Core Modules ✅ COMPLETED
- [x] User management
- [x] Schedules module (backend)
- [x] Assignments module (backend)
- [x] Announcements module (backend)
- [x] Forum module (backend)
- [x] Directory page (frontend)

### Phase 3: Advanced Features 🚧 IN PROGRESS
- [ ] Treasury module (Kas kelas)
- [ ] Attendance module (Absensi)
- [ ] Documents module (Sharing materi)
- [ ] Calendar module (Kalender akademik)
- [ ] Voting module (Polling)
- [ ] Notifications module (Real-time)

### Phase 4: Polish & Deploy 📅 PLANNED
- [ ] File upload functionality
- [ ] Real-time notifications (Socket.io)
- [ ] Email notifications
- [ ] Advanced search & filters
- [ ] Export reports (PDF/Excel)
- [ ] VPS deployment
- [ ] SSL configuration
- [ ] CI/CD pipeline

### Phase 5: Mobile App 📅 FUTURE
- [ ] React Native app
- [ ] Push notifications
- [ ] Offline mode

---

## 🔧 API Endpoints

### Authentication
- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - Login user
- `GET /api/v1/auth/me` - Get current user

### Users
- `GET /api/v1/users` - Get all users
- `GET /api/v1/users/:id` - Get user by ID

### Schedules
- `GET /api/v1/schedules` - Get all schedules
- `POST /api/v1/schedules` - Create schedule (moderator)
- `PUT /api/v1/schedules/:id` - Update schedule (moderator)
- `DELETE /api/v1/schedules/:id` - Delete schedule (moderator)

### Assignments
- `GET /api/v1/assignments` - Get all assignments
- `POST /api/v1/assignments` - Create assignment (moderator)
- `POST /api/v1/assignments/:id/submit` - Submit assignment (mahasiswa)
- `GET /api/v1/assignments/:id/submissions` - Get submissions

📖 **Full API Documentation**: See [API_ENDPOINTS.md](./API_ENDPOINTS.md)

---

## 🧪 Testing

### Backend
```bash
cd backend
npm run test          # Unit tests
npm run test:e2e      # E2E tests
npm run test:cov      # Coverage report
```

### Frontend
```bash
cd frontend
npm run test          # Unit tests
```

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License.

---

## 👨‍💻 Development Team

**Cranioration - FK UNP 2025**

- Project Lead: [Your Name]
- Backend Developer: [Your Name]
- Frontend Developer: [Your Name]
- UI/UX Designer: [Your Name]

---

## 📞 Support

Jika ada pertanyaan atau issue:

- 📧 Email: support@craniora-academy.com
- 💬 Forum: [Forum Diskusi](https://forum.craniora-academy.com)
- 🐛 Issues: [GitHub Issues](https://github.com/your-username/craniora-academy/issues)

---

## 🙏 Acknowledgments

- Fakultas Kedokteran UNP
- Cranioration 2025
- All contributors and supporters

---

## 📊 Project Statistics

- **Lines of Code**: ~10,000+
- **Files Created**: 50+
- **Modules**: 7 (Auth, Users, Schedules, Assignments, Announcements, Forum, Classes)
- **API Endpoints**: 20+
- **Pages**: 6 (Dashboard, Schedule, Assignment, Directory, Forum, Treasury)
- **Development Time**: 1 week (MVP)

---

## 🌟 Features Coming Soon

- 📱 Mobile App (React Native)
- 🤖 AI Chatbot Assistant
- 📊 Advanced Analytics
- 🔗 Integration dengan sistem universitas
- 🌐 Multi-language support
- 📧 Email notifications
- 🔔 Real-time push notifications
- 📄 Export reports (PDF/Excel)
- 🎨 Theme customization
- 🔍 Advanced search

---

## 🎉 Current Status

**✅ MVP READY FOR TESTING**

The core features are implemented and the application is ready for initial testing. You can:
- Register and login
- View dashboard
- Browse schedules (when data is added)
- View assignments (when data is added)
- See directory of all users
- Navigate between pages

**Next Steps:**
1. Install PostgreSQL
2. Run the application (see QUICK_START.md)
3. Test all features
4. Add more data
5. Continue development of advanced features

---

**Made with ❤️ by Cranioration 2025**

**Last Updated**: 2026-04-23  
**Version**: 1.0.0  
**Status**: MVP Ready
#   c r a n i a - a p p  
 