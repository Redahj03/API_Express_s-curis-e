const mongoose = require('mongoose');

const ingredientSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  unit: { type: String, default: '' },
  tags: { type: [String], default: [] },
}, { timestamps: true });

module.exports = mongoose.model('Ingredient', ingredientSchema);

