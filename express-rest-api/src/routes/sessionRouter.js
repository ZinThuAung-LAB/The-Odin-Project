import express from "express";

const sessionRouter = express.Router();

sessionRouter.get("/", (req, res) => {
  return res.send(req.context.me);
});

export default sessionRouter;
