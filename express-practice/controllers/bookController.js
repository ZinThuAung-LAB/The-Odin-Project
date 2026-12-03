const db = require("../db");
const CustomNotFoundError = require("../errors/CustomNotFoundError");

async function getBooks(req, res) {
  const books = await db.getBooks();
  res.json(books);
}

async function getBookById(req, res, next) {
  const { bookId } = req.params;
  const book = await db.getBookById(bookId);

  if (!book) {
    return next(
      new CustomNotFoundError(`Book with ID ${bookId} was not found`),
    );
  }

  res.json(book);
}

module.exports = { getBookById, getBooks };
