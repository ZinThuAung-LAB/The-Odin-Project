const { Router } = require("express");
const bookRouter = Router();

bookRouter.get("/", (req, res) => res.send("This is Book Page"));
bookRouter.get("/:bookId", (req, res) => {
  const { bookId } = req.params;
  res.send(`Bood Id: ${bookId}`);
});

bookRouter.get("/:bookId/reserve", (req, res) => {
  const { bookId } = req.params;
  res.send(`Reserve form for bookId: ${bookId}`);
});

bookRouter.post("/:bookId/reserve", (req, res) => {
  const { bookId } = req.params;
  res.send(`Reserved bookId: ${bookId}`);
});

module.exports = bookRouter;
