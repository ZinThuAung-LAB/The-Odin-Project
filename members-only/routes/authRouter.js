const { Router } = require("express");
const authController = require("../controllers/authController");
const { singupRules, signupRules } = require("../validators/authValidator");

const router = Router();

router.get("/signup", authController.getSignupPage);
router.post("/signup", ...signupRules, authController.postSignup);

module.exports = router;
