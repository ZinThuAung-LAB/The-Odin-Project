const { Router } = require("express");
const authorController = require("../controllers/authorController");

const authorRouter = Router();

authorRouter.get("/", authorController.getAuthors);
authorRouter.get("/:authorId", authorController.getAuthorById);

module.exports = authorRouter;
