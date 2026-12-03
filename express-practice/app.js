const express = require("express");
const bookRouter = require("./routes/bookRouter.js");
const authorRouter = require("./routes/authorRouter.js");
const CustomNotFoundError = require("./errors/CustomNotFoundError.js");
const path = require("node:path");

const app = express();

const assetsPath = path.join(__dirname, "public");

const links = [
  { href: "/", text: "Home" },
  { href: "/about", text: "About" },
];
const users = ["Rose", "Cake", "Biff"];

app.get("/", (req, res) => {
  res.render("index", { links: links, users: users });
});

app.get("/about", (req, res) => {
  res.render("about", { links: links });
});

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(express.static(assetsPath));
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
