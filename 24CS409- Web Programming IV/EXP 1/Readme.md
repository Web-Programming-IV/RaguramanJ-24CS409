# Experiment 1: Introduction to MERN Stack (QuickBite)

## 1. Title
Introduction to MERN Stack – Setup of Node.js, Express.js, and React with Basic Frontend–Backend Communication for **QuickBite – Food Delivery Management**.

---

## 2. Aim
To understand the MERN (MongoDB, Express.js, React, Node.js) stack architecture and set up a working Node.js + Express backend server and React (Vite) frontend application for **QuickBite**, demonstrating live frontend-to-backend HTTP communication (`GET` and `POST` requests).

---

## 3. Algorithm
1. **Understand MERN Architecture**:
   - **MongoDB (M)**: NoSQL document database that stores QuickBite records (users, dishes, orders).
   - **Express.js (E)**: Backend web framework on Node.js that defines API routes and middleware.
   - **React (R)**: Frontend library that builds the interactive QuickBite interface and sends HTTP requests via `fetch`.
   - **Node.js (N)**: JavaScript runtime environment executing the Express server.
2. **Initialize Backend (`EXP 1/backend`)**:
   - Create `package.json` with `express`, `cors`, and `dotenv`.
   - Create `.env.example` containing `PORT`, `APP_NAME`, and `CLIENT_ORIGIN`.
   - Implement `src/server.js` with `GET /api/health`, `GET /api/mern-info`, and `POST /api/message` endpoints.
3. **Initialize Frontend (`EXP 1/frontend`)**:
   - Create `package.json` with `react`, `react-dom`, `vite`, and `@vitejs/plugin-react`.
   - Configure `vite.config.js` to proxy `/api` requests to `http://localhost:5000`.
   - Place the QuickBite logo at `public/quickbite-logo.webp` and configure `index.html` with the QuickBite title and favicon.
   - Implement `src/App.jsx` to fetch server health and MERN layer details on load, plus send a custom message from React to Express.
4. **Run and Test**:
   - Install dependencies in both `backend` and `frontend`.
   - Start the Express server and Vite dev server.
   - Verify live connection status, MERN architecture cards, and message round-trip.

---

## 4. Software Required
- **Operating System**: Windows 10/11 (or macOS / Linux)
- **Runtime**: Node.js (v24.11.1 or v18+ LTS) and npm
- **Backend Libraries**: Express.js (`^4.21.2`), CORS (`^2.8.5`), dotenv (`^16.4.7`)
- **Frontend Libraries**: React (`^19.0.0`), React DOM (`^19.0.0`), Vite (`^6.0.5`)
- **Code Editor & Browser**: Visual Studio Code, Google Chrome / Microsoft Edge

---

## 5. Program

### Backend (`EXP 1/backend/src/server.js`)
```javascript
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const APP_NAME = process.env.APP_NAME || 'QuickBite';

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    app: APP_NAME,
    tagline: 'Order • Enjoy • Repeat',
    runtime: `Node.js ${process.version}`,
    framework: 'Express.js',
    timestamp: new Date().toISOString(),
  });
});

app.get('/api/mern-info', (_req, res) => {
  res.json({
    project: 'QuickBite – Food Delivery Management',
    layers: [
      { letter: 'M', name: 'MongoDB', role: 'Stores users, restaurant menus, and food delivery orders as JSON-like documents.' },
      { letter: 'E', name: 'Express.js', role: 'Handles HTTP routes, middleware, and REST API responses on the backend.' },
      { letter: 'R', name: 'React', role: 'Renders the interactive QuickBite UI and communicates with backend APIs.' },
      { letter: 'N', name: 'Node.js', role: 'Executes JavaScript on the server to run Express and manage requests.' },
    ],
  });
});

app.post('/api/message', (req, res) => {
  const { name, message } = req.body || {};
  const sender = String(name || 'QuickBite Student').trim();
  const text = String(message || 'Hello from React!').trim();

  res.json({
    received: true,
    reply: `Express received "${text}" from ${sender} at ${new Date().toLocaleTimeString()}.`,
  });
});

app.listen(PORT, () => {
  console.log(`${APP_NAME} EXP 1 Express server running on http://localhost:${PORT}`);
});
```

### Frontend (`EXP 1/frontend/src/App.jsx`)
- Fetches `/api/health` and `/api/mern-info` inside `useEffect`.
- Displays QuickBite branding (`quickbite-logo.webp`, `"Order • Enjoy • Repeat"`), live server status badge, MERN stack architecture cards, and a `POST /api/message` form to verify round-trip communication.

---

## How to Install, Configure, Run, and Test

### Step 1: Install Dependencies
Open a terminal in `EXP 1`:
```powershell
npm --prefix backend install
npm --prefix frontend install
```

### Step 2: Configure Environment Variables
Copy the example environment files (do not commit `.env`):
```powershell
Copy-Item "backend/.env.example" "backend/.env"
Copy-Item "frontend/.env.example" "frontend/.env"
```

### Step 3: Start the Application (2 Terminals)
**Terminal 1 — Start Backend (`http://localhost:5000`):**
```powershell
cd "EXP 1/backend"
npm run dev
```

**Terminal 2 — Start Frontend (`http://localhost:5173`):**
```powershell
cd "EXP 1/frontend"
npm run dev
```

### Step 4: Test Functionality
1. Open `http://localhost:5173` in your browser.
2. Confirm the top-right badge shows **Express Backend Connected** and the runtime displays your Node.js version.
3. Enter your name and a short message in the **Test Frontend ↔ Backend Communication** card and click **Send to Express Server**.
4. Confirm the green server reply banner appears.

---

## 6. Output
- Express backend responds on `http://localhost:5000/api/health` with `status: "ok"`, `app: "QuickBite"`, and Node.js runtime info.
- React frontend loads on `http://localhost:5173` with QuickBite branding, live backend status, 4 MERN architecture cards, and interactive `POST /api/message` echo confirmation.
- Store screenshots in `EXP 1/screenshots/`.

![QuickBite EXP 1 MERN Output](screenshots/quickbite-exp1-output.png)

---

## 7. Result
The Node.js, Express.js, and React setup for **QuickBite – Food Delivery Management** was successfully implemented and verified. Basic frontend-to-backend communication (`GET` and `POST`) works cleanly over HTTP/JSON.

---

## 8. Date of Submission
15-12-2026
