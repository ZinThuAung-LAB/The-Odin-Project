// const http = require("node:http");
// const fs = require("node:fs");
// const path = require("node:path");

// const server = http.createServer((req, res) => {
//   let statusCode = 200;
//   let filePath = "";
//   const parsedUrl = new URL(
//     req.url,
//     `http://${req.headers.host || "localhost"}`,
//   );
//   let cleanPath = parsedUrl.pathname;
//   if (cleanPath.length > 1 && cleanPath.endsWith("/")) {
//     cleanPath = cleanPath.slice(0, -1);
//   }
//   switch (cleanPath) {
//     case "/":
//       filePath = path.join(__dirname, "index.html");
//       break;
//     case "/about":
//       filePath = path.join(__dirname, "about.html");
//       break;
//     case "/contact-me":
//       filePath = path.join(__dirname, "contact-me.html");
//       break;
//     default:
//       statusCode = 404;
//       filePath = path.join(__dirname, "404.html");
//       break;
//   }
//   fs.readFile(filePath, (err, fileContent) => {
//     if (err) {
//       res.writeHead(500, { "Content-Type": "text/plain" });
//       res.end("500 Internal Server Error");
//       return;
//     }
//     res.writeHead(statusCode, { "Content-Type": "text/html" });
//     res.end(fileContent);
//   });
// });

// server.listen(8080, () => {
//   console.log("Server running at http://localhost:8080");
// });

const express = require("express");
const path = require("path");
const authorRouter = require("./routes/authorRouter");
const bookRouter = require("./routes/bookRouter");
const indexRouter = require("./routes/indexRouter");

const app = express();
const PORT = 3000;

app.use("/authors", authorRouter);
app.use("/books", bookRouter);
app.use("/", indexRouter);
app.get("/", (req, res) =>
  res.status(200).sendFile(path.join(__dirname, "index.html")),
);

app.get("/about", (req, res) =>
  res.status(200).sendFile(path.join(__dirname, "about.html")),
);

app.get("/contact-me", (req, res) =>
  res.status(200).sendFile(path.join(__dirname, "contact-me.html")),
);

app.use((req, res) =>
  res.status(404).sendFile(path.join(__dirname, "404.html")),
);

app.listen(PORT, (error) => {
  if (error) {
    throw error;
  }
  console.log(`Server running at http://localhost:${PORT}`);
});
