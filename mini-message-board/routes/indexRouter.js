// routes/indexRouter.js
const { Router } = require("express");
const messagesController = require("../controllers/messagesController");

const indexRouter = Router();

indexRouter.get("/", messagesController.messagesListGet);
indexRouter.get("/new", messagesController.messageCreateGet);
indexRouter.post("/new", messagesController.messageCreatePost);
indexRouter.get("/messages/:id", messagesController.messageDetailGet);

module.exports = indexRouter;
