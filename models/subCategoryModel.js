const mongoose = require ("mongoose");

const subCategorySchema = new mongoose.Schema(
    {
        name: {
        type: String,
        trim:true,
        required: [true, 'Category name is required'],
        unique: [true, 'Category name must be unique'],
        minLength: [3, 'Category name must be at least 3 characters long'],
        maxLength: [32, 'Category name must be at most 32 characters long'],
    },
    //slug is URL friendly version of name (e.g. "My Category" -> "my-category")
    slug: {
        type: String,
        lowercase: true,
    },
    category:
    {
        type:mongoose.Schema.ObjectId,
        ref:'Category',
        required: [true, 'Parent category name is required'],

    }
}, { timestamps: true } 
    
)

module.exports=mongoose.model("subCategory",subCategorySchema);