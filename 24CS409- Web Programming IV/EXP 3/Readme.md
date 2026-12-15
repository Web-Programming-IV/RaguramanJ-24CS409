# Experiment 3: Building the Frontend with React (QuickBite)

## 1. Title
Building a Responsive Multi-Page Food Delivery Frontend with React, React Hooks, and React Router for **QuickBite – Food Delivery Management**.

---

## 2. Aim
To design and build an interactive, responsive frontend application for **QuickBite** reusing the QuickBite brand system (`#FF6B00`, `#080808`, `#FFF9F3`, `#FFFFFF`), reusable React components, **React Hooks** (`useState`, `useEffect`, `useMemo`), and **React Router** (`BrowserRouter`, `Routes`, `Route`, `NavLink`) covering the **Dashboard**, **Food Menu**, and **Order Management** pages.

---

## 3. Algorithm
1. **Configure Routing (`src/main.jsx` and `src/App.jsx`)**:
   - Wrap `<App />` inside `<BrowserRouter>` from `react-router-dom`.
   - Define routes for `/dashboard`, `/orders`, and `/menu` with default redirection to `/dashboard`.
2. **Create Reusable QuickBite UI Components (`src/components/`)**:
   - `BrandLogo.jsx`: Displays `/quickbite-logo.webp` with `object-fit: contain` inside non-distorting containers.
   - `StatusBadge.jsx`: Color-coded status pills for `Pending`, `Preparing`, `Out for Delivery`, `Delivered`, and `Cancelled`.
   - `Sidebar.jsx`: Responsive navigation drawer using `<NavLink>` so the active route highlights in QuickBite Primary Orange (`#FF6B00`).
3. **Manage Application State with React Hooks (`src/App.jsx`)**:
   - Initialize `menuItems` and `orders` via `useState` (persisted in `localStorage` via `useEffect`).
   - Implement state handlers: `handleCreateOrder`, `handleUpdateStatus`, `handleAddDish`, `handleToggleDish`, and `handleResetDemo`.
4. **Build Views (`src/pages/`)**:
   - `DashboardView.jsx`: KPI summary cards, recent orders table, and visual status breakdown bars.
   - `OrdersView.jsx`: Search and status filtering with `useMemo`, new order modal, and inline status selector.
   - `MenuView.jsx`: Category filter dropdown, dish cards, availability toggle, and add dish modal.
5. **Apply Responsive CSS (`src/styles/theme.css`)**:
   - Use CSS Grid and media queries (`@media (max-width: 1024px)` and `@media (max-width: 780px)`) with a mobile menu toggle button.

---

## 4. Software Required
- **Operating System**: Windows 10/11 (or macOS / Linux)
- **Runtime**: Node.js (v24.11.1 or v18+ LTS) and npm
- **Frontend Libraries**: React (`^19.0.0`), React DOM (`^19.0.0`), React Router DOM (`^7.1.1`), Lucide React (`^0.468.0`), Vite (`^6.0.5`)
- **Code Editor & Browser**: Visual Studio Code, Google Chrome / Microsoft Edge

---

## 5. Program

### Key Files Structure
- `EXP 3/frontend/index.html` — Page title (`QuickBite – Food Delivery Management | EXP 3`) and QuickBite favicon
- `EXP 3/frontend/public/quickbite-logo.webp` — Official QuickBite logo
- `EXP 3/frontend/src/styles/theme.css` — QuickBite color palette and responsive layout rules
- `EXP 3/frontend/src/components/Sidebar.jsx` — React Router `<NavLink>` sidebar with mobile toggle
- `EXP 3/frontend/src/components/BrandLogo.jsx` & `StatusBadge.jsx` — Reusable UI components
- `EXP 3/frontend/src/pages/DashboardView.jsx` — Dashboard KPIs & order pipeline
- `EXP 3/frontend/src/pages/OrdersView.jsx` — Order search, filtering, creation, and status updates
- `EXP 3/frontend/src/pages/MenuView.jsx` — Category filtering, dish creation, and availability toggle
- `EXP 3/frontend/src/App.jsx` — Router & React Hooks state orchestration

---

## How to Install, Configure, Run, and Test

### Step 1: Install Dependencies
```powershell
cd "EXP 3/frontend"
npm install
```

### Step 2: Configure Environment Variables
```powershell
Copy-Item ".env.example" ".env"
```

### Step 3: Start the Frontend Development Server
```powershell
npm run dev
```

### Step 4: Test Functionality
1. Open `http://localhost:5173` in your browser.
2. Verify `/dashboard` displays the QuickBite logo, KPI cards, and pipeline breakdown.
3. Click **Orders Management** (`/orders`), search/filter orders, place a new order via **New Order**, and update an order status.
4. Click **Food Menu** (`/menu`), filter by category, add a dish, and toggle **Pause Dish / Activate**.
5. Resize the browser window below `780px` to verify the responsive layout and mobile menu button.

---

## 6. Output
- Multi-page React application runs cleanly across `/dashboard`, `/orders`, and `/menu` with active orange (`#FF6B00`) sidebar navigation.
- Creating orders, updating statuses, adding dishes, and toggling dish availability immediately update Dashboard KPIs and persist across refreshes.
- Store desktop and mobile screenshots in `EXP 3/screenshots/`.

![QuickBite Dashboard](screenshots/dashboard.png)

![QuickBite Orders Management](screenshots/orders.png)

![QuickBite Food Menu](screenshots/food-menu.png)

---

## 7. Result
The responsive **QuickBite** React frontend was successfully implemented using reusable components, React Hooks (`useState`, `useEffect`, `useMemo`), and React Router (`react-router-dom`) and verified via production build testing.

---

## 8. Date of Submission
15-12-2026
