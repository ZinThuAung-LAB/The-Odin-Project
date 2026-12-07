const { Router } = require("express");
const CustomNotFoundEror = require("../errors/CustomNotFoundError");

const indexRouter = Router();

const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date(),
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date(),
  },
];

indexRouter.get("/", (req, res) => {
  res.render("index", { title: "Mini Messageboard", messages });
});

indexRouter.get("/new", (req, res) => {
  res.render("form", { title: "New Message" });
});

indexRouter.post("/new", (req, res) => {
  const { authorName, messageText } = req.body;
  messages.push({
    text: messageText,
    user: authorName,
    added: new Date(),
  });
  res.redirect("/");
});

indexRouter.get("/messages/:id", (req, res) => {
  const id = Number(req.params.id);
  const message = messages[id];
  if (!message) {
    return next(new CustomNotFoundError("Message Not Found"));
  }
  res.render("message", { title: "Message Detail", message, id });
});

module.exports = indexRouter;
