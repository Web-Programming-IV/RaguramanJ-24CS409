# Experiment 4: User Authentication with JWT (QuickBite)

## 1. Title
User Authentication, Password Hashing with bcrypt, JWT Token Verification, and Role-Based Protected Routes (Admin, Manager, Rider) for **QuickBite – Food Delivery Management**.

---

## 2. Aim
To implement secure user registration and login for **QuickBite** using **bcryptjs** password hashing and **JSON Web Tokens (JWT)**, enforce authentication and role-based authorization middleware (`Admin`, `Manager`, `Rider`) on Express routes, and protect React Router views on the frontend.

---

## 3. Algorithm
1. **Password Hashing & User Model (`EXP 4/backend/src/models/User.js`)**:
   - Store `name`, `email` (unique), `passwordHash` (`select: false`), `role` (`admin` | `manager` | `rider`), and `status`.
   - Hash passwords during registration (`bcrypt.hash(password, 10)`) and verify during login (`bcrypt.compare(password, user.passwordHash)`).
2. **JWT Generation (`EXP 4/backend/src/routes/auth.js`)**:
   - On successful `/api/auth/register` or `/api/auth/login`, sign a JWT containing `{ sub: user._id, role: user.role }` with `JWT_SECRET` and `12h` expiration.
3. **Authentication & Role Middleware (`EXP 4/backend/src/middleware/auth.js`)**:
   - `requireAuth`: Reads `Authorization: Bearer <token>`, verifies it via `jwt.verify()`, loads the user from MongoDB, and attaches `req.user` (or returns `401`).
   - `requireRole(...allowedRoles)`: Checks `allowedRoles.includes(req.user.role)` and returns `403 Forbidden` if unauthorized.
4. **Protected Backend Endpoints (`EXP 4/backend/src/routes/protected.js`)**:
   - `/api/protected/workspace` & `/api/protected/deliveries`: All authenticated roles (`admin`, `manager`, `rider`).
   - `/api/protected/kitchen-ops`: `admin` and `manager` only.
   - `/api/protected/users` (`GET`, `POST`, `PATCH /:id/role`): `admin` only.
5. **Protected Frontend Routes (`EXP 4/frontend/src/components/ProtectedRoute.jsx`)**:
   - Redirect unauthenticated visitors to `/login`.
   - Enforce `allowedRoles` on `/deliveries`, `/kitchen-ops`, and `/team` using React Router and `AuthContext`.

---

## 4. Software Required
- **Operating System**: Windows 10/11 (or macOS / Linux)
- **Runtime & Database**: Node.js (v24.11.1 or v18+ LTS), MongoDB (`127.0.0.1:27017`)
- **Backend Libraries**: `express`, `mongoose`, `bcryptjs`, `jsonwebtoken`, `cors`, `dotenv`
- **Frontend Libraries**: `react`, `react-dom`, `react-router-dom`, `lucide-react`, `vite`

---

## 5. Program

### Key Files Structure
- `EXP 4/backend/src/models/User.js` — Mongoose User model with `passwordHash` and `role`
- `EXP 4/backend/src/middleware/auth.js` — `requireAuth` and `requireRole` middleware
- `EXP 4/backend/src/routes/auth.js` — `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
- `EXP 4/backend/src/routes/protected.js` — Role-protected workspace, deliveries, kitchen-ops, and RBAC users routes
- `EXP 4/backend/src/server.js` — MongoDB connection, demo seeding, and Express setup
- `EXP 4/frontend/src/context/AuthContext.jsx` — JWT storage & session hydration
- `EXP 4/frontend/src/components/ProtectedRoute.jsx` — Frontend route + role guard
- `EXP 4/frontend/src/pages/LoginPage.jsx` — QuickBite branded login/register UI
- `EXP 4/frontend/src/pages/ProtectedPortalPage.jsx` — Role-gated workspace views

---

## How to Install, Configure, Run, and Test

### Step 1: Install Dependencies
```powershell
npm --prefix "EXP 4/backend" install
npm --prefix "EXP 4/frontend" install
```

### Step 2: Configure Environment Variables
```powershell
Copy-Item "EXP 4/backend/.env.example" "EXP 4/backend/.env"
Copy-Item "EXP 4/frontend/.env.example" "EXP 4/frontend/.env"
```
Update `JWT_SECRET` in `EXP 4/backend/.env` with your own secret string (never commit `.env`).

### Step 3: Start Backend & Frontend (2 Terminals)
**Terminal 1 — Backend (`http://localhost:5000`):**
```powershell
cd "EXP 4/backend"
npm run dev
```

**Terminal 2 — Frontend (`http://localhost:5173`):**
```powershell
cd "EXP 4/frontend"
npm run dev
```

### Step 4: Test Authentication & RBAC
Demo accounts seeded on startup (password: `QuickBite@123`):
- **Admin**: `admin@quickbite.app` (access to Workspace, Delivery Queue, Kitchen Ops, Team & Roles)
- **Manager**: `manager@quickbite.app` (access to Workspace, Delivery Queue, Kitchen Ops; `/team` hidden)
- **Rider**: `rider@quickbite.app` (access to Workspace, Delivery Queue; `/kitchen-ops` and `/team` restricted with `403`)

---

## 6. Output
- Registering or logging in returns a signed JWT and stores the session token in `localStorage`.
- Requests without a valid Bearer token return `401 Authentication token is missing`.
- Requests to `/api/protected/users` as a `rider` or `manager` return `403 Forbidden`, while `admin` receives `200 OK`.
- Store login and role-access screenshots in `EXP 4/screenshots/`.

![QuickBite JWT Login](screenshots/login-jwt.jpg)

![Admin JWT Workspace](screenshots/admin-jwt-workspace.png)

![Rider JWT Workspace](screenshots/rider-jwt-workspace.png)

---

## 7. Result
JWT authentication with `bcryptjs` password hashing, token verification middleware, and role-based protected routes (`Admin`, `Manager`, `Rider`) were successfully implemented and verified for **QuickBite**.

---

## 8. Date of Submission
15-12-2026
