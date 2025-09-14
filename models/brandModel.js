const mongoose = require('mongoose');
const BrandSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Brand name is required'],
        unique: [true, 'Brand name must be unique'],
        minLength: [3, 'Brand name must be at least 3 characters long'],
        maxLength: [32, 'Brand name must be at most 32 characters long'],
    },
    //slug is URL friendly version of name (e.g. "My Category" -> "my-category")
    slug: {
        type: String,
        lowercase: true,
    },
    image:String
  
}, { timestamps: true });

module.exports = mongoose.model("Brand", BrandSchema);

