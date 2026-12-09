const { Router } = require("express");
const userController = require("../controllers/userController");

const userRouter = Router();

userRouter.get("/", userController.getUsernames);
userRouter.get("/search", userController.searchUsernamesGet);
userRouter.get("/new", userController.createUsernameGet);
userRouter.post("/new", userController.createUsernamePost);
userRouter.get("/delete", userController.deleteUsernamesGet);
userRouter.post("/delete", userController.deleteUsernamesPost);

module.exports = userRouter;
