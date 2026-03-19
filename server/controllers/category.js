const Category = require("../models/category");

// GET all
exports.get_Categories = async (req, res) => {
  const categories = await Category.find();
  res.json(categories);
};

// GET by ID
exports.get_CategoryById = async (req, res) => {
  const category = await Category.findById(req.params.id);
  res.json(category);
};

// ✅ ADD THIS (IMPORTANT)
exports.create_Category = async (req, res) => {
  try {
    const category = new Category(req.body);
    await category.save();

    res.status(201).json(category);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
