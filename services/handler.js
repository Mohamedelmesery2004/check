const asyncHandler = require("express-async-handler");
const apiError = require("../middlewares/errorMiddleware");
const apifeature = require("../utlis/apifeature");

exports.deleteOne = (model) =>
  asyncHandler(async (req, res, next) => {
    const id = req.params.id;
    const document = await model.findByIdAndDelete(id);
    if (!document) {
      // res.status(404).json("ther are not item with this is id")
      return next(new apiError(`Category not found`, 404));
    }
    res.status(204).send();
  });
