const slugify = require("slugify");
const SubCategoryModel = require("../models/subCategoryModel");
const asyncHandler = require("express-async-handler");
const apiError = require("../utlis/apiError");
const ApiFeatures = require("../utlis/apifeature")
exports.setCategoryId = (req, res, next) => {
  if (!req.body.category) req.body.category = req.params.categoryId;
  next();
};

// take care by using req
exports.createFileObj = (req, res, next) => {
  let filteration = {};
  if (req.params.categoryId) filteration = { category: req.params.categoryId };
  req.filteration = filteration;
  next();
};

//get all categories
exports.getSubCategories = asyncHandler(async (req, res) => {
  const documentationCount = await SubCategoryModel.countDocuments();
  const features = new ApiFeatures(SubCategoryModel.find(), req.query)
    .paginate(documentationCount)
    .filter()
    .search("Product")
    .limitFields()
    .sorting()
    ;

  const { mongooseQuery, paginationRes } = features;
  const categories = await mongooseQuery;
  res.status(200).json({ result: categories.length, paginationRes, categories });
});


exports.getSubCategory = asyncHandler(async (req, res, next) => {
  if (!req.params.category) req.params.category = req.params.categoryid;
  const id = req.params.id;
  const category = await SubCategoryModel.findById(id);
  if (!category) {
    return next(new apiError(`Category not found`, 404));
  }
  res.status(200).json(category);
});

exports.createSubCategory = asyncHandler(async (req, res) => {
  const { name, category } = req.body;

  const existCategory = await SubCategoryModel.findOne({ name });
  if (existCategory) {
    return next(new apiError("SubCategory already exists", 400));
  }

  const subCategory = await SubCategoryModel.create({
    name,
    slug: slugify(name),
    category,
  });

  res.status(201).json(subCategory);
});

exports.updateSubCategory = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const { name } = req.body;

  const subCategory = await SubCategoryModel.findByIdAndUpdate(
    id,
    { name, slug: slugify(name) },
    { new: true }
  );

  if (!subCategory) {
    return next(new apiError(`Category not found`, 404));
  }

  res.status(200).json(subCategory);
});


exports.deletesubCategory = asyncHandler(async (req, res, next) => {
  const id = req.params.id;
  const subCategory = await SubCategoryModel.findByIdAndDelete(id);
  if (!subCategory) {
    return next(new apiError(`subCategory not found`, 404));
  }
  res.status(204).send();
});
