import assert from 'assert';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const sharedBackendDir = path.resolve(__dirname, '../../backend');
const TEST_DB_URI = 'mongodb://127.0.0.1:27017/quickbite_exp9_test';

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
await Promise.all([Food.syncIndexes(), Order.syncIndexes()]);

const { httpServer, io } = createServer();
await new Promise((resolve) => httpServer.listen(0, '127.0.0.1', resolve));
const { port } = httpServer.address();
const API = `http://127.0.0.1:${port}/api`;

try {
  const adminAuth = await fetch(`${API}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'admin@quickbite.app', password: 'QuickBite@123' }),
  }).then((r) => r.json());
  const headers = { Authorization: `Bearer ${adminAuth.token}` };

  // 1. Verify Indexes created
  const foodIndexes = await Food.collection.indexes();
  assert.ok(foodIndexes.some((idx) => idx.key.category === 1 && idx.key.available === 1));

  // 2. Filtering + Sorting on Menu
  const menuSorted = await fetch(
    `${API}/menu?available=true&sortBy=price&order=asc`,
    { headers }
  ).then((r) => r.json());
  assert.strictEqual(menuSorted.menuItems.length, 4);
  assert.ok(menuSorted.menuItems[0].price <= menuSorted.menuItems[1].price);

  const bowlsOnly = await fetch(`${API}/menu?category=Bowls`, { headers }).then((r) =>
    r.json()
  );
  assert.strictEqual(bowlsOnly.menuItems.length, 1);
  assert.strictEqual(bowlsOnly.menuItems[0].category, 'Bowls');

  // 3. Pagination on Orders
  const page1 = await fetch(`${API}/orders?page=1&limit=2&sortBy=total&order=desc`, {
    headers,
  }).then((r) => r.json());
  assert.strictEqual(page1.orders.length, 2);
  assert.strictEqual(page1.pagination.totalRecords, 5);
  assert.strictEqual(page1.pagination.totalPages, 3);
  assert.strictEqual(page1.pagination.hasNextPage, true);
  assert.ok(page1.orders[0].food && page1.orders[0].food.name);

  // 4. Searching + Empty search handling
  const searchOrders = await fetch(`${API}/orders?search=Elena`, { headers }).then((r) =>
    r.json()
  );
  assert.strictEqual(searchOrders.orders.length, 1);
  assert.strictEqual(searchOrders.orders[0].customerName, 'Elena Rostova');

  const emptySearch = await fetch(`${API}/menu?search=NonExistentDishXYZ`, {
    headers,
  }).then((r) => r.json());
  assert.strictEqual(emptySearch.menuItems.length, 0);
  assert.strictEqual(emptySearch.pagination.totalRecords, 0);

  // 5. Users Filtering & Search (Admin)
  const searchUsers = await fetch(`${API}/users?role=rider&search=Carlos`, {
    headers,
  }).then((r) => r.json());
  assert.strictEqual(searchUsers.users.length, 1);
  assert.strictEqual(searchUsers.users[0].role, 'rider');

  // 6. MongoDB Aggregation Summary
  const summary = await fetch(`${API}/analytics/summary`, { headers }).then((r) =>
    r.json()
  );
  assert.strictEqual(summary.totals.totalOrders, 5);
  assert.strictEqual(summary.totals.totalRevenue, 102.75);
  assert.strictEqual(summary.categoryStats.length, 5);

  // 7. Query Parameter & Invalid ID Validation
  const badPage = await fetch(`${API}/orders?page=0`, { headers });
  assert.strictEqual(badPage.status, 400);

  const badSort = await fetch(`${API}/menu?sortBy=invalidField`, { headers });
  assert.strictEqual(badSort.status, 400);

  const badStatus = await fetch(`${API}/orders?status=UnknownStatus`, { headers });
  assert.strictEqual(badStatus.status, 400);

  const badId = await fetch(`${API}/menu/not-an-object-id/toggle`, {
    method: 'PATCH',
    headers,
  });
  assert.strictEqual(badId.status, 400);

  console.log('EXP9_ADVANCED_MONGO_PASSED', {
    totalOrders: summary.totals.totalOrders,
    totalRevenue: summary.totals.totalRevenue,
    categoryCount: summary.categoryStats.length,
    foodIndexCount: foodIndexes.length,
  });
} finally {
  io.close();
  httpServer.close();
  await conn.db.dropDatabase();
  await conn.close();
}
