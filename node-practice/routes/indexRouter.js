const { Router } = require("express");
const indexRouter = Router();

indexRouter.get("/", (req, res) => res.send("This is Index"));

module.exports = indexRouter;
