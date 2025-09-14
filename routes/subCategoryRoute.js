const express = require("express");
const SubCategoryController = require("../controllers/subCategoryController");
const validator = require("../utlis/validetor/subCategoryValidator");
//mergeParam is allow you to access anothor route
const router = express.Router({ mergeParams: true });

router
  .route("/")
  .post(
    SubCategoryController.setCategoryId,
    validator.createsubCategoryControllerValidator,
    SubCategoryController.createSubCategory
  )
  .get(
    SubCategoryController.createFileObj,
    SubCategoryController.getSubCategories
  );

router
  .route("/:id")
  .get(validator.subCategoryIdValidator, SubCategoryController.getSubCategory)
  .delete(
    validator.deletesubCategoryControllerValidator,
    SubCategoryController.deletesubCategory
  )
  .patch(
    validator.updatesubCategoryControllerValidetor,
    SubCategoryController.updateSubCategory
  );

module.exports = router;
