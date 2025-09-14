const express = require('express');
const category= require('../controllers/categoryController');
const validators=require("../utlis/validetor/categoryValidator")
const router = express.Router();
const subCategoryRoute = require("./subCategoryRoute")
router.use('/:categoryId/subCategories',subCategoryRoute)
router.route('/')
    .post(category.createCategory)
    .get(category.getCategories);

router.route('/:id')
    .get(validators.categoryIdValidator,category.getCategory)
    .put(validators.createCategoryValidator,category.updateCategory)
    .delete(validators.deleteCategoryValidator,category.deleteCategory);

module.exports = router;