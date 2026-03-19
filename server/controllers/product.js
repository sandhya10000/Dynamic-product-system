const Product = require("../models/product");

exports.create_Product = async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.search_products = async (req, res) => {
  try {
    let result = {};
    Object.keys(req.query).forEach((key) => {
      result[`attributes.${key}`] = req.query[key];
    });
    const products = await Product.find(result);
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
