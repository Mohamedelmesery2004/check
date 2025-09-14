const express = require('express');
const brand= require('../controllers/brandCategoryController');
const validators=require("../utlis/validetor/brandvalidator")
const router = express.Router();

router.route('/')
    .post(brand.createBrand)
    .get(brand.getBrands);

router.route('/:id')
    .get(validators.BrandIdValidator,brand.getBrand)
    .put(validators.createBrandValidator,brand.createBrand)
    .delete(validators.deleteBrandValidator,brand.deleteBrand);

module.exports = router;