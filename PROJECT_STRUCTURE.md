# PROJECT STRUCTURE - CRANIORA ACADEMY

## 📁 COMPLETE FOLDER STRUCTURE

```
craniora-academy/
│
├── backend/
│   ├── src/
│   │   ├── main.ts
│   │   ├── app.module.ts
│   │   │
│   │   ├── config/
│   │   │   ├── database.config.ts
│   │   │   ├── jwt.config.ts
│   │   │   ├── redis.config.ts
│   │   │   ├── email.config.ts
│   │   │   └── swagger.config.ts
│   │   │
│   │   ├── common/
│   │   │   ├── decorators/
│   │   │   │   ├── roles.decorator.ts
│   │   │   │   ├── current-user.decorator.ts
│   │   │   │   └── public.decorator.ts
│   │   │   │
│   │   │   ├── guards/
│   │   │   │   ├── jwt-auth.guard.ts
│   │   │   │   └── roles.guard.ts
│   │   │   │
│   │   │   ├── filters/
│   │   │   │   └── http-exception.filter.ts
│   │   │   │
│   │   │   ├── interceptors/
│   │   │   │   ├── transform.interceptor.ts
│   │   │   │   └── logging.interceptor.ts
│   │   │   │
│   │   │   ├── pipes/
│   │   │   │   └── validation.pipe.ts
│   │   │   │
│   │   │   └── interfaces/
│   │   │       ├── response.interface.ts
│   │   │       └── pagination.interface.ts
│   │   │
│   │   └── modules/
│   │       ├── auth/
│   │       ├── users/
│   │       ├── schedules/
│   │       ├── assignments/
│   │       ├── announcements/
│   │       ├── forum/
│   │       ├── treasury/
│   │       ├── attendance/
│   │       ├── documents/
│   │       ├── calendar/
│   │       ├── voting/
│   │       ├── notifications/
│   │       ├── email/
│   │       └── upload/
│   │
│   ├── uploads/
│   │   ├── photos/
│   │   ├── documents/
│   │   ├── assignments/
│   │   └── receipts/
│   │
│   ├── test/
│   │   ├── unit/
│   │   ├── integration/
│   │   └── e2e/
│   │
│   ├── .env
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   ├── tsconfig.json
│   ├── nest-cli.json
│   ├── Dockerfile
│   └── README.md
│
├── frontend/
│   ├── public/
│   │   ├── logo-craniora.png
│   │   └── favicon.ico
│   │
│   ├── src/
│   │   ├── main.tsx
│   │   ├── App.tsx
│   │   │
│   │   ├── components/
│   │   │   ├── ui/
│   │   │   ├── layout/
│   │   │   ├── auth/
│   │   │   ├── dashboard/
│   │   │   ├── schedule/
│   │   │   ├── assignment/
│   │   │   ├── announcement/
│   │   │   ├── forum/
│   │   │   ├── treasury/
│   │   │   ├── attendance/
│   │   │   ├── document/
│   │   │   ├── calendar/
│   │   │   ├── voting/
│   │   │   ├── directory/
│   │   │   └── common/
│   │   │
│   │   ├── pages/
│   │   │   ├── auth/
│   │   │   ├── DashboardPage.tsx
│   │   │   ├── SchedulePage.tsx
│   │   │   ├── AssignmentPage.tsx
│   │   │   ├── AnnouncementPage.tsx
│   │   │   ├── ForumPage.tsx
│   │   │   ├── TreasuryPage.tsx
│   │   │   ├── AttendancePage.tsx
│   │   │   ├── DocumentPage.tsx
│   │   │   ├── CalendarPage.tsx
│   │   │   ├── VotingPage.tsx
│   │   │   ├── DirectoryPage.tsx
│   │   │   ├── ProfilePage.tsx
│   │   │   └── NotFoundPage.tsx
│   │   │
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── store/
│   │   ├── lib/
│   │   ├── types/
│   │   └── styles/
│   │
│   ├── .env
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── components.json
│   ├── index.html
│   └── README.md
│
├── docs/
│   ├── PROJECT_PLAN.md
│   ├── DATABASE_SCHEMA.md
│   ├── API_ENDPOINTS.md
│   ├── IMPLEMENTATION_ROADMAP.md
│   ├── TECH_STACK.md
│   ├── USER_GUIDE.md
│   └── DEPLOYMENT_GUIDE.md
│
├── docker-compose.yml
├── nginx.conf
├── .gitignore
└── README.md
```

See full documentation for detailed structure.

---

**Last Updated**: 2026-04-23  
**Version**: 1.0  
**Status**: Planning Phase
