const router = require("express").Router();
const categoryController = require("../controllers/category");
const CategoryByIdController = require("../controllers/category");
const createCategoryController = require("../controllers/category");

router.get("/categories", categoryController.get_Categories);
router.get("/categories/:id", CategoryByIdController.get_CategoryById);
router.post("/categories", createCategoryController.create_Category);

module.exports = router;
