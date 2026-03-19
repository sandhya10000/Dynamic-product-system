const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: String,
  categoryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category",
  },
  price: Number,
  attributes: {
    type: Map,
    of: String,
  },
  description: String,
});

module.exports = mongoose.model("Product", productSchema);
