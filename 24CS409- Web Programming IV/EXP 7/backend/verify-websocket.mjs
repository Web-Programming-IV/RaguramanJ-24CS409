import assert from 'assert';
import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';
import { io as createClient } from 'socket.io-client';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const sharedBackendDir = path.resolve(__dirname, '../../backend');
const dbPath = path.join(sharedBackendDir, 'data', 'db.json');
const originalDbSnapshot = fs.existsSync(dbPath) ? fs.readFileSync(dbPath, 'utf-8') : null;

const { createServer } = await import(
  pathToFileURL(path.join(sharedBackendDir, 'src', 'server.js')).href
);

const { httpServer, io } = createServer();
await new Promise((resolve) => httpServer.listen(0, '127.0.0.1', resolve));

const { port } = httpServer.address();
const WS_URL = `http://127.0.0.1:${port}`;
const API_URL = `${WS_URL}/api`;

const activeClients = [];

function connectSocket(token) {
  return new Promise((resolve, reject) => {
    const client = createClient(WS_URL, {
      auth: token ? { token } : undefined,
      reconnection: false,
      transports: ['websocket'],
    });
    activeClients.push(client);
    client.once('connect', () => resolve(client));
    client.once('connect_error', (err) => reject(err));
  });
}

function waitForEvent(client, eventName, timeoutMs = 4000) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(
      () => reject(new Error(`Timed out waiting for socket event: ${eventName}`)),
      timeoutMs
    );
    client.once(eventName, (payload) => {
      clearTimeout(timer);
      resolve(payload);
    });
  });
}

try {
  // 1. Reject unauthenticated and invalid-token socket connections
  await assert.rejects(() => connectSocket(null), /Unauthorized/);
  await assert.rejects(() => connectSocket('invalid.jwt.token'), /Unauthorized/);

  // 2. Login as Admin, Manager, and Rider to get real JWTs
  async function login(email) {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password: 'QuickBite@123' }),
    });
    assert.strictEqual(res.status, 200);
    return res.json();
  }

  const adminAuth = await login('admin@quickbite.app');
  const managerAuth = await login('manager@quickbite.app');
  const riderAuth = await login('rider@quickbite.app');

  const [adminSocket, managerSocket, riderSocket] = await Promise.all([
    connectSocket(adminAuth.token),
    connectSocket(managerAuth.token),
    connectSocket(riderAuth.token),
  ]);

  let riderReceivedRestrictedAdminAlert = false;
  riderSocket.on('admin:alert', () => {
    riderReceivedRestrictedAdminAlert = true;
  });

  // 3. Manager places a new order -> Admin and Rider receive real-time order:created
  const adminCreatedPromise = waitForEvent(adminSocket, 'order:created');
  const riderCreatedPromise = waitForEvent(riderSocket, 'order:created');

  const menuRes = await fetch(`${API_URL}/menu`, {
    headers: { Authorization: `Bearer ${managerAuth.token}` },
  }).then((r) => r.json());
  const availableDish = menuRes.menuItems.find((m) => m.available);

  const createRes = await fetch(`${API_URL}/orders`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${managerAuth.token}`,
    },
    body: JSON.stringify({
      customerName: 'EXP7 Live Customer',
      customerAddress: '77 WebSocket Ave',
      menuItemId: availableDish.id,
      quantity: 1,
    }),
  });
  assert.strictEqual(createRes.status, 201);
  const { order: createdOrder } = await createRes.json();

  const [adminCreatedEvt, riderCreatedEvt] = await Promise.all([
    adminCreatedPromise,
    riderCreatedPromise,
  ]);
  assert.strictEqual(adminCreatedEvt.order.id, createdOrder.id);
  assert.strictEqual(riderCreatedEvt.order.id, createdOrder.id);

  // 4. Rider updates order status -> Manager receives real-time order:statusUpdated
  const managerStatusPromise = waitForEvent(managerSocket, 'order:statusUpdated');
  const statusRes = await fetch(`${API_URL}/orders/${createdOrder.id}/status`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${riderAuth.token}`,
    },
    body: JSON.stringify({ status: 'Out for Delivery' }),
  });
  assert.strictEqual(statusRes.status, 200);
  const managerStatusEvt = await managerStatusPromise;
  assert.strictEqual(managerStatusEvt.order.status, 'Out for Delivery');

  // 5. Admin creates a user -> Admin gets admin:alert; Rider must NOT receive it
  const adminAlertPromise = waitForEvent(adminSocket, 'admin:alert');
  const userRes = await fetch(`${API_URL}/users`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${adminAuth.token}`,
    },
    body: JSON.stringify({
      name: 'EXP7 Temp Staff',
      email: 'exp7-staff@quickbite.app',
      password: 'QuickBite@123',
      role: 'rider',
    }),
  });
  assert.strictEqual(userRes.status, 201);
  const adminAlert = await adminAlertPromise;
  assert.ok(adminAlert.message.includes('EXP7 Temp Staff'));

  await new Promise((r) => setTimeout(r, 250));
  assert.strictEqual(riderReceivedRestrictedAdminAlert, false);

  console.log('EXP7_WEBSOCKET_REALTIME_PASSED', {
    orderId: createdOrder.id,
    liveStatus: managerStatusEvt.order.status,
    riderBlockedFromAdminAlert: !riderReceivedRestrictedAdminAlert,
  });
} finally {
  for (const client of activeClients) {
    client.disconnect();
  }
  io.close();
  httpServer.close();
  if (originalDbSnapshot !== null) {
    fs.writeFileSync(dbPath, originalDbSnapshot, 'utf-8');
  }
}
