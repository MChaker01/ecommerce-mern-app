const express = require("express");
const Product = require("../models/Product");

const { getProducts, getProduct } = require("../controllers/productController");

const router = express.Router();

router.get("/", getProducts);

router.get("/:id", getProduct);

module.exports = router;
