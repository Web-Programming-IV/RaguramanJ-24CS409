import assert from 'assert';
import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const sharedBackendDir = path.resolve(__dirname, '../../backend');
const sharedFrontendDir = path.resolve(__dirname, '../../frontend');

process.env.NODE_ENV = 'production';
process.env.JWT_SECRET = 'exp10-verified-production-secret-key';
process.env.MONGODB_URI = 'mongodb://127.0.0.1:27017/quickbite_exp10_test';
process.env.CLIENT_URL = 'https://quickbite-cloud.vercel.app';

const { validateProductionEnv } = await import(
  pathToFileURL(path.join(sharedBackendDir, 'src', 'config.js')).href
);
const { connectDatabase, seedDatabaseIfEmpty } = await import(
  pathToFileURL(path.join(sharedBackendDir, 'src', 'db.js')).href
);
const { createServer } = await import(
  pathToFileURL(path.join(sharedBackendDir, 'src', 'server.js')).href
);

validateProductionEnv();

// 1. Verify production config files exist
assert.ok(fs.existsSync(path.resolve(__dirname, '../../render.yaml')));
assert.ok(fs.existsSync(path.join(sharedFrontendDir, 'vercel.json')));
assert.ok(fs.existsSync(path.join(sharedFrontendDir, 'dist', 'index.html')));

const conn = await connectDatabase(process.env.MONGODB_URI);
await conn.db.dropDatabase();
await seedDatabaseIfEmpty();

const { httpServer, io } = createServer();
await new Promise((resolve) => httpServer.listen(0, '127.0.0.1', resolve));
const { port } = httpServer.address();
const BASE = `http://127.0.0.1:${port}`;

try {
  // 2. Root & health endpoints in production mode
  const rootRes = await fetch(`${BASE}/`);
  assert.strictEqual(rootRes.status, 200);
  const rootData = await rootRes.json();
  assert.strictEqual(rootData.environment, 'production');

  const healthRes = await fetch(`${BASE}/api/health`, {
    headers: { Origin: 'https://quickbite-cloud.vercel.app' },
  });
  assert.strictEqual(healthRes.status, 200);
  assert.strictEqual(
    healthRes.headers.get('access-control-allow-origin'),
    'https://quickbite-cloud.vercel.app'
  );
  const healthData = await healthRes.json();
  assert.strictEqual(healthData.database, 'MongoDB connected');

  // 3. Reject non-whitelisted production origin
  const blockedRes = await fetch(`${BASE}/api/health`, {
    headers: { Origin: 'https://untrusted-domain.example' },
  });
  assert.strictEqual(blockedRes.status, 403);

  // 4. Verify JWT auth + MongoDB analytics work in production mode
  const loginRes = await fetch(`${BASE}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'admin@quickbite.app', password: 'QuickBite@123' }),
  });
  assert.strictEqual(loginRes.status, 200);
  const { token } = await loginRes.json();

  const analyticsRes = await fetch(`${BASE}/api/analytics/summary`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  assert.strictEqual(analyticsRes.status, 200);
  const analytics = await analyticsRes.json();
  assert.strictEqual(analytics.totals.totalOrders, 5);

  console.log('EXP10_PRODUCTION_READINESS_PASSED', {
    environment: healthData.environment,
    corsAllowedOrigin: healthRes.headers.get('access-control-allow-origin'),
    database: healthData.database,
    totalOrders: analytics.totals.totalOrders,
  });
} finally {
  io.close();
  httpServer.close();
  await conn.db.dropDatabase();
  await conn.close();
}
