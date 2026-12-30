import express from "express";
import { v4 as uuidv4 } from "uuid";
import models from "./models/index.js";

const app = express();
const PORT = 3000;

// Built-in middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.use((req, res, next) => {
  req.context = {
    models,
    me: models.users[1],
  };
  next();
});

// GET users
app.get("/users", (req, res) => {
  return res.send(Object.values(req.context.models.users));
});

// GET single user
app.get("/users/:userId", (req, res) => {
  return res.send(req.context.models.users[req.params.userId]);
});

// GET messages
app.get("/messages", (req, res) => {
  return res.send(Object.values(req.context.models.messages));
});

// GET single message
app.get("/messages/:messageId", (req, res) => {
  return res.send(req.context.models.messages[req.params.messageId]);
});

// POST message
app.post("/messages", (req, res) => {
  const id = uuidv4();

  const message = {
    id,
    text: req.body.text,
    userId: req.context.me.id,
  };

  req.context.models.messages[id] = message;

  return res.send(message);
});

app.delete("/messages/:messageId", (req, res) => {
  const { messageId } = req.params;
  const messages = req.context.models.messages;
  const message = messages[messageId];

  if (!message) {
    return res.status(404).send("Message not found.");
  }

  delete messages[messageId];

  return res.send(message);
});

app.put("/messages/:messageId", (req, res) => {
  const { messageId } = req.params;
  const message = req.context.models.messages[messageId];

  if (!message) {
    return res.status(404).send("Message not found.");
  }

  if (message.userId !== req.context.me.id) {
    return res.status(403).send("Permission denied");
  }

  req.context.models.messages[messageId] = {
    ...message,
    text: req.body.text,
  };

  return res.send(req.context.models.messages[messageId]);
});

app.get("/session", (req, res) => {
  return res.send(req.context.me);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
