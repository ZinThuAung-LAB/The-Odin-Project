import express from "express";
import { v4 as uuidv4 } from "uuid";
import models from "./models/index.js";
import routes from "./routes/index.js";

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

app.get("/", (req, res) => {
  return res.send("Welcome to the Express REST API!");
});

app.use("/session", routes.session);
app.use("/users", routes.user);
app.use("/messages", routes.message);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
