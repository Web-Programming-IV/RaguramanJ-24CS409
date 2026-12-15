import mongoose from 'mongoose';
import Food from '../models/Food.js';

export async function getFoods(_req, res, next) {
  try {
    const foods = await Food.find().sort({ createdAt: -1 });
    res.json({ count: foods.length, foods });
  } catch (err) {
    next(err);
  }
}

export async function getFoodById(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: 'Invalid food ID format.' });
    }
    const food = await Food.findById(req.params.id);
    if (!food) {
      return res.status(404).json({ error: 'Food item not found.' });
    }
    return res.json({ food });
  } catch (err) {
    return next(err);
  }
}

export async function createFood(req, res, next) {
  try {
    const { name, category, kitchen, price, prepMinutes, available } = req.body || {};
    if (!name || !category || !kitchen || price === undefined) {
      return res.status(400).json({ error: 'Name, category, kitchen, and price are required.' });
    }
    const food = await Food.create({
      name,
      category,
      kitchen,
      price,
      prepMinutes,
      available,
    });
    return res.status(201).json({ food });
  } catch (err) {
    return next(err);
  }
}

export async function updateFood(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: 'Invalid food ID format.' });
    }
    const food = await Food.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!food) {
      return res.status(404).json({ error: 'Food item not found.' });
    }
    return res.json({ food });
  } catch (err) {
    return next(err);
  }
}

export async function deleteFood(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: 'Invalid food ID format.' });
    }
    const deleted = await Food.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Food item not found.' });
    }
    return res.json({ message: 'Food item deleted successfully.', food: deleted });
  } catch (err) {
    return next(err);
  }
}
