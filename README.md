# Mustang Productivity App (Full-Stack)

## 1) Overall Architecture
- **Frontend (React + Vite + Tailwind + Framer Motion):** Handles UI, authentication screens, protected routes, calendar/task/dashboard views.
- **Backend (Node.js + Express):** Exposes REST APIs for auth, tasks, events, and analytics.
- **Database (MongoDB + Mongoose):** Persists users, tasks, and calendar events.
- **Auth:**
  - Email/password with hashed passwords (`bcryptjs`) + JWT access tokens.
  - Google OAuth using Passport (`passport-google-oauth20`).

## 2) Folder Structure

```text
.
├── backend
│   ├── src
│   │   ├── app.js
│   │   ├── server.js
│   │   ├── config
│   │   ├── controllers
│   │   ├── middleware
│   │   ├── models
│   │   ├── routes
│   │   └── utils
│   └── package.json
├── frontend
│   ├── src
│   │   ├── api
│   │   ├── components
│   │   ├── contexts
│   │   ├── pages
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   └── package.json
└── README.md
```

## 3) Backend API Endpoints
- `POST /api/auth/signup`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/auth/google`
- `GET /api/auth/google/callback`
- `GET /api/tasks`
- `POST /api/tasks`
- `PUT /api/tasks/:id`
- `DELETE /api/tasks/:id`
- `GET /api/calendar-events`
- `POST /api/calendar-events`
- `GET /api/analytics`

## 4) Frontend Components
- **Authentication Pages:** Login + Signup + Google OAuth redirect handling.
- **Protected Application Shell:** Navbar + guarded routes.
- **Smart Calendar:** Timeline card with urgency color emphasis.
- **Daily Task Table:** Inline task creation and completion tracking.
- **Analytics Dashboard:** Daily/Weekly/Monthly/Yearly toggle buttons with progress metrics.

## 5) Database Schemas

### User
- `email`
- `username`
- `passwordHash`
- `googleId`
- `createdAt`

### Task
- `userId`
- `title`
- `status`
- `date`
- `urgencyColor`

### CalendarEvent
- `userId`
- `eventName`
- `dueDate`
- `priorityLevel`

## 6) Setup & Run

### Backend
1. `cd backend`
2. `npm install`
3. Create `.env`:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/mustang_productivity
   JWT_SECRET=replace-with-strong-secret
   JWT_EXPIRES_IN=7d
   CLIENT_URL=http://localhost:5173
   GOOGLE_CLIENT_ID=...
   GOOGLE_CLIENT_SECRET=...
   GOOGLE_CALLBACK_URL=http://localhost:5000/api/auth/google/callback
   ```
4. `npm run dev`

### Frontend
1. `cd frontend`
2. `npm install`
3. Create `.env`:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```
4. `npm run dev`

Then open `http://localhost:5173`.
