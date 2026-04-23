# API ENDPOINTS - CRANIORA ACADEMY

## 🌐 API OVERVIEW

**Base URL**: `http://localhost:3000/api/v1` (development)  
**Base URL**: `https://api.craniora-academy.com/api/v1` (production)  
**Authentication**: JWT Bearer Token  
**Content-Type**: `application/json`  
**API Version**: v1

---

## 🔐 AUTHENTICATION ENDPOINTS

### POST /auth/register
Register user baru

**Request Body:**
```json
{
  "email": "mahasiswa@fkunp.ac.id",
  "nim": "2025000001",
  "password": "SecurePass123!",
  "full_name": "Nama Lengkap",
  "photo": "base64_encoded_image_or_file"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Registration successful. Please check your email for verification.",
  "data": {
    "user": {
      "id": "uuid",
      "email": "mahasiswa@fkunp.ac.id",
      "nim": "2025000001",
      "full_name": "Nama Lengkap",
      "role": "mahasiswa",
      "is_active": false
    }
  }
}
```

---

### POST /auth/login
Login user

**Request Body:**
```json
{
  "email": "mahasiswa@fkunp.ac.id",
  "password": "SecurePass123!"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "access_token": "jwt_access_token",
    "refresh_token": "jwt_refresh_token",
    "user": {
      "id": "uuid",
      "email": "mahasiswa@fkunp.ac.id",
      "nim": "2025000001",
      "full_name": "Nama Lengkap",
      "photo_url": "https://...",
      "role": "mahasiswa"
    }
  }
}
```

---

### POST /auth/logout
Logout user

**Headers:**
```
Authorization: Bearer {access_token}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Logout successful"
}
```

---

### POST /auth/refresh-token
Refresh access token

**Request Body:**
```json
{
  "refresh_token": "jwt_refresh_token"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "access_token": "new_jwt_access_token"
  }
}
```

---

### GET /auth/me
Get current user info

**Headers:**
```
Authorization: Bearer {access_token}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "email": "mahasiswa@fkunp.ac.id",
      "nim": "2025000001",
      "full_name": "Nama Lengkap",
      "photo_url": "https://...",
      "role": "mahasiswa",
      "is_active": true,
      "created_at": "2025-01-01T00:00:00Z"
    }
  }
}
```

---

### POST /auth/forgot-password
Request password reset

**Request Body:**
```json
{
  "email": "mahasiswa@fkunp.ac.id"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Password reset link has been sent to your email"
}
```

---

### POST /auth/reset-password
Reset password dengan token

**Request Body:**
```json
{
  "token": "reset_token_from_email",
  "new_password": "NewSecurePass123!"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Password has been reset successfully"
}
```

---

### GET /auth/verify-email/:token
Verify email dengan token

**Response (200):**
```json
{
  "success": true,
  "message": "Email verified successfully"
}
```

---

## 👥 USERS ENDPOINTS

### GET /users
Get all users (with pagination)

**Headers:**
```
Authorization: Bearer {access_token}
```

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 20)
- `role` (optional): Filter by role
- `search` (optional): Search by name/email/nim

**Response (200):**
```json
{
  "success": true,
  "data": {
    "users": [
      {
        "id": "uuid",
        "email": "mahasiswa@fkunp.ac.id",
        "nim": "2025000001",
        "full_name": "Nama Lengkap",
        "photo_url": "https://...",
        "role": "mahasiswa",
        "is_active": true
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 100,
      "total_pages": 5
    }
  }
}
```

---

### GET /users/:id
Get user by ID

**Headers:**
```
Authorization: Bearer {access_token}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "email": "mahasiswa@fkunp.ac.id",
      "nim": "2025000001",
      "full_name": "Nama Lengkap",
      "photo_url": "https://...",
      "role": "mahasiswa",
      "is_active": true,
      "created_at": "2025-01-01T00:00:00Z"
    }
  }
}
```

---

### PUT /users/:id
Update user (moderator only atau own profile)

**Headers:**
```
Authorization: Bearer {access_token}
```

**Request Body:**
```json
{
  "full_name": "Nama Baru",
  "photo": "base64_encoded_image_or_file"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "User updated successfully",
  "data": {
    "user": {
      "id": "uuid",
      "full_name": "Nama Baru",
      "photo_url": "https://..."
    }
  }
}
```

---

### DELETE /users/:id
Delete user (moderator only)

**Headers:**
```
Authorization: Bearer {access_token}
```

**Response (200):**
```json
{
  "success": true,
  "message": "User deleted successfully"
}
```

---

## 📅 SCHEDULES ENDPOINTS

### GET /schedules
Get all schedules

**Headers:**
```
Authorization: Bearer {access_token}
```

**Query Parameters:**
- `day` (optional): Filter by day (senin, selasa, etc.)
- `subject` (optional): Filter by subject name

**Response (200):**
```json
{
  "success": true,
  "data": {
    "schedules": [
      {
        "id": "uuid",
        "subject_name": "Anatomi",
        "lecturer_name": "Dr. John Doe",
        "day_of_week": "senin",
        "start_time": "08:00:00",
        "end_time": "10:00:00",
        "room_location": "Ruang 101",
        "notes": "Bawa jas lab",
        "created_by": {
          "id": "uuid",
          "full_name": "Admin"
        },
        "created_at": "2025-01-01T00:00:00Z"
      }
    ]
  }
}
```

---

### POST /schedules
Create schedule (moderator only)

**Headers:**
```
Authorization: Bearer {access_token}
```

**Request Body:**
```json
{
  "subject_name": "Anatomi",
  "lecturer_name": "Dr. John Doe",
  "day_of_week": "senin",
  "start_time": "08:00",
  "end_time": "10:00",
  "room_location": "Ruang 101",
  "notes": "Bawa jas lab"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Schedule created successfully",
  "data": {
    "schedule": {
      "id": "uuid",
      "subject_name": "Anatomi",
      "day_of_week": "senin",
      "start_time": "08:00:00",
      "end_time": "10:00:00"
    }
  }
}
```

---

### PUT /schedules/:id
Update schedule (moderator only)

**Headers:**
```
Authorization: Bearer {access_token}
```

**Request Body:**
```json
{
  "room_location": "Ruang 102",
  "notes": "Ruangan pindah"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Schedule updated successfully"
}
```

---

### DELETE /schedules/:id
Delete schedule (moderator only)

**Headers:**
```
Authorization: Bearer {access_token}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Schedule deleted successfully"
}
```

---

## 📝 ASSIGNMENTS ENDPOINTS

### GET /assignments
Get all assignments

**Headers:**
```
Authorization: Bearer {access_token}
```

**Query Parameters:**
- `page` (optional): Page number
- `limit` (optional): Items per page
- `subject` (optional): Filter by subject
- `status` (optional): Filter by status (pending, submitted, late)

**Response (200):**
```json
{
  "success": true,
  "data": {
    "assignments": [
      {
        "id": "uuid",
        "title": "Tugas Anatomi 1",
        "description": "Buat laporan tentang...",
        "subject": "Anatomi",
        "due_date": "2025-02-01T23:59:59Z",
        "attachment_url": "https://...",
        "created_by": {
          "id": "uuid",
          "full_name": "Admin"
        },
        "submission_status": "pending",
        "created_at": "2025-01-01T00:00:00Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 50
    }
  }
}
```

---

### GET /assignments/:id
Get assignment detail

**Headers:**
```
Authorization: Bearer {access_token}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "assignment": {
      "id": "uuid",
      "title": "Tugas Anatomi 1",
      "description": "Buat laporan tentang...",
      "subject": "Anatomi",
      "due_date": "2025-02-01T23:59:59Z",
      "attachment_url": "https://...",
      "created_by": {
        "id": "uuid",
        "full_name": "Admin"
      },
      "my_submission": {
        "id": "uuid",
        "submission_url": "https://...",
        "submitted_at": "2025-01-15T10:00:00Z",
        "notes": "Sudah selesai"
      },
      "total_submissions": 45,
      "created_at": "2025-01-01T00:00:00Z"
    }
  }
}
```

---

### POST /assignments
Create assignment (moderator only)

**Headers:**
```
Authorization: Bearer {access_token}
```

**Request Body:**
```json
{
  "title": "Tugas Anatomi 1",
  "description": "Buat laporan tentang...",
  "subject": "Anatomi",
  "due_date": "2025-02-01T23:59:59Z",
  "attachment": "file_upload"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Assignment created successfully",
  "data": {
    "assignment": {
      "id": "uuid",
      "title": "Tugas Anatomi 1",
      "due_date": "2025-02-01T23:59:59Z"
    }
  }
}
```

---

### POST /assignments/:id/submit
Submit assignment (mahasiswa)

**Headers:**
```
Authorization: Bearer {access_token}
```

**Request Body:**
```json
{
  "submission_file": "file_upload",
  "notes": "Sudah selesai"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Assignment submitted successfully",
  "data": {
    "submission": {
      "id": "uuid",
      "assignment_id": "uuid",
      "submission_url": "https://...",
      "submitted_at": "2025-01-15T10:00:00Z"
    }
  }
}
```

---

## 📢 ANNOUNCEMENTS ENDPOINTS

### GET /announcements
Get all announcements

**Headers:**
```
Authorization: Bearer {access_token}
```

**Query Parameters:**
- `page` (optional): Page number
- `limit` (optional): Items per page
- `priority` (optional): Filter by priority

**Response (200):**
```json
{
  "success": true,
  "data": {
    "announcements": [
      {
        "id": "uuid",
        "title": "Pengumuman Penting",
        "content": "Besok ada ujian...",
        "priority": "high",
        "attachment_url": "https://...",
        "created_by": {
          "id": "uuid",
          "full_name": "Admin"
        },
        "created_at": "2025-01-01T00:00:00Z"
      }
    ]
  }
}
```

---

## 💬 FORUM ENDPOINTS

### GET /forum/posts
Get all forum posts

**Headers:**
```
Authorization: Bearer {access_token}
```

**Query Parameters:**
- `page` (optional): Page number
- `limit` (optional): Items per page
- `category` (optional): Filter by category
- `search` (optional): Search in title/content

**Response (200):**
```json
{
  "success": true,
  "data": {
    "posts": [
      {
        "id": "uuid",
        "title": "Diskusi Anatomi",
        "content": "Ada yang bisa bantu...",
        "category": "tanya-jawab",
        "is_pinned": false,
        "views_count": 25,
        "comments_count": 5,
        "author": {
          "id": "uuid",
          "full_name": "Mahasiswa A",
          "photo_url": "https://..."
        },
        "created_at": "2025-01-01T00:00:00Z"
      }
    ]
  }
}
```

---

## 💰 TREASURY ENDPOINTS

### GET /treasury/transactions
Get all transactions

**Headers:**
```
Authorization: Bearer {access_token}
```

**Query Parameters:**
- `page` (optional): Page number
- `type` (optional): Filter by type (pemasukan/pengeluaran)
- `status` (optional): Filter by status
- `start_date` (optional): Filter from date
- `end_date` (optional): Filter to date

**Response (200):**
```json
{
  "success": true,
  "data": {
    "transactions": [
      {
        "id": "uuid",
        "type": "pemasukan",
        "amount": 50000,
        "description": "Kas bulanan Januari",
        "category": "kas bulanan",
        "date": "2025-01-01",
        "status": "approved",
        "created_by": {
          "id": "uuid",
          "full_name": "Bendahara"
        }
      }
    ],
    "summary": {
      "total_pemasukan": 5000000,
      "total_pengeluaran": 2000000,
      "saldo": 3000000
    }
  }
}
```

---

## 📊 ATTENDANCE ENDPOINTS

### GET /attendance
Get attendance records

**Headers:**
```
Authorization: Bearer {access_token}
```

**Query Parameters:**
- `user_id` (optional): Filter by user
- `start_date` (optional): Filter from date
- `end_date` (optional): Filter to date
- `status` (optional): Filter by status

**Response (200):**
```json
{
  "success": true,
  "data": {
    "attendance": [
      {
        "id": "uuid",
        "user": {
          "id": "uuid",
          "full_name": "Mahasiswa A",
          "nim": "2025000001"
        },
        "schedule": {
          "id": "uuid",
          "subject_name": "Anatomi"
        },
        "date": "2025-01-15",
        "status": "hadir",
        "notes": null
      }
    ]
  }
}
```

---

## 📄 DOCUMENTS ENDPOINTS

### GET /documents
Get all documents

**Headers:**
```
Authorization: Bearer {access_token}
```

**Query Parameters:**
- `page` (optional): Page number
- `category` (optional): Filter by category
- `search` (optional): Search in title

**Response (200):**
```json
{
  "success": true,
  "data": {
    "documents": [
      {
        "id": "uuid",
        "title": "Modul Anatomi Bab 1",
        "description": "Materi tentang...",
        "file_url": "https://...",
        "file_type": "pdf",
        "file_size": 2048576,
        "category": "modul",
        "uploaded_by": {
          "id": "uuid",
          "full_name": "Admin"
        },
        "download_count": 45,
        "created_at": "2025-01-01T00:00:00Z"
      }
    ]
  }
}
```

---

## 📅 CALENDAR ENDPOINTS

### GET /calendar/events
Get calendar events

**Headers:**
```
Authorization: Bearer {access_token}
```

**Query Parameters:**
- `start_date` (optional): Filter from date
- `end_date` (optional): Filter to date
- `event_type` (optional): Filter by type

**Response (200):**
```json
{
  "success": true,
  "data": {
    "events": [
      {
        "id": "uuid",
        "title": "Ujian Anatomi",
        "description": "Ujian tengah semester",
        "event_date": "2025-02-15",
        "event_time": "08:00:00",
        "event_type": "ujian",
        "location": "Ruang 101",
        "created_by": {
          "id": "uuid",
          "full_name": "Admin"
        }
      }
    ]
  }
}
```

---

## 🗳️ VOTING ENDPOINTS

### GET /voting/polls
Get all polls

**Headers:**
```
Authorization: Bearer {access_token}
```

**Query Parameters:**
- `is_active` (optional): Filter by active status

**Response (200):**
```json
{
  "success": true,
  "data": {
    "polls": [
      {
        "id": "uuid",
        "title": "Pilih Tempat Study Tour",
        "description": "Vote untuk tempat study tour",
        "options": [
          {"id": 1, "text": "Bali"},
          {"id": 2, "text": "Yogyakarta"},
          {"id": 3, "text": "Bandung"}
        ],
        "end_date": "2025-02-01T23:59:59Z",
        "is_anonymous": false,
        "is_active": true,
        "total_votes": 45,
        "has_voted": false
      }
    ]
  }
}
```

---

### POST /voting/polls/:id/vote
Vote on a poll

**Headers:**
```
Authorization: Bearer {access_token}
```

**Request Body:**
```json
{
  "selected_option": 1
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Vote recorded successfully"
}
```

---

### GET /voting/polls/:id/results
Get poll results

**Headers:**
```
Authorization: Bearer {access_token}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "poll": {
      "id": "uuid",
      "title": "Pilih Tempat Study Tour",
      "total_votes": 45,
      "results": [
        {
          "option_id": 1,
          "option_text": "Bali",
          "votes": 20,
          "percentage": 44.44
        },
        {
          "option_id": 2,
          "option_text": "Yogyakarta",
          "votes": 15,
          "percentage": 33.33
        },
        {
          "option_id": 3,
          "option_text": "Bandung",
          "votes": 10,
          "percentage": 22.22
        }
      ]
    }
  }
}
```

---

## 🔔 NOTIFICATIONS ENDPOINTS

### GET /notifications
Get user notifications

**Headers:**
```
Authorization: Bearer {access_token}
```

**Query Parameters:**
- `page` (optional): Page number
- `is_read` (optional): Filter by read status

**Response (200):**
```json
{
  "success": true,
  "data": {
    "notifications": [
      {
        "id": "uuid",
        "title": "Tugas Baru",
        "message": "Ada tugas baru: Tugas Anatomi 1",
        "type": "assignment",
        "reference_id": "uuid",
        "is_read": false,
        "created_at": "2025-01-01T00:00:00Z"
      }
    ],
    "unread_count": 5
  }
}
```

---

### PUT /notifications/:id/read
Mark notification as read

**Headers:**
```
Authorization: Bearer {access_token}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Notification marked as read"
}
```

---

### PUT /notifications/read-all
Mark all notifications as read

**Headers:**
```
Authorization: Bearer {access_token}
```

**Response (200):**
```json
{
  "success": true,
  "message": "All notifications marked as read"
}
```

---

## 📤 FILE UPLOAD ENDPOINT

### POST /upload
Upload file (generic endpoint)

**Headers:**
```
Authorization: Bearer {access_token}
Content-Type: multipart/form-data
```

**Request Body:**
```
file: [binary file data]
type: "photo" | "document" | "assignment" | "receipt"
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "file_url": "https://api.craniora-academy.com/uploads/photos/uuid-filename.jpg",
    "file_name": "filename.jpg",
    "file_size": 2048576,
    "file_type": "image/jpeg"
  }
}
```

---

## ⚠️ ERROR RESPONSES

### 400 Bad Request
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Validation failed",
    "details": [
      {
        "field": "email",
        "message": "Email is required"
      }
    ]
  }
}
```

---

### 401 Unauthorized
```json
{
  "success": false,
  "error": {
    "code": "UNAUTHORIZED",
    "message": "Invalid or expired token"
  }
}
```

---

### 403 Forbidden
```json
{
  "success": false,
  "error": {
    "code": "FORBIDDEN",
    "message": "You do not have permission to access this resource"
  }
}
```

---

### 404 Not Found
```json
{
  "success": false,
  "error": {
    "code": "NOT_FOUND",
    "message": "Resource not found"
  }
}
```

---

### 500 Internal Server Error
```json
{
  "success": false,
  "error": {
    "code": "INTERNAL_ERROR",
    "message": "An unexpected error occurred"
  }
}
```

---

## 📝 NOTES

### Authentication
- All endpoints (except auth endpoints) require JWT Bearer token
- Access token expires in 15 minutes
- Refresh token expires in 7 days
- Include token in Authorization header: `Bearer {token}`

### Pagination
- Default page: 1
- Default limit: 20
- Max limit: 100

### File Upload
- Max file size: 10MB
- Allowed image types: jpg, jpeg, png, gif
- Allowed document types: pdf, doc, docx, ppt, pptx, xls, xlsx

### Rate Limiting
- 100 requests per 15 minutes per IP
- 1000 requests per day per user

---

**Last Updated**: 2026-04-23  
**Version**: 1.0  
**Status**: Planning Phase
