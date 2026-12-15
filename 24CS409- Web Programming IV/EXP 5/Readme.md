# Experiment 5: Form Validation and Error Handling in React (QuickBite)

## 1. Title
Client-Side Form Validation, Password Strength Checking, and API Error Handling in React for **QuickBite – Food Delivery Management**.

---

## 2. Aim
To implement comprehensive form validation and error handling in React for **QuickBite** login and registration forms—covering **name validation, email validation, password complexity validation, confirm password matching, required fields, inline error messages, success alerts, and API error handling**.

---

## 3. Algorithm
1. **Define Reusable Validation Rules (`EXP 5/frontend/src/utils/validation.js`)**:
   - `validateName`: Required, minimum 3 characters, starts with a letter.
   - `validateEmail`: Required, matches valid email format regex.
   - `validatePassword`: Required, minimum 8 characters for registration with uppercase, lowercase, digit, and special character (`getPasswordStrength` calculates Weak/Fair/Good/Strong).
   - `validateConfirmPassword`: Required, matches the `password` field.
2. **Track Field Interactions (`touched`, `errors`, `apiStatus` in `src/App.jsx`)**:
   - Validate individual fields on `blur` (`handleBlur`) and live on `change` once touched.
   - Validate the entire Login or Registration form before sending `fetch` requests (`noValidate` disables generic browser popups so custom QuickBite messages display cleanly).
3. **Handle API Responses & Errors Gracefully**:
   - Display inline field errors returned by the backend (`400 Bad Request` / `409 Conflict`).
   - Show clear error banners for `401 Unauthorized`, `500 Internal Server Error` (`/api/auth/simulate-error`), or offline network failures (`TypeError`).
   - Show green `#16A34A` success notifications upon valid login or registration.
4. **Server-Side Verification (`EXP 5/backend/src/server.js`)**:
   - Mirror validation checks on `POST /api/auth/register` and `POST /api/auth/login` so invalid API requests are rejected cleanly.

---

## 4. Software Required
- **Operating System**: Windows 10/11 (or macOS / Linux)
- **Runtime**: Node.js (v24.11.1 or v18+ LTS) and npm
- **Backend Libraries**: Express.js (`^4.21.2`), bcryptjs (`^2.4.3`), CORS (`^2.8.5`), dotenv (`^16.4.7`)
- **Frontend Libraries**: React (`^19.0.0`), React DOM (`^19.0.0`), Lucide React (`^0.468.0`), Vite (`^6.0.5`)

---

## 5. Program

### Key Files Structure
- `EXP 5/frontend/src/utils/validation.js` — Validation functions (`validateName`, `validateEmail`, `validatePassword`, `validateConfirmPassword`, `getPasswordStrength`, `validateLoginForm`, `validateRegisterForm`)
- `EXP 5/frontend/src/App.jsx` — QuickBite Login & Registration UI with inline validation, password visibility toggle, strength bar, success alerts, and API error handling
- `EXP 5/frontend/src/styles/theme.css` — QuickBite palette + `.qb-input-error`, `.qb-input-valid`, `.qb-field-error`, and strength meter styles
- `EXP 5/backend/src/server.js` — Express server validating `/api/auth/register`, `/api/auth/login`, and `/api/auth/simulate-error`

---

## How to Install, Configure, Run, and Test

### Step 1: Install Dependencies
```powershell
npm --prefix "EXP 5/backend" install
npm --prefix "EXP 5/frontend" install
```

### Step 2: Configure Environment Variables
```powershell
Copy-Item "EXP 5/backend/.env.example" "EXP 5/backend/.env"
Copy-Item "EXP 5/frontend/.env.example" "EXP 5/frontend/.env"
```

### Step 3: Start Backend & Frontend (2 Terminals)
**Terminal 1 — Backend (`http://localhost:5000`):**
```powershell
cd "EXP 5/backend"
npm run dev
```

**Terminal 2 — Frontend (`http://localhost:5173`):**
```powershell
cd "EXP 5/frontend"
npm run dev
```

### Step 4: Test Validation & Error Handling
1. Open `http://localhost:5173` in your browser.
2. Submit an empty Registration form → verify required-field inline error messages appear for **Name**, **Email**, **Password**, and **Confirm Password**.
3. Type a weak password (e.g. `abc`) and watch the **Password Strength** meter and complexity messages update live.
4. Register a valid user (e.g. `Raguraman J`, `ragu@quickbite.app`, `QuickBite@123`) → verify green success alert; submit the same email again → verify `409` duplicate email error handling.
5. Click **Test HTTP 500 Error** → verify friendly server error banner appears.
6. Switch to **Login Validation**, click **Fill Valid Login**, and submit → verify login success message.

---

## 6. Output
- Empty, malformed, or mismatched inputs show red (`#DC2626`) inline error messages and highlighted borders before hitting the network.
- Valid registrations and logins display green (`#16A34A`) confirmation banners.
- Server errors (`400`, `401`, `409`, `500`) and offline network errors are caught and displayed gracefully in the UI.
- Store screenshots in `EXP 5/screenshots/`.

![QuickBite Registration Validation](screenshots/register-form.jpg)

![Password Strength & Valid Fields](screenshots/register-strong-password.jpg)

![QuickBite Login Validation](screenshots/login-validation.jpg)

---

## 7. Result
Client-side and server-side form validation (name, email, password, confirm password, required fields) along with success alerts and API error handling were successfully implemented and verified for **QuickBite**.

---

## 8. Date of Submission
15-12-2026
