const express = require('express');
const product= require('../controllers/productController');
const validators=require("../utlis/validetor/productvalidator")
const router = express.Router();

router.route('/')
    .post(product.createProduct)
    .get(product.getProducts);

router.route('/:id')
    .get(validators.getProductValidator,product.getProduct)
    .put(validators.updateProductValidator,product.updateProduct)
    .delete(validators.deleteProductValidator,product.deleteProduct);

module.exports = router;