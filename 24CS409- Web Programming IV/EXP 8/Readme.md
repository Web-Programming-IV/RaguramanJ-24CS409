# EXPERIMENT 08

## Title
Integrating MongoDB with React for Dynamic Data Display in **QuickBite – Food Delivery Management System**.

---

## Aim
To connect the QuickBite Express.js backend permanently to **MongoDB** via **Mongoose** (`User`, `Food`, `Order` models) and dynamically retrieve, display, refresh, and manage live database records in React with reusable loading, empty-state, and error components while enforcing role-based access control.

---

## Algorithm
1. **Follow Secure 4-Tier Architecture**:
   `React Frontend → Express REST API → Mongoose ODM → MongoDB`
   *(React never connects directly to MongoDB or stores database credentials.)*
2. **Define Mongoose Models (`backend/src/models/`)**:
   - `User.js`: `name`, `email`, `passwordHash`, `role`, `status`
   - `Food.js`: `name`, `category`, `kitchen`, `price`, `prepMinutes`, `available`
   - `Order.js`: `orderCode`, `customerName`, `customerAddress`, `kitchen`, `food` (ObjectId ref `Food`), `items`, `total`, `status`, `rider` (ObjectId ref `User`), `etaMinutes`
3. **Database Connection & Seeding (`backend/src/db.js`)**:
   - Connect using `mongoose.connect(MONGODB_URI)`.
   - Seed initial QuickBite users, dishes, and orders when collections are empty (`seedDatabaseIfEmpty()`).
4. **Update Express API Routes (`backend/src/routes/`)**:
   - Replace JSON file reads/writes with async Mongoose CRUD queries (`find`, `findById`, `create`, `save`, `findByIdAndDelete`, `populate`).
5. **Dynamic React Display (`frontend/src/components/DataState.jsx`, `pages/`)**:
   - Display loading indicators (`<LoadingCard />`), empty states (`<EmptyState />`), and retryable error banners (`<ErrorBanner />`).
   - Automatically re-fetch fresh MongoDB records after every create, update, toggle, or delete action.

---

## Software Required
- **Operating System**: Windows 10/11 (or macOS / Linux)
- **Runtime & Database**: Node.js (`v24.11.1` or v18+ LTS), MongoDB Community Server (`127.0.0.1:27017`)
- **Backend Packages**: `mongoose`, `express`, `cors`, `dotenv`, `bcryptjs`, `jsonwebtoken`, `socket.io`
- **Frontend Packages**: `react`, `react-dom`, `lucide-react`, `socket.io-client`, `vite`

---

## Program

### Important Source Files
- **Shared Backend**:
  - `backend/src/db.js` — MongoDB connection & initial seed logic
  - `backend/src/models/User.js`, `Food.js`, `Order.js` — Mongoose schemas & DTO helpers
  - `backend/src/middleware/auth.js` & `backend/src/socket.js` — Verify JWTs against MongoDB `User` collection
  - `backend/src/routes/auth.js`, `menu.js`, `orders.js`, `users.js` — Async MongoDB REST endpoints (including `DELETE /api/menu/:id` and `DELETE /api/orders/:id`)
- **Shared Frontend**:
  - `frontend/src/components/DataState.jsx` — Reusable `LoadingCard`, `EmptyState`, `ErrorBanner`
  - `frontend/src/pages/DashboardPage.jsx`, `OrdersView.jsx`, `MenuView.jsx` — Re-fetch MongoDB data after mutations and render loading/empty/error states
- **EXP 8 Deliverables**:
  - `EXP 8/backend/verify-mongodb-integration.mjs` — Automated API + MongoDB verification script
  - `EXP 8/backend/.env.example`, `EXP 8/frontend/.env.example`, `EXP 8/frontend/src/components/DataState.jsx`

---

## How to Install, Configure, Run, and Test

### Step 1: Ensure MongoDB Is Running & Install Dependencies
```powershell
npm --prefix backend install
npm --prefix frontend install
```

### Step 2: Configure Environment Variables
```powershell
Copy-Item "backend/.env.example" "backend/.env"
Copy-Item "frontend/.env.example" "frontend/.env"
```
Verify `MONGODB_URI=mongodb://127.0.0.1:27017/quickbite` in `backend/.env`.

### Step 3: Start Backend & Frontend (2 Terminals)
```powershell
# Terminal 1
cd backend
npm run dev

# Terminal 2
cd frontend
npm run dev
```

### Step 4: Automated Verification & Browser Testing
1. Run the automated MongoDB + Express test:
   ```powershell
   npm --prefix "EXP 8/backend" test
   ```
2. Open `http://localhost:5173`, sign in as **Admin**, and add a new dish in **Menu & Kitchens** + place an order in **Orders & Dispatch**.
3. Refresh the browser page (`F5`) or restart the backend server to confirm all records persist in **MongoDB** (`quickbite` database).
4. Filter Orders to an unused status (or delete test items) to verify the reusable **EmptyState** card displays cleanly.

---

## Output
- Automated test `EXP 8/backend/verify-mongodb-integration.mjs` verified MongoDB seeding, Dish creation (`Food.findById`), Order creation with populated Food reference (`Order.findById(...).populate('food')`), RBAC (`403` for Rider on `/api/users`), and `DELETE` cleanup.
- Frontend production build (`npm --prefix frontend run build`) succeeded cleanly.

### Screenshots (`EXP 8/screenshots/`)
- [x] `mongodb-dashboard-data.png` — Dashboard & Orders displaying live MongoDB records
- [x] `mongodb-menu-crud.png` — Dish created/updated in Menu & Kitchens
- [x] `empty-state-ui.png` — Empty state displayed when no records match

![MongoDB Dashboard Data](screenshots/mongodb-dashboard-data.png)

![MongoDB Menu CRUD](screenshots/mongodb-menu-crud.png)

![Reusable Empty State UI](screenshots/empty-state-ui.png)

---

## Result
The **QuickBite** full-stack application was successfully integrated with **MongoDB via Mongoose**, displaying live database data dynamically in React with loading states, empty-state messages, error handling, post-mutation refresh, and role-based access enforcement.

---

## Date of Submission
16-12-2026
