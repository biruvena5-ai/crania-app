# DATABASE SCHEMA - CRANIORA ACADEMY

## 📊 DATABASE OVERVIEW

**Database Type**: PostgreSQL 15  
**ORM**: TypeORM  
**Naming Convention**: snake_case  
**Timestamps**: All tables include created_at and updated_at  
**Primary Keys**: UUID v4

---

## 📋 TABLE STRUCTURES

### 1. USERS TABLE

Menyimpan data semua pengguna (mahasiswa, moderator, bendahara)

```sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    nim VARCHAR(10) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    photo_url VARCHAR(500),
    role VARCHAR(50) NOT NULL DEFAULT 'mahasiswa',
    is_active BOOLEAN DEFAULT false,
    is_email_verified BOOLEAN DEFAULT false,
    email_verification_token VARCHAR(255),
    password_reset_token VARCHAR(255),
    password_reset_expires TIMESTAMP,
    last_login TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    CONSTRAINT chk_role CHECK (role IN ('admin', 'moderator', 'bendahara', 'mahasiswa'))
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_nim ON users(nim);
CREATE INDEX idx_users_role ON users(role);
```

**Fields Explanation:**
- id: Primary key (UUID)
- email: Email mahasiswa (unique)
- nim: Nomor Induk Mahasiswa (10 digit, unique)
- password: Hashed password (bcrypt)
- full_name: Nama lengkap mahasiswa
- photo_url: URL foto profil
- role: Role user (admin, moderator, bendahara, mahasiswa)
- is_active: Status aktif user
- is_email_verified: Status verifikasi email

See full documentation in the file for complete schema details.

---

**Last Updated**: 2026-04-23  
**Version**: 1.0  
**Status**: Planning Phase
