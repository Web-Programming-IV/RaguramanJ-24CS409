import assert from 'assert';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const sharedBackendDir = path.resolve(__dirname, '../../backend');
const TEST_DB_URI = 'mongodb://127.0.0.1:27017/quickbite_exp8_test';

const { connectDatabase, seedDatabaseIfEmpty } = await import(
  pathToFileURL(path.join(sharedBackendDir, 'src', 'db.js')).href
);
const { createServer } = await import(
  pathToFileURL(path.join(sharedBackendDir, 'src', 'server.js')).href
);
const { default: Food } = await import(
  pathToFileURL(path.join(sharedBackendDir, 'src', 'models', 'Food.js')).href
);
const { default: Order } = await import(
  pathToFileURL(path.join(sharedBackendDir, 'src', 'models', 'Order.js')).href
);

const conn = await connectDatabase(TEST_DB_URI);
await conn.db.dropDatabase();
await seedDatabaseIfEmpty();

const { httpServer, io } = createServer();
await new Promise((resolve) => httpServer.listen(0, '127.0.0.1', resolve));
const { port } = httpServer.address();
const API = `http://127.0.0.1:${port}/api`;

try {
  // 1. Login Admin and Rider against MongoDB User collection
  const adminAuth = await fetch(`${API}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'admin@quickbite.app', password: 'QuickBite@123' }),
  }).then((r) => r.json());
  assert.ok(adminAuth.token);

  const riderAuth = await fetch(`${API}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'rider@quickbite.app', password: 'QuickBite@123' }),
  }).then((r) => r.json());
  assert.ok(riderAuth.token);

  // 2. Verify Food menu creation, toggle, and MongoDB persistence
  const createDishRes = await fetch(`${API}/menu`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${adminAuth.token}`,
    },
    body: JSON.stringify({
      name: 'EXP8 Paneer Tikka Bowl',
      category: 'Bowls',
      kitchen: 'Royal Tandoor',
      price: 15.25,
      prepMinutes: 16,
    }),
  });
  assert.strictEqual(createDishRes.status, 201);
  const { menuItem: createdDish } = await createDishRes.json();

  const dbFood = await Food.findById(createdDish.id);
  assert.ok(dbFood);
  assert.strictEqual(dbFood.name, 'EXP8 Paneer Tikka Bowl');

  // 3. Verify Order creation & MongoDB ObjectId reference
  const createOrderRes = await fetch(`${API}/orders`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${adminAuth.token}`,
    },
    body: JSON.stringify({
      customerName: 'EXP8 Mongo Customer',
      customerAddress: '45 Atlas Way',
      menuItemId: createdDish.id,
      quantity: 2,
    }),
  });
  assert.strictEqual(createOrderRes.status, 201);
  const { order: createdOrder } = await createOrderRes.json();
  assert.strictEqual(createdOrder.total, 30.5);

  const dbOrder = await Order.findById(createdOrder._id).populate('food');
  assert.strictEqual(dbOrder.food.name, 'EXP8 Paneer Tikka Bowl');

  // 4. Verify RBAC restrictions
  const riderUsersRes = await fetch(`${API}/users`, {
    headers: { Authorization: `Bearer ${riderAuth.token}` },
  });
  assert.strictEqual(riderUsersRes.status, 403);

  const adminUsersRes = await fetch(`${API}/users`, {
    headers: { Authorization: `Bearer ${adminAuth.token}` },
  });
  assert.strictEqual(adminUsersRes.status, 200);

  // 5. Verify Delete cleanup via API
  const delOrderRes = await fetch(`${API}/orders/${createdOrder.id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${adminAuth.token}` },
  });
  assert.strictEqual(delOrderRes.status, 200);

  const delDishRes = await fetch(`${API}/menu/${createdDish.id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${adminAuth.token}` },
  });
  assert.strictEqual(delDishRes.status, 200);

  console.log('EXP8_MONGODB_REACT_API_PASSED', {
    dbVerifiedDish: dbFood.name,
    dbPopulatedOrderFood: dbOrder.food.name,
    orderTotal: createdOrder.total,
  });
} finally {
  io.close();
  httpServer.close();
  await conn.db.dropDatabase();
  await conn.close();
}
