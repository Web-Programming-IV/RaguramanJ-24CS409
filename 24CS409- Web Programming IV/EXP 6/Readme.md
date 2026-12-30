# EXPERIMENT 06

## Title
Connecting Frontend with Backend (Full-Stack Application) for **QuickBite – Food Delivery Management System**.

---

## Aim
To connect the QuickBite React frontend with the Express.js backend using a centralized Fetch-based API service (`VITE_API_URL`), environment-configured CORS (`CLIENT_URL`), JWT authentication, loading/error/success state handling, and end-to-end full-stack workflows (login, registration, food menu management, order creation/status updates, and team role management).

---

## Algorithm
1. **Configure Backend Environment & CORS (`backend/src/config.js`, `backend/src/server.js`)**:
   - Load environment variables (`PORT`, `CLIENT_URL`, `JWT_SECRET`) using `dotenv`.
   - Configure `cors()` to accept requests from `ALLOWED_ORIGINS` (`http://localhost:5173` by default) with `credentials: true` and `Authorization` header support.
   - Expose `GET /api/health`, `/api/auth`, `/api/orders`, `/api/menu`, and `/api/users`.
2. **Configure Centralized Frontend API Client (`frontend/src/api/client.js`)**:
   - Read `import.meta.env.VITE_API_URL || '/api'` as `API_BASE_URL`.
   - Attach `Authorization: Bearer <token>` from `localStorage` automatically.
   - Catch network errors (`Unable to reach the QuickBite backend server`) and HTTP errors (`401`, `403`, `404`, `500`), exposing structured helpers: `healthApi`, `authApi`, `ordersApi`, `menuApi`, and `usersApi`.
3. **Connect React Context & Dashboard Pages (`frontend/src/context/AuthContext.jsx`, `frontend/src/pages/DashboardPage.jsx`)**:
   - Authenticate users via `authApi.login`, `authApi.register`, and `authApi.me`.
   - Load workspace data via `Promise.all([healthApi.check(), ordersApi.list(), menuApi.list(), ...])` with loading indicators, live `API Connected` / `API Offline` indicator, error retry button, and success banners.
4. **Verify Full-Stack Integration (`EXP 6/backend/verify-integration.mjs`)**:
   - Test CORS headers, registration, JWT verification, menu CRUD, order placement & status updates, and role-based access enforcement.

---

## Software Required
- **Operating System**: Windows 10/11 (or macOS / Linux)
- **Runtime**: Node.js (`v24.11.1` or v18+ LTS) and npm
- **Backend Packages**: `express`, `cors`, `dotenv`, `bcryptjs`, `jsonwebtoken`
- **Frontend Packages**: `react`, `react-dom`, `lucide-react`, `vite`
- **Browser & Tools**: Google Chrome / Microsoft Edge (DevTools Network Tab), VS Code

---

## Program

### Important Source Files
- **Shared Backend**:
  - `backend/.env.example` — Environment template (`PORT`, `CLIENT_URL`, `JWT_SECRET`)
  - `backend/src/config.js` — Loads `.env` and parses `ALLOWED_ORIGINS`
  - `backend/src/server.js` — CORS configuration, `/api/health`, and API route mounting
- **Shared Frontend**:
  - `frontend/.env.example` — Environment template (`VITE_API_URL`)
  - `frontend/src/api/client.js` — Centralized API service (`apiRequest`, `healthApi`, `authApi`, `ordersApi`, `menuApi`, `usersApi`)
  - `frontend/src/context/AuthContext.jsx` — Auth state connected to `authApi`
  - `frontend/src/pages/DashboardPage.jsx` — Live API connection status, loading states, error retry, and mutation handlers
- **EXP 6 Deliverables**:
  - `EXP 6/backend/verify-integration.mjs` — Automated integration test script
  - `EXP 6/backend/.env.example` & `EXP 6/frontend/.env.example`
  - `EXP 6/frontend/src/api/client.js` — Reference link to centralized API service

---

## How to Install, Configure, Run, and Test

### Step 1: Install Dependencies
```powershell
npm --prefix backend install
npm --prefix frontend install
```

### Step 2: Configure Environment Variables
```powershell
Copy-Item "backend/.env.example" "backend/.env"
Copy-Item "frontend/.env.example" "frontend/.env"
```
*(Never commit `.env` files to Git.)*

### Step 3: Start Backend & Frontend (2 Terminals)
**Terminal 1 — Express Backend (`http://localhost:5000`):**
```powershell
cd backend
npm run dev
```

**Terminal 2 — React Frontend (`http://localhost:5173`):**
```powershell
cd frontend
npm run dev
```

### Step 4: Automated Verification & Browser Network Tab Testing
1. Run the automated full-stack API & CORS verification:
   ```powershell
   npm --prefix "EXP 6/backend" test
   ```
2. Open `http://localhost:5173` in your browser and press **`F12` → Network** tab (filter by **Fetch/XHR**).
3. Sign in using the **Admin** demo button (`admin@quickbite.app` / `QuickBite@123`) and verify `POST /api/auth/login`, `GET /api/health`, `GET /api/orders`, `GET /api/menu`, and `GET /api/users` return `200 OK`.
4. Place a new order in **Orders & Dispatch**, toggle a dish in **Menu & Kitchens**, and confirm the **API Connected** badge and success banners appear.
5. Stop the backend briefly and click **Refresh** to confirm the frontend displays a friendly **API Offline** error banner with a **Retry** button.

---

## Output
- Automated test `EXP 6/backend/verify-integration.mjs` verified CORS allowance (`http://localhost:5173`), CORS rejection (`403` for unauthorized origin), registration (`201`), JWT `/api/auth/me` (`200`), menu creation (`201`), order creation (`201`), status update (`200`), and RBAC enforcement (`403` for Manager on `/api/users`, `200` for Admin).
- `npm --prefix frontend run build` compiled the React production bundle cleanly.

### Screenshots (`EXP 6/screenshots/`)
- [x] `dashboard-connected.png` — QuickBite Dashboard showing `API Connected` badge and live backend data
- [x] `order-created-success.png` — Placing a new order and seeing the green confirmation banner
- [x] `api-health-response.png` — Browser JSON output from `GET /api/health`
- [x] `api-offline-error.png` — Frontend `API Offline` badge and `Retry` error banner when backend is stopped

![QuickBite Connected Dashboard](screenshots/dashboard-connected.png)

![Order Created Confirmation](screenshots/order-created-success.png)

![Backend API Health JSON](screenshots/api-health-response.png)

![API Offline Error Handling](screenshots/api-offline-error.png)

---

## Result
The QuickBite React frontend was successfully connected to the Express.js backend through a centralized, environment-configured API service with CORS, JWT authentication, loading indicators, and error handling verified end-to-end.

---

## Date of Submission
16-12-2026
