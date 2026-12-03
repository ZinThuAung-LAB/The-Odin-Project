const authors = [
  { id: 1, name: "Bryan" },
  { id: 2, name: "Christian" },
  { id: 3, name: "Jason" },
];

const books = [
  { id: 1, title: "The Odin Guide to Node", author: "Odin", available: true },
  { id: 2, title: "Express in Action", author: "Thor", available: false },
];

async function getAuthorById(authorId) {
  return authors.find((author) => author.id === Number(authorId));
}

async function getAuthors() {
  return authors;
}

async function getBooks() {
  return books;
}

async function getBookById(bookId) {
  return books.find((book) => book.id === Number(bookId));
}

module.exports = { getAuthorById, getBooks, getBookById, getAuthors };
