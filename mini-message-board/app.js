// app.js
require("dotenv").config();
const express = require("express");
const path = require("node:path");
const assetsPath = path.join(__dirname, "public");
const indexRouter = require("./routes/indexRouter");

const app = express();
const PORT = process.env.PORT || 3000;

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(express.static(assetsPath));
app.use(express.urlencoded({ extended: true }));
app.use("/", indexRouter);

app.use((req, res, next) => {
  next(new CustomNotFoundError("Page Not Found"));
});

app.use((err, req, res, next) => {
  console.error(err);
  res
    .status(err.statusCode || 500)
    .send(err.message || "Internal Server Error");
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Mini Message Board running on http://localhost:${PORT}`);
});
