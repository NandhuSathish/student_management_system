# Student Management System — REST API

A production-ready Student Management System REST API built with Node.js, Express, TypeScript, and MongoDB.

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Language:** TypeScript (strict mode)
- **Database:** MongoDB Atlas with Mongoose ODM
- **Auth:** JWT (Bearer token)
- **Validation:** Zod
- **Security:** Helmet, bcrypt, CORS, rate limiting
- **Docs:** Swagger UI (OpenAPI 3.0)
- **Dev Tools:** Nodemon + ts-node (hot reload)

## Architecture

```
Controller → Service → Repository → Model
```

Clean separation of concerns with modular folder structure:

```
src/
├── config/          # Environment, database & Swagger config
├── controllers/     # Request handlers
├── middlewares/      # Auth, validation, error handling
│   └── schemas/     # Zod validation schemas
├── models/          # Mongoose schemas
├── repositories/    # Data access layer
├── routes/          # Express route definitions (with Swagger JSDoc)
├── services/        # Business logic layer
├── types/           # TypeScript interfaces & enums
├── utils/           # JWT helper, error class, response formatter, seed
├── app.ts           # Express app setup
└── server.ts        # Server entry point
```

## Prerequisites

- Node.js >= 18
- MongoDB Atlas cluster (or local MongoDB instance)
- npm or yarn

## Setup

### 1. Clone & install

```bash
git clone <repo-url>
cd student-management-system
npm install
```

### 2. Configure environment

```bash
cp .env.example .env
```

Edit `.env` with your values:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/student_management?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRES_IN=1d
```

> **Important:** Make sure your MongoDB URI includes a database name (e.g. `/student_management`) before the query string. MongoDB will create it automatically on first write.

### 3. Seed the admin user

There is no admin registration endpoint — run the seed script to create the initial admin:

```bash
npm run seed
```

This creates:
- **Email:** `admin@example.com`
- **Password:** `admin123`

### 4. Run

```bash
# Development (nodemon + ts-node, auto-restarts on file changes)
npm run dev

# Production
npm run build
npm start
```

The API will be available at `http://localhost:5000/api`.

---

## Swagger API Docs

Interactive API documentation is available at:

```
http://localhost:5000/api/docs
```

Raw OpenAPI JSON spec:

```
http://localhost:5000/api/docs.json
```

### How to test endpoints in Swagger UI

1. **Seed & start** — Run `npm run seed` then `npm run dev`
2. **Open** — Go to `http://localhost:5000/api/docs` in your browser
3. **Admin login** — Expand `POST /auth/admin/login`, click "Try it out", enter credentials, hit Execute. Copy the `token` from the response.
4. **Authorize** — Click the **Authorize** button (top-right), paste the token, click Authorize.
5. **Add a student** — Use `POST /admin/students` with sample data.
6. **Assign a task** — Use `POST /admin/tasks` with the student's `_id` from step 5.
7. **Switch to student** — Use `POST /auth/student/login` with the student credentials, copy that token, click Authorize again and replace the token.
8. **View & complete tasks** — Use `GET /student/tasks` and `PATCH /student/tasks/{taskId}/complete`.

### Testing flow

```
npm run seed
  → admin login → get token → authorize
    → add student → assign task
      → student login → get token → re-authorize
        → view tasks → complete task
```

---

## API Documentation

All responses follow a consistent format:

```json
{
  "success": true,
  "message": "Description of the result",
  "data": { }
}
```

Error responses:

```json
{
  "success": false,
  "message": "Error description"
}
```

### Base URL

```
http://localhost:5000/api
```

---

### Authentication

#### Admin Login

```
POST /api/auth/admin/login
```

**Request Body:**

```json
{
  "email": "admin@example.com",
  "password": "admin123"
}
```

**Response** `200 OK`:

```json
{
  "success": true,
  "message": "Admin logged in successfully",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6..."
  }
}
```

**curl:**

```bash
curl -X POST http://localhost:5000/api/auth/admin/login \
  -H "Content-Type: application/json" \
  -d '{"email": "admin@example.com", "password": "admin123"}'
```

---

#### Student Login

```
POST /api/auth/student/login
```

**Request Body:**

```json
{
  "email": "john@example.com",
  "password": "student123"
}
```

**Response** `200 OK`:

```json
{
  "success": true,
  "message": "Student logged in successfully",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6..."
  }
}
```

**curl:**

```bash
curl -X POST http://localhost:5000/api/auth/student/login \
  -H "Content-Type: application/json" \
  -d '{"email": "john@example.com", "password": "student123"}'
```

---

### Admin APIs

> All admin endpoints require: `Authorization: Bearer <admin_token>`

#### Add Student

```
POST /api/admin/students
```

**Request Body:**

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "department": "Computer Science",
  "password": "student123"
}
```

**Response** `201 Created`:

```json
{
  "success": true,
  "message": "Student added successfully",
  "data": {
    "_id": "65a1b2c3d4e5f6a7b8c9d0e1",
    "name": "John Doe",
    "email": "john@example.com",
    "department": "Computer Science",
    "role": "student",
    "createdAt": "2026-02-10T10:00:00.000Z",
    "updatedAt": "2026-02-10T10:00:00.000Z"
  }
}
```

**curl:**

```bash
curl -X POST http://localhost:5000/api/admin/students \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <admin_token>" \
  -d '{"name": "John Doe", "email": "john@example.com", "department": "Computer Science", "password": "student123"}'
```

---

#### Get All Students

```
GET /api/admin/students
```

**Response** `200 OK`:

```json
{
  "success": true,
  "message": "Students retrieved successfully",
  "data": [
    {
      "_id": "65a1b2c3d4e5f6a7b8c9d0e1",
      "name": "John Doe",
      "email": "john@example.com",
      "department": "Computer Science",
      "role": "student",
      "createdAt": "2026-02-10T10:00:00.000Z",
      "updatedAt": "2026-02-10T10:00:00.000Z"
    }
  ]
}
```

**curl:**

```bash
curl http://localhost:5000/api/admin/students \
  -H "Authorization: Bearer <admin_token>"
```

---

#### Assign Task to Student

```
POST /api/admin/tasks
```

**Request Body:**

```json
{
  "title": "Complete Assignment 1",
  "description": "Solve all problems from Chapter 3 of the textbook",
  "dueDate": "2026-03-01T23:59:59.000Z",
  "assignedTo": "65a1b2c3d4e5f6a7b8c9d0e1"
}
```

**Response** `201 Created`:

```json
{
  "success": true,
  "message": "Task assigned successfully",
  "data": {
    "_id": "65a2b3c4d5e6f7a8b9c0d1e2",
    "title": "Complete Assignment 1",
    "description": "Solve all problems from Chapter 3 of the textbook",
    "dueDate": "2026-03-01T23:59:59.000Z",
    "status": "pending",
    "assignedTo": {
      "_id": "65a1b2c3d4e5f6a7b8c9d0e1",
      "name": "John Doe",
      "email": "john@example.com",
      "department": "Computer Science"
    },
    "createdBy": {
      "_id": "65a0b1c2d3e4f5a6b7c8d9e0",
      "name": "Admin",
      "email": "admin@example.com"
    },
    "createdAt": "2026-02-10T12:00:00.000Z",
    "updatedAt": "2026-02-10T12:00:00.000Z"
  }
}
```

**curl:**

```bash
curl -X POST http://localhost:5000/api/admin/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <admin_token>" \
  -d '{"title": "Complete Assignment 1", "description": "Solve all problems from Chapter 3", "dueDate": "2026-03-01T23:59:59.000Z", "assignedTo": "65a1b2c3d4e5f6a7b8c9d0e1"}'
```

---

#### Get All Tasks

```
GET /api/admin/tasks
```

**Response** `200 OK`:

```json
{
  "success": true,
  "message": "Tasks retrieved successfully",
  "data": [ ]
}
```

**curl:**

```bash
curl http://localhost:5000/api/admin/tasks \
  -H "Authorization: Bearer <admin_token>"
```

---

#### Get Task by ID

```
GET /api/admin/tasks/:taskId
```

**curl:**

```bash
curl http://localhost:5000/api/admin/tasks/65a2b3c4d5e6f7a8b9c0d1e2 \
  -H "Authorization: Bearer <admin_token>"
```

---

### Student APIs

> All student endpoints require: `Authorization: Bearer <student_token>`

#### View My Tasks

```
GET /api/student/tasks
```

**Response** `200 OK`:

```json
{
  "success": true,
  "message": "Tasks retrieved successfully",
  "data": [
    {
      "_id": "65a2b3c4d5e6f7a8b9c0d1e2",
      "title": "Complete Assignment 1",
      "description": "Solve all problems from Chapter 3 of the textbook",
      "dueDate": "2026-03-01T23:59:59.000Z",
      "status": "pending",
      "createdBy": {
        "_id": "65a0b1c2d3e4f5a6b7c8d9e0",
        "name": "Admin",
        "email": "admin@example.com"
      },
      "createdAt": "2026-02-10T12:00:00.000Z",
      "updatedAt": "2026-02-10T12:00:00.000Z"
    }
  ]
}
```

**curl:**

```bash
curl http://localhost:5000/api/student/tasks \
  -H "Authorization: Bearer <student_token>"
```

---

#### View Task Status

```
GET /api/student/tasks/:taskId
```

**curl:**

```bash
curl http://localhost:5000/api/student/tasks/65a2b3c4d5e6f7a8b9c0d1e2 \
  -H "Authorization: Bearer <student_token>"
```

---

#### Mark Task as Completed

```
PATCH /api/student/tasks/:taskId/complete
```

**Response** `200 OK`:

```json
{
  "success": true,
  "message": "Task marked as completed",
  "data": {
    "_id": "65a2b3c4d5e6f7a8b9c0d1e2",
    "title": "Complete Assignment 1",
    "status": "completed",
    "dueDate": "2026-03-01T23:59:59.000Z",
    "assignedTo": {
      "_id": "65a1b2c3d4e5f6a7b8c9d0e1",
      "name": "John Doe",
      "email": "john@example.com",
      "department": "Computer Science"
    },
    "createdBy": {
      "_id": "65a0b1c2d3e4f5a6b7c8d9e0",
      "name": "Admin",
      "email": "admin@example.com"
    },
    "createdAt": "2026-02-10T12:00:00.000Z",
    "updatedAt": "2026-02-10T14:00:00.000Z"
  }
}
```

**curl:**

```bash
curl -X PATCH http://localhost:5000/api/student/tasks/65a2b3c4d5e6f7a8b9c0d1e2/complete \
  -H "Authorization: Bearer <student_token>"
```

---

## Error Codes

| Status | Meaning |
|--------|---------|
| 400 | Bad Request — validation failed or invalid input |
| 401 | Unauthorized — missing or invalid token |
| 403 | Forbidden — insufficient role permissions |
| 404 | Not Found — resource does not exist |
| 409 | Conflict — duplicate entry (e.g. email already exists) |
| 500 | Internal Server Error |

---

## Business Rules

- **Overdue detection:** Tasks with `status: pending` whose `dueDate` has passed are automatically marked as `overdue` on every query.
- **Unique emails:** Both Admin and Student emails must be unique. Duplicate registration returns `409`.
- **Ownership:** Students can only view and update tasks assigned to them.
- **Completion guard:** A task already marked `completed` cannot be marked again.
- **Password security:** Passwords are hashed with bcrypt (10 salt rounds) and never returned in API responses.

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server with nodemon + ts-node (auto-restart on changes) |
| `npm run seed` | Create initial admin user in the database |
| `npm run build` | Compile TypeScript to `dist/` |
| `npm start` | Run compiled production build |
| `npm run clean` | Remove `dist/` folder |

---

## License

ISC
