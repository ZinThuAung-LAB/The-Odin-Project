const bcrypt = require("bcryptjs");
const { validationResult } = require("express-validator");
const userModel = require("../models/userModel");

function getSignupPage(req, res) {
  res.render("auth/signup", {
    errors: [],
    formData: {},
  });
}

async function postSignup(req, res, next) {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).render("auth/signup", {
      errors: errors.array(),
      formData: req.body,
    });
  }

  const { firstName, lastName, username, password } = req.body;

  try {
    const existingUser = await userModel.findUserByUsername(username);

    if (existingUser) {
      return res.status(409).render("auth/signup", {
        errors: [{ msg: "Username is already taken." }],
        formData: req.body,
      });
    }

    const passwordHash = await bcrypt.hash(password, 12);

    await userModel.createUser({ firstName, lastName, username, passwordHash });

    res.status(201).render("auth/signup-success", {
      username,
    });
  } catch (error) {
    if (error.code === "23505") {
      return res.status(409).render("auth/signup", {
        errors: [{ msg: "Username is already taken." }],
        formData: req.body,
      });
    }

    next(error);
  }
}

module.exports = {
  getSignupPage,
  postSignup,
};
