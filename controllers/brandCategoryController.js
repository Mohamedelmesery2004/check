const slugify = require("slugify");
const brandModel = require("../models/brandModel");
const asyncHandler = require("express-async-handler");
const apiError = require("../middlewares/errorMiddleware");
const ApiFeatures = require("../utlis/apifeature");
//get all brands
const getBrands = asyncHandler(async (req, res) => {
  const documentationCount = await brandModel.countDocuments();
  const features = new ApiFeatures(brandModel.find(), req.query)
    .paginate(documentationCount)
    .filter()
    .search()
    .limitFields()
    .sorting();
  const { mongooseQuery, paginationRes } = features;
  const brands = await mongooseQuery;
  res.status(200).json({ result: brands.length, paginationRes, brands });
});

//get single category
const getBrand = asyncHandler(async (req, res, next) => {
  const id = req.params.id;
  const brand = await brandModel.findById(id);
  if (!brand) {
    // return res.status(404).json({ message: "brand not found" });
    return next(new apiError(`brand not found`, 404));
  }
  res.status(200).json(brand);
});

//Create Category
const createBrand = asyncHandler(async (req, res) => {
  const name = req.body.name;
  const brand = await brandModel.findOne({ name: name });
  if (brand) {
    return res.status(400).json({ message: "brand already exists" });
  }
  const newBrand = await brandModel.create({
    name: name,
    slug: slugify(name),
  });
  res.status(201).json(newBrand);
});

//update Category
const updateBrand = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const { name } = req.body;

  const updatedBrand = await brandModel.findByIdAndUpdate(
    id,
    { name, slug: slugify(name) },
    { new: true }
  );

  if (!updatedBrand) {
    // return res.status(404).json({ message: "Category not found" });
    return next(new apiError(`Brand not found`, 404));
  }

  res.status(200).json(updatedBrand);
});

//delete category

const deleteBrand = asyncHandler(async (req, res, next) => {
  const id = req.params.id;
  const brand = await brandModel.findByIdAndDelete(id);
  if (!brand) {
    // res.status(404).json("ther are not item with this is id")
    return next(new apiError(`brand not found`, 404));
  }
  res.status(204).send();
});
module.exports = {
  createBrand,
  getBrands,
  getBrand,
  updateBrand,
  deleteBrand,
};
