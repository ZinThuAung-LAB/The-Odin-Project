const express = require("express");
const path = require("node:path");
// app.js
const assetsPath = path.join(__dirname, "public");

const app = express();
const PORT = 3000;

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// app.js

const links = [
  { href: "/", text: "Home" },
  { href: "/about", text: "About" },
];

const users = ["Rose", "Cake", "Biff"];

app.get("/", (req, res) => {
  res.render("index", { links: links, users: users });
});
S
app.get("/about", (req, res) => {
  res.render("about", { links });
});

// Error-handling middleware (must have 4 arguments:p err, req, res, next)
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.statusCode || 500).send(err.message);
});
app.use(express.static(assetsPath));

app.listen(PORT, (error) => {
  if (error) {
    throw error;
  }
  console.log(`My first Express app - listening on port ${PORT}!`);
});
