# Experiment 2: Building REST APIs with Express.js and MongoDB (QuickBite)

## 1. Title
Building RESTful CRUD APIs with Express.js and MongoDB (Mongoose) for **QuickBite – Food Delivery Management** (Replacing JSON File Storage with MongoDB).

---

## 2. Aim
To design and implement RESTful APIs using Node.js, Express.js, and MongoDB (via Mongoose) for the **QuickBite** project by replacing JSON file storage with MongoDB collections (**User**, **Food**, and **Order**), organizing logic into **models, controllers, and routes**, and testing `GET`, `POST`, `PUT`, and `DELETE` operations using **Postman**.

---

## 3. Algorithm
1. **Configure Database Connection (`src/config/db.js`)**:
   - Load environment variables (`PORT`, `MONGO_URI`) using `dotenv`.
   - Connect to MongoDB using `mongoose.connect(MONGO_URI)`.
2. **Define Mongoose Schemas & Models (`src/models/`)**:
   - `User.js`: `name`, `email` (unique), `role` (`admin`, `manager`, `rider`), `status` (`Active`, `Inactive`).
   - `Food.js`: `name`, `category`, `kitchen`, `price`, `prepMinutes`, `available`.
   - `Order.js`: `orderCode`, `customerName`, `customerAddress`, `kitchen`, `food` (ObjectId reference to `Food`), `quantity`, `total`, `status`, `rider` (ObjectId reference to `User`).
3. **Implement Controllers (`src/controllers/`)**:
   - Create `userController.js`, `foodController.js`, and `orderController.js` implementing `getAll`, `getById`, `create`, `update`, and `delete` functions with ObjectId validation and HTTP status codes (`200`, `201`, `400`, `404`, `409`).
4. **Define REST Routes (`src/routes/`)**:
   - Map `GET`, `POST`, `PUT`, and `DELETE` endpoints in `userRoutes.js`, `foodRoutes.js`, and `orderRoutes.js`.
   - Mount them in `src/server.js` under `/api/users`, `/api/foods`, and `/api/orders`.
5. **Seed Initial Data & Test via Postman**:
   - Automatically seed initial QuickBite records (`src/seed.js`) when collections are empty.
   - Import `EXP 2/postman/QuickBite_EXP2_Postman_Collection.json` into Postman and test all CRUD operations.

---

## 4. Software Required
- **Operating System**: Windows 10/11 (or macOS / Linux)
- **Runtime**: Node.js (v24.11.1 or v18+ LTS) and npm
- **Database**: MongoDB Community Server (running locally on `mongodb://127.0.0.1:27017` or MongoDB Atlas)
- **Backend Packages**: Express.js (`^4.21.2`), Mongoose (`^8.9.3`), CORS (`^2.8.5`), dotenv (`^16.4.7`)
- **API Testing Tool**: Postman (or Thunder Client / PowerShell `Invoke-RestMethod`)

---

## 5. Program

### Key Files Structure
- `EXP 2/backend/src/config/db.js` — Mongoose connection helper
- `EXP 2/backend/src/models/User.js` — User schema & model
- `EXP 2/backend/src/models/Food.js` — Food menu schema & model
- `EXP 2/backend/src/models/Order.js` — Order schema & model with `Food` and `User` references
- `EXP 2/backend/src/controllers/userController.js` — Users CRUD controller
- `EXP 2/backend/src/controllers/foodController.js` — Foods CRUD controller
- `EXP 2/backend/src/controllers/orderController.js` — Orders CRUD controller
- `EXP 2/backend/src/routes/userRoutes.js`, `foodRoutes.js`, `orderRoutes.js` — Express routers
- `EXP 2/backend/src/seed.js` — Initial MongoDB data seeder
- `EXP 2/backend/src/server.js` — Express application entry point
- `EXP 2/postman/QuickBite_EXP2_Postman_Collection.json` — Postman collection for testing

### API Endpoints Summary
| Resource | GET (All / By ID) | POST (Create) | PUT (Update) | DELETE (Remove) |
| --- | --- | --- | --- | --- |
| Users | `/api/users`, `/api/users/:id` | `/api/users` | `/api/users/:id` | `/api/users/:id` |
| Foods | `/api/foods`, `/api/foods/:id` | `/api/foods` | `/api/foods/:id` | `/api/foods/:id` |
| Orders | `/api/orders`, `/api/orders/:id` | `/api/orders` | `/api/orders/:id` | `/api/orders/:id` |

---

## How to Install, Configure, Run, and Test

### Step 1: Install Dependencies
```powershell
cd "EXP 2/backend"
npm install
```

### Step 2: Configure Environment Variables
Copy `.env.example` to `.env` (never commit `.env`):
```powershell
Copy-Item ".env.example" ".env"
```
Make sure MongoDB is running locally (`mongodb://127.0.0.1:27017/quickbite_exp2`).

### Step 3: Start the Express + MongoDB Server
```powershell
npm run dev
```
Expected console output:
```text
MongoDB connected: 127.0.0.1/quickbite_exp2
QuickBite EXP 2 API running on http://localhost:5000
```

### Step 4: Test with Postman
1. Open **Postman** → **Import** → select `EXP 2/postman/QuickBite_EXP2_Postman_Collection.json`.
2. Run **Health Check** (`GET http://localhost:5000/api/health`).
3. Run **GET All Users**, **GET All Foods**, and **GET All Orders** to view the seeded MongoDB documents.
4. Copy a `foodId` from **GET All Foods** into the collection variable `foodId`, then run **POST Create Order**, **PUT Update Order**, and **DELETE Order** to verify full CRUD persistence in MongoDB.

---

## 6. Output
- `GET /api/health` returns `status: "ok"` and `database: "MongoDB (Mongoose)"`.
- `POST`, `GET`, `PUT`, and `DELETE` requests on `/api/users`, `/api/foods`, and `/api/orders` persist and update documents in the `quickbite_exp2` MongoDB database.
- `POST /api/orders` automatically looks up the referenced `Food` item, calculates `total = price * quantity`, and populates food & rider details.
- Save your Postman and MongoDB Compass screenshots in `EXP 2/screenshots/`.

![GET All Foods Output](screenshots/get-foods.png)

---

## 7. Result
The **QuickBite** backend REST API was successfully migrated from JSON file storage to **MongoDB using Mongoose**, with structured **User, Food, and Order** models, controllers, routes, and verified `GET`, `POST`, `PUT`, and `DELETE` CRUD operations.

---

## 8. Date of Submission
15-12-2026
