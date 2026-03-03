// Product.js
const mongoose = require("mongoose");

// We define a schema, which is like a blueprint for our data
const productSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true, // Every product must have a title
    trim: true,
  },
  description: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
    min: 0, // Price cannot be negative
  },
  category: {
    type: String,
    required: true,
    // Since we are excluding perishables, we can define allowed categories
    enum: ["Electronics", "Clothing", "Books", "Furniture", "Toys", "Other"],
  },
  sellerId: {
    type: String,
    required: true, // We need to know who is selling the item (Agent)
  },
  createdAt: {
    type: Date,
    default: Date.now, // Automatically stamps when the product was added
  },
});

// Export the model so we can use it in other files
module.exports = mongoose.model("Product", productSchema);
