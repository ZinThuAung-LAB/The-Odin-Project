require("dotenv").config();

const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

// View engine
app.set("view engine", "ejs");

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

// Temporary test route
app.get("/", (req, res) => {
  res.render("index");
});

// Start server
app.listen(PORT, () => {
  console.log(`Members Only running on http://localhost:${PORT}`);
});
