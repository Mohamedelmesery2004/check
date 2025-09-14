const {check}=require("express-validator");
const validator = require("../../middlewares/validaterMiddleware")
const subCategoryIdValidator = [
    check('id').isMongoId().withMessage("invalid id"),
    validator
]


const createsubCategoryControllerValidator = [
    check("name")
    .notEmpty()
    .withMessage("the name is required")
    .isLength({min : 3})
    .withMessage("the length must be greater than 3")
    .isLength({max:50})
    .withMessage("the max is 50")
    ,check("category").notEmpty().withMessage("category is required")
    .isMongoId().withMessage("id is required")
    , validator
];

const updatesubCategoryControllerValidetor = [
    check('id').isMongoId().withMessage("invalid id"),
    validator
]

const deletesubCategoryControllerValidator = 
[
    check('id').isMongoId().withMessage("invalid id"),
    validator
]
module.exports = {
    createsubCategoryControllerValidator ,subCategoryIdValidator ,updatesubCategoryControllerValidetor,deletesubCategoryControllerValidator
};