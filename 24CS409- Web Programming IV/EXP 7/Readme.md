# EXPERIMENT 07

## Title
Real-Time Web Application using WebSockets (Socket.IO) for **QuickBite – Food Delivery Management System**.

---

## Aim
To implement real-time bidirectional communication in **QuickBite** using **Socket.IO** with JWT-authenticated WebSocket connections, role-based rooms (`admin`, `manager`, `rider`), instant order creation and order status update notifications, live UI updates without refreshing, automatic reconnection handling, and React listener cleanup.

---

## Algorithm
1. **Configure Socket.IO Server (`backend/src/socket.js`, `backend/src/server.js`)**:
   - Wrap the Express app inside Node's `http.createServer(app)` and attach `new Server(httpServer, { cors })`.
   - Enforce JWT authentication inside `io.use()` using `socket.handshake.auth.token` and reject unauthenticated or inactive accounts.
   - Join each authenticated socket to personal (`user:<id>`) and role (`role:<role>`) rooms.
2. **Emit Role-Scoped Real-Time Events (`backend/src/routes/orders.js`, `users.js`)**:
   - When `POST /api/orders` creates an order, emit `order:created` to `role:admin`, `role:manager`, and (for unassigned pending pickups) `role:rider`.
   - When `PATCH /api/orders/:id/status` updates status, emit `order:statusUpdated` to `role:admin`, `role:manager`, and the assigned `user:<riderId>`.
   - Emit `admin:alert` strictly to `role:admin` so riders never receive restricted notifications.
3. **Connect React Frontend (`frontend/src/api/socket.js`, `frontend/src/pages/DashboardPage.jsx`)**:
   - Connect `socket.io-client` with `{ auth: { token }, reconnection: true }`.
   - Listen for `connect`, `disconnect`, `reconnect_attempt`, `order:created`, `order:statusUpdated`, and `admin:alert`.
   - Update React `orders` state and live Notification Bell panel immediately without page refresh.
   - Remove all event listeners and call `socket.disconnect()` on unmount.

---

## Software Required
- **Operating System**: Windows 10/11 (or macOS / Linux)
- **Runtime**: Node.js (`v24.11.1` or v18+ LTS) and npm
- **Backend Packages**: `socket.io`, `express`, `cors`, `dotenv`, `jsonwebtoken`, `bcryptjs`
- **Frontend Packages**: `socket.io-client`, `react`, `react-dom`, `lucide-react`, `vite`

---

## Program

### Important Source Files
- **Shared Backend**:
  - `backend/src/socket.js` — Socket.IO server, JWT handshake verification, role rooms, and `emitOrderCreated` / `emitOrderStatusUpdated` / `emitAdminAlert`
  - `backend/src/server.js` — Attaches Socket.IO to HTTP server via `createServer()`
  - `backend/src/routes/orders.js` & `users.js` — Emits real-time events on mutations
- **Shared Frontend**:
  - `frontend/.env.example` — `VITE_API_URL` and `VITE_SOCKET_URL`
  - `frontend/vite.config.js` — Proxies `/socket.io` with `ws: true`
  - `frontend/src/api/socket.js` — `createQuickBiteSocket()` helper with JWT auth & reconnection
  - `frontend/src/pages/DashboardPage.jsx` — Live socket status badge, notification bell dropdown, real-time order updates, and cleanup on unmount
- **EXP 7 Deliverables**:
  - `EXP 7/backend/verify-websocket.mjs` — Automated multi-client Socket.IO & RBAC test
  - `EXP 7/backend/.env.example`, `EXP 7/frontend/.env.example`, `EXP 7/frontend/src/api/socket.js`

---

## How to Install, Configure, Run, and Test

### Step 1: Install Dependencies
```powershell
npm --prefix backend install
npm --prefix frontend install
npm --prefix "EXP 7/backend" install
```

### Step 2: Configure Environment Variables
```powershell
Copy-Item "backend/.env.example" "backend/.env"
Copy-Item "frontend/.env.example" "frontend/.env"
```

### Step 3: Start Backend & Frontend (2 Terminals)
```powershell
# Terminal 1
cd backend
npm run dev

# Terminal 2
cd frontend
npm run dev
```

### Step 4: Automated Verification & Two-Browser Live Testing
1. Run the automated WebSocket & RBAC test:
   ```powershell
   npm --prefix "EXP 7/backend" test
   ```
2. Open **two browser windows** (for example, normal Chrome + Incognito window) at `http://localhost:5173`.
3. In **Window 1**, sign in as **Manager** (`manager@quickbite.app`). Confirm the topbar shows **Live Socket**.
4. In **Window 2**, sign in as **Admin** (`admin@quickbite.app`) or **Rider** (`rider@quickbite.app`).
5. In **Window 1**, go to **Orders & Dispatch** → **New Order** and place an order.
6. Observe **Window 2**: the new order appears **immediately without refreshing**, the Notification Bell counter increments, and a green live toast appears.
7. In **Window 2** (Rider), update the order status to `Out for Delivery` and watch **Window 1** update automatically in real time.

---

## Output
- Automated test `EXP 7/backend/verify-websocket.mjs` confirmed unauthenticated/invalid tokens are rejected (`Unauthorized`), Admin/Manager/Rider sockets connect with JWT, `order:created` and `order:statusUpdated` arrive in real time, and restricted `admin:alert` events are NOT delivered to Rider sockets.
- Frontend production build (`npm --prefix frontend run build`) succeeded cleanly.

### Screenshots (`EXP 7/screenshots/`)
- [x] `two-sessions-live-order.png` — Two browser sessions showing instant order sync without refresh
- [x] `live-notifications-bell.png` — Notification Bell dropdown displaying live WebSocket alerts
- [x] `websocket-status-badge.png` — Topbar showing `API Connected`, `Live Socket`, and live status banner

![Two Sessions Real-Time Order Sync](screenshots/two-sessions-live-order.png)

![Live Notifications Bell Dropdown](screenshots/live-notifications-bell.png)

![WebSocket Live Status Badge](screenshots/websocket-status-badge.png)

---

## Result
Real-time WebSocket communication using Socket.IO with JWT authentication, role-based notification rooms, automatic UI updates, reconnection handling, and proper listener cleanup was successfully implemented and verified in **QuickBite**.

---

## Date of Submission
16-12-2026
