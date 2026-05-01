# Student Management System

Full-stack app — Node.js + Express + MongoDB (backend) + React.js (frontend).

## Project Structure

```
student-management/
├── backend/
│   ├── controllers/       # Business logic
│   ├── middleware/        # JWT auth + role middleware
│   ├── models/            # Mongoose schemas
│   ├── routes/            # Express route definitions
│   ├── server.js          # Entry point
│   ├── .env.example       # Environment variables template
│   └── package.json
└── frontend/
    ├── src/
    │   ├── api/           # Axios instance with JWT interceptors
    │   ├── components/    # Navbar, ProtectedRoute
    │   ├── context/       # AuthContext (global auth state)
    │   └── pages/         # Login, Register, Dashboard, Students, Courses, Batches, Enrollments, MyProfile, MyCourses
    └── package.json
```

## Quick Start

### 1. Backend Setup

```bash
cd student-management
cd backend
npm install

# Copy and configure environment variables
cp .env.example .env
# Edit .env — set MONGO_URI and JWT_SECRET

npm run dev     # starts on http://localhost:5000
```

### 2. Frontend Setup

```bash
cd frontend
npm install
npm start       # starts on http://localhost:3000
```

## Environment Variables (backend/.env)

| Variable   | Example                                         |
|------------|-------------------------------------------------|
| PORT       | 5000                                            |
| MONGO_URI  | mongodb://localhost:27017/student_management    |
| JWT_SECRET | your_super_secret_key                           |
| JWT_EXPIRE | 7d                                              |

## API Endpoints

### Auth
| Method | Route              | Access  |
|--------|--------------------|---------|
| POST   | /api/auth/register | Public  |
| POST   | /api/auth/login    | Public  |
| GET    | /api/auth/me       | Private |

### Students
| Method | Route               | Access     |
|--------|---------------------|------------|
| POST   | /api/students       | Admin only |
| GET    | /api/students       | Admin only |
| GET    | /api/students/:id   | Auth       |
| PUT    | /api/students/:id   | Admin only |
| DELETE | /api/students/:id   | Admin only |

### Courses
| Method | Route             | Access     |
|--------|-------------------|------------|
| POST   | /api/courses      | Admin only |
| GET    | /api/courses      | Auth       |
| PUT    | /api/courses/:id  | Admin only |
| DELETE | /api/courses/:id  | Admin only |

### Batches
| Method | Route            | Access     |
|--------|------------------|------------|
| POST   | /api/batches     | Admin only |
| GET    | /api/batches     | Auth       |
| PUT    | /api/batches/:id | Admin only |
| DELETE | /api/batches/:id | Admin only |

### Enrollments
| Method | Route                    | Access     |
|--------|--------------------------|------------|
| POST   | /api/enroll              | Admin only |
| GET    | /api/enroll              | Admin only |
| GET    | /api/enroll/:studentId   | Auth       |
| PUT    | /api/enroll/:id          | Admin only |

## JWT Flow

1. User registers → password hashed with bcrypt → saved to MongoDB
2. User logs in → server generates JWT (userId + role in payload)
3. Token stored in `localStorage` on frontend
4. Every API request sends `Authorization: Bearer <token>`
5. `protect` middleware verifies token on every protected route
6. `adminOnly` middleware checks `role === 'admin'` for mutation routes
7. Invalid/expired token → 401 Unauthorized (auto-redirect to login)

## Roles

| Role    | Permissions                                      |
|---------|--------------------------------------------------|
| Admin   | Full CRUD on students, courses, batches, enroll  |
| Student | View own profile and enrolled courses only       |
