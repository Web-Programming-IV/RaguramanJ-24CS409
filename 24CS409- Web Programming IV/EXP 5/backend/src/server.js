import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 5000;

app.use(cors());
app.use(express.json());

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

const users = [
  {
    id: 'usr-1',
    name: 'Aarav Patel',
    email: 'admin@quickbite.app',
    passwordHash: bcrypt.hashSync('QuickBite@123', 10),
    role: 'admin',
  },
  {
    id: 'usr-2',
    name: 'Maya Lin',
    email: 'manager@quickbite.app',
    passwordHash: bcrypt.hashSync('QuickBite@123', 10),
    role: 'manager',
  },
];

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'QuickBite EXP 5 Validation API' });
});

app.post('/api/auth/register', async (req, res) => {
  const { name, email, password, confirmPassword, role } = req.body || {};
  const fieldErrors = {};

  if (!name || String(name).trim().length < 3) {
    fieldErrors.name = 'Full name must be at least 3 characters.';
  }
  if (!email || !EMAIL_REGEX.test(String(email).trim())) {
    fieldErrors.email = 'Please provide a valid email address.';
  }
  if (!password || !PASSWORD_REGEX.test(String(password))) {
    fieldErrors.password =
      'Password must be 8+ characters with uppercase, lowercase, number, and symbol.';
  }
  if (confirmPassword !== password) {
    fieldErrors.confirmPassword = 'Passwords do not match.';
  }

  if (Object.keys(fieldErrors).length > 0) {
    return res.status(400).json({
      error: 'Validation failed. Please review highlighted fields.',
      fieldErrors,
    });
  }

  const normalizedEmail = String(email).trim().toLowerCase();
  if (users.some((u) => u.email === normalizedEmail)) {
    return res.status(409).json({
      error: 'An account with this email already exists.',
      fieldErrors: { email: 'This email is already registered.' },
    });
  }

  const passwordHash = await bcrypt.hash(String(password), 10);
  const newUser = {
    id: `usr-${Date.now()}`,
    name: String(name).trim(),
    email: normalizedEmail,
    passwordHash,
    role: ['manager', 'rider'].includes(role) ? role : 'rider',
  };
  users.push(newUser);

  return res.status(201).json({
    message: `Welcome to QuickBite, ${newUser.name}! Account registered successfully.`,
    user: { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role },
  });
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body || {};
  const fieldErrors = {};

  if (!email || !EMAIL_REGEX.test(String(email).trim())) {
    fieldErrors.email = 'Enter a valid email address.';
  }
  if (!password || String(password).length < 6) {
    fieldErrors.password = 'Password must be at least 6 characters.';
  }

  if (Object.keys(fieldErrors).length > 0) {
    return res.status(400).json({
      error: 'Please fix the login form errors below.',
      fieldErrors,
    });
  }

  const normalizedEmail = String(email).trim().toLowerCase();
  const user = users.find((u) => u.email === normalizedEmail);

  if (!user || !(await bcrypt.compare(String(password), user.passwordHash))) {
    return res.status(401).json({
      error: 'Invalid email or password. Try admin@quickbite.app / QuickBite@123.',
    });
  }

  return res.json({
    message: `Signed in successfully as ${user.name} (${user.role}).`,
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
  });
});

// Intentional 500 route so students can test API error handling in UI
app.get('/api/auth/simulate-error', (_req, res) => {
  res.status(500).json({
    error: 'Simulated server error (HTTP 500): QuickBite auth service temporarily unavailable.',
  });
});

app.listen(PORT, () => {
  console.log(`QuickBite EXP 5 Validation API running on http://localhost:${PORT}`);
});
