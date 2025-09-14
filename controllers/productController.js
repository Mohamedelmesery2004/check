const slugify = require("slugify");
const productModel = require("../models/productModel");
const asyncHandler = require("express-async-handler");
const apiError = require("../middlewares/errorMiddleware");
const ApiFeatures = require("../utlis/apifeature.js");

const getProducts = asyncHandler(async (req, res) => {
  const documentationCount = await productModel.countDocuments();
  const features = new ApiFeatures(productModel.find(), req.query)
    .paginate(documentationCount)
    .filter()
    .search("Product")
    .limitFields()
    .sorting()
    ;

  const { mongooseQuery, paginationRes } = features;
  const products = await mongooseQuery;
  res.status(200).json({ result: products.length, paginationRes, products });
});

const getProduct = asyncHandler(async (req, res, next) => {
  const id = req.params.id;
  const product = await productModel
    .findById(id)
    .populate({ path: "category", select: "name" });
  if (!product) {
    return next(new apiError(`product not found`, 404));
  }
  res.status(200).json(product);
});

const createProduct = asyncHandler(async (req, res) => {
  const title = req.body.title;
  const product = await productModel.findOne({ title: title });
  if (product) {
    return res.status(400).json({ message: "product already exists" });
  }
  req.body.slug = slugify(req.body.title);
  const newProduct = await productModel.create(req.body);
  res.status(201).json(newProduct);
});

const updateProduct = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  if (req.body.title) {
    req.body.slug = slugify(req.body.title);
  }
  const updatedProducte = await productModel.findByIdAndUpdate(id, req.body, {
    new: true,
  });

  if (!updatedProducte) {
    return next(new apiError(`Category not found`, 404));
  }

  res.status(200).json(updatedProducte);
});

const deleteProduct = asyncHandler(async (req, res, next) => {
  const id = req.params.id;
  const product = await productModel.findByIdAndDelete(id);
  if (!product) {
    return next(new apiError(`product not found`, 404));
  }
  res.status(204).send();
});
module.exports = {
  createProduct,
  getProducts,
  getProduct,
  updateProduct,
  deleteProduct,
};
