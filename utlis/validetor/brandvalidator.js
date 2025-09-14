const {check}=require("express-validator");
const validator = require("../../middlewares/validaterMiddleware")
const BrandIdValidator = [
    check('id').isMongoId().withMessage("invalid id"),
    validator
]

const createBrandValidator = [
    check("name")
    .notEmpty()
    .withMessage("the name is required")
    .isLength({min : 3})
    .withMessage("the length must be greater than 3")
    .isLength({max:50})
    .withMessage("the max is 50"), validator
];

const updateBrandValidetor = [
    check('id').isMongoId().withMessage("invalid id"),
    validator
]

const deleteBrandValidator = 
[
    check('id').isMongoId().withMessage("invalid id"),
    validator
]
module.exports = {
    BrandIdValidator , createBrandValidator ,updateBrandValidetor,deleteBrandValidator
};