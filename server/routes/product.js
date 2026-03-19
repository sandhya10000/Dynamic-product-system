const router = require("express").Router();

const create_productController = require("../controllers/product");
const search_productsController = require("../controllers/product");

router.post("/products", create_productController.create_Product);
router.get("/products", search_productsController.search_products);

module.exports = router;
