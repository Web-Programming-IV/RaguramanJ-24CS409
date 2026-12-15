import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import path from 'path';
import { connectDB } from './config/db.js';
import Food from './models/Food.js';
import Order from './models/Order.js';
import User from './models/User.js';

dotenv.config();

export async function seedIfEmpty() {
  const userCount = await User.countDocuments();
  const foodCount = await Food.countDocuments();
  const orderCount = await Order.countDocuments();

  if (userCount > 0 || foodCount > 0 || orderCount > 0) {
    return;
  }

  const [admin, manager, rider] = await User.insertMany([
    { name: 'Aarav Patel', email: 'admin@quickbite.app', role: 'admin', status: 'Active' },
    { name: 'Maya Lin', email: 'manager@quickbite.app', role: 'manager', status: 'Active' },
    { name: 'Carlos Rivera', email: 'rider@quickbite.app', role: 'rider', status: 'Active' },
  ]);

  const foods = await Food.insertMany([
    {
      name: 'Smoky Peri-Peri Chicken Bowl',
      category: 'Bowls',
      kitchen: 'Flame & Herb Kitchen',
      price: 14.5,
      prepMinutes: 15,
      available: true,
    },
    {
      name: 'Truffle Smash Burger',
      category: 'Burgers',
      kitchen: 'Urban Grill House',
      price: 16.0,
      prepMinutes: 12,
      available: true,
    },
    {
      name: 'Wood-Fired Margherita Pizza',
      category: 'Pizza',
      kitchen: 'Napoli Brick Oven',
      price: 18.25,
      prepMinutes: 18,
      available: true,
    },
  ]);

  await Order.insertMany([
    {
      orderCode: 'QB-2001',
      customerName: 'Elena Rostova',
      customerAddress: '412 Maple Ave, Apt 4B',
      kitchen: foods[1].kitchen,
      food: foods[1]._id,
      quantity: 2,
      total: 32.0,
      status: 'Out for Delivery',
      rider: rider._id,
    },
    {
      orderCode: 'QB-2002',
      customerName: 'Marcus Vance',
      customerAddress: '890 Oakridge Blvd',
      kitchen: foods[0].kitchen,
      food: foods[0]._id,
      quantity: 1,
      total: 14.5,
      status: 'Preparing',
      rider: rider._id,
    },
  ]);

  console.log(`Seeded QuickBite MongoDB collections (admin: ${admin.email}, manager: ${manager.email})`);
}

const isDirectRun =
  process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectRun) {
  connectDB()
    .then(() => seedIfEmpty())
    .then(() => {
      console.log('Seed check completed.');
      process.exit(0);
    })
    .catch((err) => {
      console.error('Seed error:', err);
      process.exit(1);
    });
}
