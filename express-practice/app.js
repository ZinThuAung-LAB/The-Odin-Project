const express = require("express");
const bookRouter = require("./routes/bookRouter.js");
const authorRouter = require("./routes/authorRouter.js");
const CustomNotFoundError = require("./errors/CustomNotFoundError.js");

const app = express();
app.get("/", (req, res) => res.send("Hello World"));

app.use("/books", bookRouter);
app.use("/authors", authorRouter);

app.use((req, res, next) => {
  next(new CustomNotFoundError("Page Not Found"));
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.statusCode || 500).send(err.message);
});

const PORT = 3000;

app.listen(PORT, (error) => {
  if (error) {
    throw error;
  }
  console.log(`My first Express App - Listening on port ${PORT}!`);
});
