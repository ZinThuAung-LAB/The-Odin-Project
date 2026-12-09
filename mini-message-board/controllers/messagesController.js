// controllers/messagesController.js
const { body, validationResult, matchedData } = require("express-validator");
const db = require("../db/queries");
const CustomNotFoundError = require("../errors/CustomNotFoundError");

const validateMessage = [
  body("messageUser")
    .trim()
    .notEmpty()
    .withMessage("Author name is required.")
    .isLength({ min: 1, max: 50 })
    .withMessage("Author name must be 50 characters or fewer."),
  body("messageText")
    .trim()
    .notEmpty()
    .withMessage("Message text is required.")
    .isLength({ min: 1, max: 300 })
    .withMessage("Message must be 300 characters or fewer."),
];

async function messagesListGet(req, res) {
  const messages = await db.getAllMessages();
  res.render("index", { title: "Mini Messageboard", messages });
}

function messageCreateGet(req, res) {
  res.render("form", { title: "New Message", errors: [], formData: {} });
}

const messageCreatePost = [
  validateMessage,
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).render("form", {
        title: "New Message",
        errors: errors.array(),
        formData: req.body,
      });
    }

    const { messageUser, messageText } = matchedData(req);
    await db.insertMessage({ username: messageUser, text: messageText });
    res.redirect("/");
  },
];

async function messageDetailGet(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return next(new CustomNotFoundError("Invalid message ID"));
  }

  const message = await db.getMessageById(id);
  if (!message) {
    return next(new CustomNotFoundError("Message Not Found"));
  }

  res.render("message", { title: "Message Detail", message });
}

module.exports = {
  messagesListGet,
  messageCreateGet,
  messageCreatePost,
  messageDetailGet,
};
