import express from "express";
import { v4 as uuidv4 } from "uuid";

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
  req.me = users[1];
  next();
});

let users = {
  1: { id: "1", username: "Robin Wieruch" },
  2: { id: "2", username: "Dave Davids" },
};

let messages = {
  1: { id: "1", text: "Hello World", userId: "1" },
  2: { id: "2", text: "By World", userId: "2" },
};

// GET users
app.get("/users", (req, res) => {
  return res.send(Object.values(users));
});

// GET single user
app.get("/users/:userId", (req, res) => {
  return res.send(users[req.params.userId]);
});

// GET messages
app.get("/messages", (req, res) => {
  return res.send(Object.values(messages));
});

// GET single message
app.get("/messages/:messageId", (req, res) => {
  return res.send(messages[req.params.messageId]);
});

// POST message
app.post("/messages", (req, res) => {
  const id = uuidv4();

  const message = {
    id,
    text: req.body.text,
    userId: req.me.id,
  };

  messages[id] = message;

  return res.send(message);
});

app.delete("/messages/:messageId", (req, res) => {
  const { [req.params.messageId]: message, ...otherMessages } = messages;

  messages = otherMessages;

  return res.send(message);
});

app.put("/messages/:messageId", (req, res) => {
  const {messageId} = req.params;
  const message = messages[messageId];
  
  if(!message) {
    return res.status(404).send("Message not found.");
  }

  if (message.userId !== req.me.id) {
    return res.status(403).send("Permission denied");
  }

  messages[messageId] = {
    ...message,
    text: req.body.text,
  };

  return res.send(messages[messageId]);
});

app.get("/session", (req, res) => {
  return res.send(users[req.me.id]);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
