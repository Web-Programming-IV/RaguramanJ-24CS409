# EXPERIMENT 09

## Title
Advanced Data Operations with MongoDB (Filtering, Sorting, Pagination, Searching, Aggregation, Relationships, Indexes, and Query Validation) for **QuickBite – Food Delivery Management System**.

---

## Aim
To implement advanced MongoDB and Mongoose operations on **QuickBite** (`User`, `Food`, `Order`) including multi-field filtering, sorting, server-side pagination, regex search, MongoDB aggregation pipelines, referenced document population, schema indexing, and query parameter validation connected to the React frontend.

---

## Algorithm
1. **Add Schema Indexes (`backend/src/models/User.js`, `Food.js`, `Order.js`)**:
   - `Food`: `{ category: 1, available: 1 }`, `{ price: 1 }`, `{ name: 1 }`
   - `Order`: `{ status: 1, createdAt: -1 }`, `{ rider: 1, status: 1 }`, `{ customerName: 1 }`
   - `User`: `{ role: 1, status: 1 }`, `{ name: 1 }`
2. **Validate Query Parameters (`backend/src/utils/queryParams.js`)**:
   - Validate `page >= 1`, `1 <= limit <= 100`, whitelisted `sortBy` fields, and `order` (`asc` | `desc`), returning HTTP `400` for invalid values.
   - Escape user search terms with `escapeRegex()` to prevent regex injection.
3. **Implement Server-Side Filtering, Sorting, Searching & Pagination (`routes/menu.js`, `orders.js`, `users.js`)**:
   - Combine filters (`category`, `available`, `status`, `role`, `$or` search) with `.sort()`, `.skip()`, `.limit()`, `.lean()`, and `.populate('food').populate('rider')`.
   - Execute data queries and `countDocuments()` concurrently with `Promise.all()`, returning `{ pagination: { page, limit, totalRecords, totalPages, hasNextPage, hasPrevPage } }`.
4. **Implement MongoDB Aggregation Pipeline (`backend/src/routes/analytics.js`)**:
   - `GET /api/analytics/summary` computes `totalOrders`, `totalRevenue` (excluding `Cancelled`), `activeOrders`, `deliveredOrders`, status-wise counts/revenue, and category-wise food statistics (`$group` + `$avg` + `$cond`).
5. **Connect React Views (`OverviewView.jsx`, `OrdersView.jsx`, `MenuView.jsx`, `TeamView.jsx`, `PaginationBar.jsx`)**:
   - Render MongoDB aggregation statistics on the Dashboard and server-driven filter, sort, search, and pagination controls across Orders, Menu, and Team.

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
  - `backend/src/models/User.js`, `Food.js`, `Order.js` — Schema indexes and references
  - `backend/src/utils/queryParams.js` — Query validation, regex escaping, and pagination metadata builder
  - `backend/src/routes/analytics.js` — `GET /api/analytics/summary` MongoDB aggregation pipeline
  - `backend/src/routes/menu.js`, `orders.js`, `users.js` — Filtering, sorting, search, pagination, `.lean()`, and `.populate()`
- **Shared Frontend**:
  - `frontend/src/api/client.js` — `toQueryString()` & `analyticsApi.summary()`
  - `frontend/src/components/PaginationBar.jsx` — Reusable pagination bar
  - `frontend/src/pages/OverviewView.jsx`, `OrdersView.jsx`, `MenuView.jsx`, `TeamView.jsx` — Live filter, sort, search, pagination, and aggregation tables
- **EXP 9 Deliverables**:
  - `EXP 9/backend/verify-advanced-mongo.mjs` — Automated verification of indexes, filters, sorting, pagination, search, aggregations, and validation errors

---

## How to Install, Configure, Run, and Test

### Step 1: Ensure MongoDB Is Running & Install Dependencies
```powershell
npm --prefix backend install
npm --prefix frontend install
```

### Step 2: Start Backend & Frontend (2 Terminals)
```powershell
# Terminal 1
cd backend
npm run dev

# Terminal 2
cd frontend
npm run dev
```

### Step 3: Automated Verification & UI Testing
1. Run the automated EXP 9 MongoDB operations test:
   ```powershell
   npm --prefix "EXP 9/backend" test
   ```
2. Open `http://localhost:5173`, sign in as **Admin**, and inspect the **Category-Wise Menu Aggregation** table on the Dashboard (`$102.75` revenue from non-cancelled orders across 5 orders).
3. Open **Orders & Dispatch**, test searching (`Elena`), filtering by status (`Delivered`), sorting (`Highest Total`), and navigating pages with **Previous / Next**.
4. Open **Menu & Kitchens**, filter by category/availability, and sort by **Price: Low to High**.

---

## Output
- Automated test `EXP 9/backend/verify-advanced-mongo.mjs` verified schema indexes, menu category/availability filters & price sorting, order pagination (`page=1&limit=2`), regex searching, empty search results, user role filtering, MongoDB `$group` aggregation (`totalOrders: 5`, `totalRevenue: 102.75`, `categoryStats: 5`), and `400` validation rejections on invalid query params/IDs.
- Frontend production build (`npm --prefix frontend run build`) succeeded cleanly.

### Screenshots (`EXP 9/screenshots/`)
- [x] `aggregation-dashboard.png` — Dashboard showing MongoDB `$group` category statistics & totals
- [x] `orders-filter-sort-pagination.png` — Orders view with search, status filter, sort, and pagination bar
- [x] `menu-price-sort-filter.png` — Menu view filtered and sorted by price

![MongoDB Aggregation Pipeline Dashboard](screenshots/aggregation-dashboard.png)

![Orders Filter Sort and Pagination](screenshots/orders-filter-sort-pagination.png)

![Menu Availability Filter and Price Sort](screenshots/menu-price-sort-filter.png)

---

## Result
Advanced MongoDB and Mongoose operations—including multi-field filtering, sorting, pagination, regex search, aggregation pipelines, populated references, schema indexing, and query validation—were successfully implemented, integrated with React, and verified on **QuickBite**.

---

## Date of Submission
16-12-2026
