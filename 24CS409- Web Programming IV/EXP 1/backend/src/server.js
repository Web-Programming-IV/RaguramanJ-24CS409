import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const APP_NAME = process.env.APP_NAME || 'QuickBite';

app.use(cors());
app.use(express.json());

// Basic health check endpoint to verify Node.js + Express server status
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

// Returns MERN architecture overview for the QuickBite frontend
app.get('/api/mern-info', (_req, res) => {
  res.json({
    project: 'QuickBite – Food Delivery Management',
    layers: [
      {
        letter: 'M',
        name: 'MongoDB',
        role: 'Stores users, restaurant menus, and food delivery orders as JSON-like documents.',
      },
      {
        letter: 'E',
        name: 'Express.js',
        role: 'Handles HTTP routes, middleware, and REST API responses on the backend.',
      },
      {
        letter: 'R',
        name: 'React',
        role: 'Renders the interactive QuickBite UI and communicates with backend APIs.',
      },
      {
        letter: 'N',
        name: 'Node.js',
        role: 'Executes JavaScript on the server to run Express and manage requests.',
      },
    ],
  });
});

// Simple POST endpoint demonstrating React -> Express -> React communication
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
