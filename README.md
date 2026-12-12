# TaskFlow Ops — DevOps Task Management Application

A full-stack, production-ready task management and Kanban workspace built with **React**, **Vite**, **Tailwind CSS**, **Motion**, **Node.js**, **Express**, and **MongoDB**.

---

## Project Overview

TaskFlow Ops provides engineering and DevOps teams with a clean SaaS-style interface to plan, prioritize, track, and complete operational and sprint tasks:

- **JWT Authentication**: User registration, login, logout, protected routes, bcrypt password hashing, and rate-limited auth endpoints.
- **Analytics Dashboard**: Live metrics for total, completed, pending, in-progress, and overdue tasks, completion percentage ring, priority breakdown, 7-day productivity chart, upcoming deadlines, and recent activity logs.
- **Task Manager**: Full CRUD, search, multi-criteria filtering (status, priority, category), sorting, detailed inspection modal, and confirmation dialogs.
- **Kanban Board**: Four-column workflow (**To Do**, **In Progress**, **Review**, **Completed**) with drag-and-drop transitions and instant backend persistence.
- **User Profile**: View account statistics, update profile metadata & avatar accent color, and securely change account passwords.
- **Notifications**: Real-time toast feedback and session notification center.

---

## Technology Stack

### Frontend (`frontend/`)
- **React 18** + **Vite 5**
- **Tailwind CSS 3**
- **Motion (`motion/react`)** (free core APIs: `motion`, `AnimatePresence`, `LayoutGroup`, `MotionConfig`)
- **React Router v6**
- **Axios**
- **Lucide React**

### Backend (`backend/`)
- **Node.js** + **Express.js**
- **MongoDB** + **Mongoose**
- **JSON Web Tokens (`jsonwebtoken`)**
- **Password Hashing (`bcryptjs`)**
- **Security & Validation**: `helmet`, `cors`, `express-rate-limit`, `express-validator`, input sanitization, and centralized error handling

---

## Folder Structure

```text
task-1st/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── db.js                  # MongoDB connection setup
│   │   │   └── env.js                 # Environment configuration loader
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── dashboardController.js
│   │   │   ├── taskController.js
│   │   │   └── userController.js
│   │   ├── middleware/
│   │   │   ├── authMiddleware.js      # JWT bearer authentication
│   │   │   ├── errorMiddleware.js     # 404 & centralized error handler
│   │   │   ├── rateLimitMiddleware.js # Auth rate limiting
│   │   │   └── validateMiddleware.js  # Request sanitization & validation
│   │   ├── models/
│   │   │   ├── Activity.js
│   │   │   ├── Task.js
│   │   │   └── User.js
│   │   ├── routes/
│   │   │   ├── index.js
│   │   │   ├── authRoutes.js
│   │   │   ├── dashboardRoutes.js
│   │   │   ├── taskRoutes.js
│   │   │   └── userRoutes.js
│   │   ├── services/
│   │   │   ├── activityService.js
│   │   │   ├── authService.js
│   │   │   ├── dashboardService.js
│   │   │   └── taskService.js
│   │   ├── utils/
│   │   │   ├── ApiError.js
│   │   │   ├── apiResponse.js
│   │   │   ├── asyncHandler.js
│   │   │   └── validators.js
│   │   ├── app.js
│   │   └── server.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── auth/
│   │   │   ├── common/
│   │   │   ├── dashboard/
│   │   │   ├── kanban/
│   │   │   ├── layout/
│   │   │   └── tasks/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── eslint.config.js
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   └── vite.config.js
└── README.md
```

---

## Prerequisites

- **Node.js** v18+ (tested with v24.15.0)
- **npm** v9+
- **MongoDB** v6+ running locally (tested with MongoDB 8.2 on `127.0.0.1:27017`) or a MongoDB Atlas URI

---

## Environment Configuration

### Backend (`backend/.env`)
Copy `backend/.env.example` to `backend/.env` and customize values:

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/devops_taskflow
JWT_SECRET=replace_with_a_strong_random_secret_at_least_32_chars
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

### Frontend (`frontend/.env` — optional)
Vite automatically proxies `/api` requests to `http://localhost:5000` in development. To point to a custom API URL, copy `frontend/.env.example` to `frontend/.env`:

```env
VITE_API_BASE_URL=/api
```

---

## Installation Instructions

Install dependencies separately in `backend/` and `frontend/`:

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

---

## Running the Application

Open two terminals:

### 1. Start the Backend Server
```bash
cd backend
npm run dev
```
The API server starts on `http://localhost:5000` (health check: `GET http://localhost:5000/api/health`).

### 2. Start the Frontend Development Server
```bash
cd frontend
npm run dev
```
The web application starts on `http://localhost:5173`.

### Production Build (Frontend)
```bash
cd frontend
npm run build
npm run preview
```

---

## API Endpoint Documentation

All responses follow a consistent JSON structure:
```json
{
  "success": true,
  "message": "Descriptive message",
  "data": {},
  "meta": {}
}
```

Protected routes require the header: `Authorization: Bearer <token>`.

### Health
| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Public | Server & MongoDB connection health |

### Authentication (`/api/auth`)
| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | Public | Register a new user (`name`, `email`, `password`, optional `jobTitle`, `department`) |
| `POST` | `/api/auth/login` | Public | Authenticate user and return JWT token |
| `POST` | `/api/auth/logout` | Public | Stateless logout acknowledgment |
| `GET` | `/api/auth/me` | Protected | Return current authenticated user |

### User Profile (`/api/users`)
| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/api/users/profile` | Protected | Get user profile and task completion statistics |
| `PUT` | `/api/users/profile` | Protected | Update `name`, `jobTitle`, `department`, `bio`, `avatarColor` |
| `PUT` | `/api/users/password` | Protected | Change password (`currentPassword`, `newPassword`) |

### Tasks (`/api/tasks`)
| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/api/tasks` | Protected | List tasks with `search`, `status`, `priority`, `category`, `overdue`, `sortBy`, `sortOrder`, `page`, `limit` |
| `POST` | `/api/tasks` | Protected | Create a new task |
| `GET` | `/api/tasks/:id` | Protected | Get single task details |
| `PUT` / `PATCH` | `/api/tasks/:id` | Protected | Update task fields |
| `PATCH` | `/api/tasks/:id/status` | Protected | Update task `status` (`Todo`, `In Progress`, `Review`, `Completed`) and `position` |
| `DELETE` | `/api/tasks/:id` | Protected | Delete a task |

### Dashboard (`/api/dashboard`)
| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/api/dashboard/stats` | Protected | Task summary counts, completion %, priority breakdown, 7-day productivity series, upcoming tasks, and recent activities |
