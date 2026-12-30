# EXPERIMENT 10

## Title
Deployment of MERN Application on Cloud (**QuickBite – Food Delivery Management System**).

---

## Aim
To prepare and configure the **QuickBite** MERN full-stack application (React + Vite frontend, Node.js + Express + Socket.IO backend, and MongoDB database) for cloud deployment with production environment variables, CORS origin protection, JWT authentication, persistent WebSockets, and hosted MongoDB Atlas connectivity.

---

## Recommended Cloud Architecture & Free-Tier Limits

| Layer | Recommended Service | Why Suitable for QuickBite | Free-Tier Limits & Cost |
| --- | --- | --- | --- |
| **Database** | **MongoDB Atlas** (`M0 Free`) | Managed cloud MongoDB (`mongodb+srv://`) compatible with all Mongoose models, indexes, and aggregations. | **\$0/month**; 512 MB storage; shared RAM/CPU. |
| **Backend + WebSockets** | **Render** (`Free Web Service`) | Runs persistent Node.js Express + **Socket.IO** WebSockets cleanly (unlike serverless-only hosts). Configured via `render.yaml`. | **\$0/month**; sleeps after 15 mins of inactivity (~30–50s cold start on wake). |
| **Frontend** | **Vercel** (`Hobby Free Tier`) | Fast global CDN for Vite React builds with automatic GitHub deploys and SPA routing (`frontend/vercel.json`). | **\$0/month**; 100 GB bandwidth/month for personal/student projects. |

> **Deployment Status Note:** Because cloud provider accounts (MongoDB Atlas, Render, Vercel) are not signed in from this local workstation, the production configurations and readiness tests have been verified locally—the live cloud deployment steps below remain to be executed in your cloud dashboards.

---

## Algorithm
1. **Harden Backend for Production (`backend/src/config.js`, `backend/src/server.js`)**:
   - Enable `app.set('trust proxy', 1)` for HTTPS reverse proxies on Render.
   - Enforce `validateProductionEnv()` so `NODE_ENV=production` requires non-default `JWT_SECRET` and `MONGODB_URI`.
   - Normalize `CLIENT_URL` origins for both Express CORS and Socket.IO CORS.
   - Add `GET /` status route, `GET /api/health` database/WebSocket check, and graceful `SIGTERM`/`SIGINT` shutdown.
2. **Prepare Frontend for Production (`frontend/src/api/client.js`, `socket.js`, `vercel.json`)**:
   - Configure `VITE_API_URL` and `VITE_SOCKET_URL` for production URLs.
   - Add `frontend/vercel.json` SPA rewrite so refreshing client routes serves `index.html`.
   - Build optimized static bundle into `frontend/dist/` via `npm run build`.
3. **Create Cloud Blueprints & Templates**:
   - Root `render.yaml` (`rootDir: backend`, `buildCommand: npm install`, `startCommand: npm start`, `healthCheckPath: /api/health`).
   - `EXP 10/backend/.env.example` and `EXP 10/frontend/.env.example` (never committing real `.env` files or secrets).
4. **Verify Production Readiness Locally (`EXP 10/backend/verify-production-readiness.mjs`)**:
   - Run backend in `NODE_ENV=production` against MongoDB, verify CORS, JWT login, and aggregation endpoints, and verify `frontend/dist/index.html` exists.

---

## Software Required
- **Local Runtime**: Node.js (`v24.11.1` or v18+ LTS) and npm
- **Cloud Platforms (Free Tiers)**: GitHub, MongoDB Atlas, Render, Vercel
- **Production Config Files**: `render.yaml`, `frontend/vercel.json`, `EXP 10/backend/.env.example`, `EXP 10/frontend/.env.example`

---

## Program

### Important Source & Deployment Files
- `render.yaml` — Render Web Service blueprint for `backend/`
- `frontend/vercel.json` — Vercel SPA rewrite configuration
- `backend/src/config.js` & `backend/src/server.js` — Production environment validation, proxy trust, CORS, graceful shutdown, and health endpoints
- `frontend/src/api/client.js` & `frontend/src/api/socket.js` — Production `VITE_API_URL` and `VITE_SOCKET_URL` resolution
- `EXP 10/backend/.env.example` & `EXP 10/frontend/.env.example` — Production environment variable templates
- `EXP 10/backend/verify-production-readiness.mjs` — Automated production verification suite

---

## Step-by-Step Cloud Deployment Instructions (Beginner-Friendly)

### Step 1: Create Cloud MongoDB Database (MongoDB Atlas — Free M0)
1. Sign up/sign in at `https://www.mongodb.com/cloud/atlas`.
2. Create a free **M0** cluster → create a database user (save username & password).
3. Under **Network Access**, allow access from anywhere (`0.0.0.0/0`) so Render can connect.
4. Click **Connect → Drivers** and copy your `MONGODB_URI` connection string (insert your database user password and set database name `/quickbite`).

### Step 2: Deploy Backend + WebSockets on Render (Free Web Service)
1. Sign in at `https://render.com` with GitHub.
2. Click **New + → Web Service** and select your GitHub repo (`Raguraman-J/web_programming_4`).
3. Configure:
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Health Check Path:** `/api/health`
4. Add **Environment Variables** in Render (do not share or commit these values):
   - `NODE_ENV` = `production`
   - `PORT` = `10000`
   - `MONGODB_URI` = `<your MongoDB Atlas connection string>`
   - `JWT_SECRET` = `<a strong 32+ character random secret>`
   - `CLIENT_URL` = `http://localhost:5173` *(update to your Vercel URL after Step 3!)*
5. Deploy and copy your live backend URL (for example `https://quickbite-backend.onrender.com`).

### Step 3: Deploy Frontend on Vercel (Free Hobby Tier)
1. Sign in at `https://vercel.com` with GitHub.
2. Click **Add New → Project** and import your GitHub repository.
3. Configure:
   - **Root Directory:** `frontend`
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Add **Environment Variables** in Vercel:
   - `VITE_API_URL` = `https://<your-render-backend>.onrender.com/api`
   - `VITE_SOCKET_URL` = `https://<your-render-backend>.onrender.com`
5. Deploy and copy your live Vercel URL (for example `https://quickbite-app.vercel.app`).
6. **Important Final Step:** Go back to Render → **Environment** → set `CLIENT_URL` = `https://<your-vercel-domain>.vercel.app` and redeploy so CORS + WebSockets accept your live frontend!

### Step 4: Verify Production Readiness Locally Before Deploying
```powershell
npm --prefix frontend run build
npm --prefix "EXP 10/backend" test
```

### Step 5: Post-Deployment Verification Checklist
Once deployed on Vercel + Render + MongoDB Atlas, test:
- [ ] `GET https://<render-url>/api/health` returns `database: "MongoDB connected"` and `environment: "production"`
- [ ] Registration and Login (`admin@quickbite.app` / `QuickBite@123`)
- [ ] Food Menu retrieval, creation, and availability toggle
- [ ] Order creation and status updates
- [ ] Real-time WebSocket notifications across two open tabs (`Live Socket` badge)
- [ ] Dashboard MongoDB aggregations, filtering, sorting, and pagination

---

## Output
- Production frontend build (`npm --prefix frontend run build`) succeeded cleanly (`frontend/dist/`).
- Automated production verification (`EXP 10/backend/verify-production-readiness.mjs`) passed in `NODE_ENV=production` verifying `GET /`, `GET /api/health`, production CORS (`https://quickbite-cloud.vercel.app` allowed, untrusted origin `403`), JWT login, and MongoDB aggregations.

### Screenshots (`EXP 10/screenshots/`)
- [x] `production-health-endpoint.png` — Backend running in `NODE_ENV=production` verifying MongoDB & Socket.IO readiness
- [x] `production-frontend-build.png` — Compiled `frontend/dist` production build connected to the production backend
- [ ] `mongodb-atlas-cluster.png` — MongoDB Atlas M0 cluster & collections *(capture after cloud deploy)*
- [ ] `render-backend-live.png` — Render live `/api/health` response *(capture after cloud deploy)*
- [ ] `vercel-frontend-live.png` — Live deployed QuickBite app on Vercel *(capture after cloud deploy)*

![Production Backend Health Endpoint](screenshots/production-health-endpoint.png)

![Production Frontend Build Connected](screenshots/production-frontend-build.png)

---

## Result
The **QuickBite** MERN application was hardened and configured for production cloud deployment (MongoDB Atlas, Render, and Vercel) with verified production builds, environment templates, CORS protection, JWT validation, and WebSocket support. Live cloud deployment awaits your Atlas/Render/Vercel account sign-in using the steps above.

---

## Date of Submission
16-12-2026
