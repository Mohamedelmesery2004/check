const slugify = require("slugify");
const categoryModel = require("../models/categoryModel");
const asyncHandler = require("express-async-handler");
const apiError = require("../utlis/apiError");
const ApiFeatures = require("../utlis/apifeature");
const handler = require("../services/handler");
const brandModel = require("../models/brandModel");
//get all categories
const getCategories = asyncHandler(async (req, res) => {
  const documentationCount = await categoryModel.countDocuments();
  const features = new ApiFeatures(categoryModel.find(), req.query)
    .paginate(documentationCount)
    .search("Category")
    .limitFields()
    .sorting()
    .filter();

  const { mongooseQuery, paginationRes } = features;
  const categories = await mongooseQuery;
  res
    .status(200)
    .json({ result: categories.length, paginationRes, categories });
});

//get single category
const getCategory = asyncHandler(async (req, res, next) => {
  const id = req.params.id;
  const category = await categoryModel.findById(id);
  if (!category) {
    // return res.status(404).json({ message: "Category not found" });
    return next(new apiError(`Category not found`, 404));
  }
  res.status(200).json(category);
});

//Create Category
const createCategory = asyncHandler(async (req, res) => {
  const name = req.body.name;
  const category = await categoryModel.findOne({ name: name });
  if (category) {
    return res.status(400).json({ message: "Category already exists" });
  }
  const newCategory = await categoryModel.create({
    name: name,
    slug: slugify(name),
  });
  res.status(201).json(newCategory);
});

//update Category
const updateCategory = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const { name } = req.body;

  const updatedCategory = await categoryModel.findByIdAndUpdate(
    id,
    { name, slug: slugify(name) },
    { new: true }
  );

  if (!updatedCategory) {
    // return res.status(404).json({ message: "Category not found" });
    return next(new apiError(`Category not found`, 404));
  }

  res.status(200).json(updatedCategory);
});

//delete category
const deleteCategory = handler.deleteOne(brandModel);
// const deleteCategory = asyncHandler(async (req, res, next) => {
//   const id = req.params.id;
//   const category = await categoryModel.findByIdAndDelete(id);
//   if (!category) {
//     // res.status(404).json("ther are not item with this is id")
//     return next(new apiError(`Category not found`, 404));
//   }
//   res.status(204).send();
// });
module.exports = {
  createCategory,
  getCategories,
  getCategory,
  updateCategory,
  deleteCategory,
};
