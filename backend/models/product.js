const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  tamilName: { type: String, required: true }, // Added to match frontend
  description: { type: String, required: true },
  imageUrl: { type: String, required: true },
  category: { type: String, required: true },
  // Changed from [String] to [Object] to store both Size and Price
  availablePacks: [
    {
      size: { type: String, required: true },
      price: { type: String, required: true }
    }
  ],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Product', productSchema);