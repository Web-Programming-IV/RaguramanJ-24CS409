import mongoose from 'mongoose';

const foodSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Food name is required'],
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      trim: true,
    },
    kitchen: {
      type: String,
      required: [true, 'Kitchen name is required'],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0.5, 'Price must be greater than 0'],
    },
    prepMinutes: {
      type: Number,
      default: 15,
      min: 5,
    },
    available: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

const Food = mongoose.model('Food', foodSchema);
export default Food;
