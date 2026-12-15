import mongoose from 'mongoose';
import Food from '../models/Food.js';
import Order from '../models/Order.js';

export async function getOrders(_req, res, next) {
  try {
    const orders = await Order.find()
      .populate('food', 'name price kitchen category')
      .populate('rider', 'name email role')
      .sort({ createdAt: -1 });
    res.json({ count: orders.length, orders });
  } catch (err) {
    next(err);
  }
}

export async function getOrderById(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: 'Invalid order ID format.' });
    }
    const order = await Order.findById(req.params.id)
      .populate('food', 'name price kitchen category')
      .populate('rider', 'name email role');
    if (!order) {
      return res.status(404).json({ error: 'Order not found.' });
    }
    return res.json({ order });
  } catch (err) {
    return next(err);
  }
}

export async function createOrder(req, res, next) {
  try {
    const { customerName, customerAddress, foodId, quantity, riderId, status } = req.body || {};
    if (!customerName || !customerAddress || !foodId) {
      return res.status(400).json({
        error: 'customerName, customerAddress, and foodId are required.',
      });
    }

    if (!mongoose.isValidObjectId(foodId)) {
      return res.status(400).json({ error: 'Invalid foodId format.' });
    }

    const food = await Food.findById(foodId);
    if (!food) {
      return res.status(404).json({ error: 'Referenced food item not found.' });
    }

    const qty = Math.max(1, Number(quantity) || 1);
    const total = Number((food.price * qty).toFixed(2));
    const orderCode = `QB-${Date.now().toString().slice(-4)}`;

    const order = await Order.create({
      orderCode,
      customerName,
      customerAddress,
      kitchen: food.kitchen,
      food: food._id,
      quantity: qty,
      total,
      status: status || 'Pending',
      rider: mongoose.isValidObjectId(riderId) ? riderId : null,
    });

    const populated = await Order.findById(order._id)
      .populate('food', 'name price kitchen category')
      .populate('rider', 'name email role');

    return res.status(201).json({ order: populated });
  } catch (err) {
    return next(err);
  }
}

export async function updateOrder(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: 'Invalid order ID format.' });
    }

    const updates = { ...req.body };
    if (updates.quantity !== undefined) {
      const existing = await Order.findById(req.params.id).populate('food');
      if (!existing) {
        return res.status(404).json({ error: 'Order not found.' });
      }
      const qty = Math.max(1, Number(updates.quantity) || 1);
      updates.quantity = qty;
      if (existing.food && typeof existing.food.price === 'number') {
        updates.total = Number((existing.food.price * qty).toFixed(2));
      }
    }

    const order = await Order.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    })
      .populate('food', 'name price kitchen category')
      .populate('rider', 'name email role');

    if (!order) {
      return res.status(404).json({ error: 'Order not found.' });
    }
    return res.json({ order });
  } catch (err) {
    return next(err);
  }
}

export async function deleteOrder(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: 'Invalid order ID format.' });
    }
    const deleted = await Order.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Order not found.' });
    }
    return res.json({ message: 'Order deleted successfully.', order: deleted });
  } catch (err) {
    return next(err);
  }
}
