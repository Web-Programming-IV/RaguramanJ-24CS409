import assert from 'assert';
import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const sharedBackendDir = path.resolve(__dirname, '../../backend');
const dbPath = path.join(sharedBackendDir, 'data', 'db.json');
const originalDbSnapshot = fs.existsSync(dbPath) ? fs.readFileSync(dbPath, 'utf-8') : null;

const serverModuleUrl = pathToFileURL(path.join(sharedBackendDir, 'src', 'server.js')).href;
const { createApp } = await import(serverModuleUrl);

const app = createApp();
const server = await new Promise((resolve) => {
  const s = app.listen(0, '127.0.0.1', () => resolve(s));
});

const { port } = server.address();
const BASE = `http://127.0.0.1:${port}/api`;

try {
  // 1. Verify CORS allows http://localhost:5173 and blocks unknown origin
  const corsAllowed = await fetch(`${BASE}/health`, {
    headers: { Origin: 'http://localhost:5173' },
  });
  assert.strictEqual(corsAllowed.status, 200);
  assert.strictEqual(
    corsAllowed.headers.get('access-control-allow-origin'),
    'http://localhost:5173'
  );

  const corsBlocked = await fetch(`${BASE}/health`, {
    headers: { Origin: 'https://unauthorized-origin.example' },
  });
  assert.strictEqual(corsBlocked.status, 403);

  // 2. Register a new Manager user
  const regRes = await fetch(`${BASE}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'EXP6 Integration Manager',
      email: 'exp6-manager@quickbite.app',
      password: 'QuickBite@123',
      role: 'manager',
    }),
  });
  assert.strictEqual(regRes.status, 201);
  const regData = await regRes.json();
  assert.ok(regData.token);
  assert.strictEqual(regData.user.role, 'manager');

  // 3. Verify /api/auth/me with JWT
  const meRes = await fetch(`${BASE}/auth/me`, {
    headers: { Authorization: `Bearer ${regData.token}` },
  });
  assert.strictEqual(meRes.status, 200);

  // 4. Menu retrieval and creation as Manager
  const menuList = await fetch(`${BASE}/menu`, {
    headers: { Authorization: `Bearer ${regData.token}` },
  }).then((r) => r.json());
  assert.ok(menuList.menuItems.length >= 1);

  const addDishRes = await fetch(`${BASE}/menu`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${regData.token}`,
    },
    body: JSON.stringify({
      name: 'EXP6 Crispy Falafel Bowl',
      category: 'Bowls',
      kitchen: 'Mediterranean Grill',
      price: 13.5,
      prepMinutes: 14,
    }),
  });
  assert.strictEqual(addDishRes.status, 201);
  const { menuItem: createdDish } = await addDishRes.json();

  // 5. Order creation and status update
  const createOrderRes = await fetch(`${BASE}/orders`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${regData.token}`,
    },
    body: JSON.stringify({
      customerName: 'EXP6 Customer',
      customerAddress: '101 College Rd',
      menuItemId: createdDish.id,
      quantity: 2,
    }),
  });
  assert.strictEqual(createOrderRes.status, 201);
  const { order: createdOrder } = await createOrderRes.json();
  assert.strictEqual(createdOrder.total, 27);

  const updateOrderRes = await fetch(`${BASE}/orders/${createdOrder.id}/status`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${regData.token}`,
    },
    body: JSON.stringify({ status: 'Preparing' }),
  });
  assert.strictEqual(updateOrderRes.status, 200);

  // 6. Verify Admin login and /api/users RBAC (Manager denied 403, Admin allowed 200)
  const mgrUsersRes = await fetch(`${BASE}/users`, {
    headers: { Authorization: `Bearer ${regData.token}` },
  });
  assert.strictEqual(mgrUsersRes.status, 403);

  const adminLogin = await fetch(`${BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'admin@quickbite.app', password: 'QuickBite@123' }),
  }).then((r) => r.json());
  assert.ok(adminLogin.token);

  const adminUsersRes = await fetch(`${BASE}/users`, {
    headers: { Authorization: `Bearer ${adminLogin.token}` },
  });
  assert.strictEqual(adminUsersRes.status, 200);

  console.log('EXP6_FULLSTACK_INTEGRATION_PASSED', {
    corsOrigin: corsAllowed.headers.get('access-control-allow-origin'),
    menuCount: menuList.menuItems.length,
    createdOrderId: createdOrder.id,
    createdOrderTotal: createdOrder.total,
  });
} finally {
  server.close();
  if (originalDbSnapshot !== null) {
    fs.writeFileSync(dbPath, originalDbSnapshot, 'utf-8');
  }
}
