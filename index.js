require("dotenv").config();
const express = require("express");
const morgan = require("morgan");
const dbConnect = require("./config/database");
const categoryRoute = require("./routes/categoryRoute");
const subCategory = require("./routes/subCategoryRoute");
const brandRoute = require("./routes/brandRoute");
const productRoute =require("./routes/productRoute")
const apiError = require("./utlis/apiError");
//to use .env file and read it must be at the top of the file because other files may use it and mongoose connection
const globalErr = require("./middlewares/errorMiddleware");

const app = express();
//middlewares
app.use(morgan("dev")); //to log the requests in console
app.use(express.json()); //to parse the body of the request to json format

//database connection
dbConnect();
const port = process.env.PORT || 3000;

//mount Route
app.use("/api/v1/category", categoryRoute);
app.use("/api/v1/subCategory", subCategory);
app.use("/api/v1/brands", brandRoute);
app.use("/api/v1/products", productRoute);




// we will handle the route we don't define by making this
app.all(/.*/, (req, res, next) => {
  next(new apiError(`Can't find ${req.originalUrl} on this server`, 404));
});

//Global err handler middelware at express
app.use(globalErr);

const server = app.listen(port, () => {
  console.log(`Server is running on ${port}`);
});

//err handeler outside express like db connection because it promise with try and catch
process.on("unhandledRejection", (err) => {
  console.error("Database connection error:", `${err}| ${err.message}`);
  server.close(() => {
    process.exit(1); // Exit the process with failure
  });
});
