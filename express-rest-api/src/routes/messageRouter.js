import express from "express";
import { v4 as uuidv4 } from "uuid";

const messageRouter = express.Router();

messageRouter.get("/", (req, res) => {
  return res.send(Object.values(req.context.models.messages));
});

messageRouter.get("/:messageId", (req, res) => {
  return res.send(req.context.models.messages[req.params.messageId]);
});

messageRouter.post("/", (req, res) => {
  const id = uuidv4();

  const message = {
    id,
    text: req.body.text,
    userId: req.context.me.id,
  };

  req.context.models.messages[id] = message;

  return res.send(message);
});

messageRouter.delete("/:messageId", (req, res) => {
  const { messageId } = req.params;
  const messages = req.context.models.messages;
  const message = messages[messageId];

  if (!message) {
    return res.status(404).send("Message not found.");
  }

  delete messages[messageId];

  return res.send(message);
});

messageRouter.put("/:messageId", (req, res) => {
  const { messageId } = req.params;
  const message = req.context.models.messages[messageId];

  if (!message) {
    return res.status(404).send("Message not found.");
  }

  if (message.userId !== req.context.me.id) {
    return res.status(403).send("Permission denied.");
  }

  req.context.models.messages[messageId] = {
    ...message,
    text: req.body.text,
  };

  return res.send(req.context.models.messages[messageId]);
});

export default messageRouter;
