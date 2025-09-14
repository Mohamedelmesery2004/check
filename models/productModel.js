const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    title: {
      type: String,
      required: true,
      trim: true,
      minLength: [3, "Product name must be at least 3 characters long"],
      maxLength: [50000  , "Product name must be at most 32 characters long"],
    },
    slug: {
      type: String,
      required: true,
      lowercase: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
      minLength: [3, "Product name must be at least 3 characters long"],
      maxLength: [5000, "Product name must be at most 32 characters long"],
    },
    quantity: {
      type: String,
      required: [true, "the quantity is required"],
    },
    sold: {
      type: Number,
      default: 0,
    },
    price: {
      type: Number,
      required: true,
      max: [200000, "Product price must be at most 32 characters long"],
    },
    priceAfterDiscount: {
      type: Number,
    },
    colors: [String],
    image: [String],
    imageCover: {
      type: String,
      required: true,
    },
    category: {
      type: mongoose.Schema.ObjectId,
      ref: "Category",
      required: true,
    },
    subcategory: [{
      type: mongoose.Schema.ObjectId,
      ref: "subCategory",
    }],
    brand: {
      type: mongoose.Schema.ObjectId,
      ref: "Brand",
    },
    ratingAvg: {
      type: Number,
      min: [1, "the min is 1"],
      max: [5, "the max is 5"],
    },
    ratingQuantity: {
      type: Number,
      default: 0,
    },
  },
  { timeseries: true }
);

module.exports = mongoose.model("productSchema", productSchema);
