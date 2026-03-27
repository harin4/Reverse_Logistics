const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    category: {
      type: String,
      enum: ['Electronics', 'Appliances', 'Clothing', 'Furniture', 'Other'],
      required: true,
    },
    stock: { type: Number, default: 0, min: 0 },
    description: { type: String, default: '' },
    imageUrl: { type: String, default: '' },
    isRefurbished: { type: Boolean, default: false },
    refurbishedDiscount: { type: Number, default: 0 }, // % discount for refurbished
    originalReturnId: { type: mongoose.Schema.Types.ObjectId, ref: 'ReturnRequest', default: null },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Product', productSchema);
