import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from './models/User.js';
import authRoutes from './routes/auth.js';
import protectedRoutes from './routes/protected.js';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/quickbite_exp4';

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'QuickBite EXP 4 JWT Auth API' });
});

app.use('/api/auth', authRoutes);
app.use('/api/protected', protectedRoutes);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error.' });
});

async function seedUsersIfEmpty() {
  const count = await User.countDocuments();
  if (count > 0) return;

  const passwordHash = await bcrypt.hash('QuickBite@123', 10);
  await User.insertMany([
    { name: 'Aarav Patel', email: 'admin@quickbite.app', passwordHash, role: 'admin', status: 'Active' },
    { name: 'Maya Lin', email: 'manager@quickbite.app', passwordHash, role: 'manager', status: 'Active' },
    { name: 'Carlos Rivera', email: 'rider@quickbite.app', passwordHash, role: 'rider', status: 'Active' },
  ]);
  console.log('Seeded QuickBite EXP 4 demo accounts (admin, manager, rider).');
}

mongoose
  .connect(MONGO_URI)
  .then(async () => {
    console.log('MongoDB connected for EXP 4');
    await seedUsersIfEmpty();
    app.listen(PORT, () => {
      console.log(`QuickBite EXP 4 Auth API running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  });
