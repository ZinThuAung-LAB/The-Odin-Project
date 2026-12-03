const { Router } = require("express");
const bookController = require("../controllers/bookController");

const bookRouter = Router();

bookRouter.get("/", bookController.getBooks);
bookRouter.get("/:bookId", bookController.getBookById);

module.exports = bookRouter;
