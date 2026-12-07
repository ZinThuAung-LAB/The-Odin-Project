const usersStorage = require("../storages/usersStorage");
const {
  body,
  query,
  validationResult,
  matchedData,
} = require("express-validator");

const alphaErr = "must only contain letters";
const lengthErr = "must be between 1 and 10 characters";

const validateUser = [
  body("firstName")
    .trim()
    .isAlpha()
    .withMessage(`First Name ${alphaErr}`)
    .isLength({ min: 1, max: 10 })
    .withMessage(`First Name ${lengthErr}`),
  body("lastName")
    .trim()
    .isAlpha()
    .withMessage(`Last Name ${alphaErr}`)
    .isLength({ min: 1, max: 10 })
    .withMessage(`Last Name ${lengthErr}`),
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Email must be properly formatted"),
  body("age")
    .optional({ values: "falsy" })
    .isInt({ min: 18, max: 120 })
    .withMessage("Age must be a number between 18 and 120")
    .toInt(),
  body("bio")
    .optional({ values: "falsy" })
    .trim()
    .isLength({ max: 200 })
    .withMessage("Must be at most 200 characters"),
];

const validateSearch = [
  query("name").optional({ values: "falsy" }).trim(),
  query("email").optional({ values: "falsy" }).trim(),
];

exports.usersListGet = (req, res) => {
  res.render("index", {
    title: "User List",
    users: usersStorage.getUsers(),
  });
};

exports.usersCreateGet = (req, res) => {
  res.render("createUser", {
    title: "Create User",
  });
};

exports.usersCreatePost = [
  validateUser,
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).render("createUser", {
        title: "Create User",
        errors: errors.array(),
      });
    }
    const { firstName, lastName, email, age, bio } = matchedData(req);
    usersStorage.addUser({ firstName, lastName, email, age, bio });
    res.redirect("/");
  },
];

exports.usersUpdateGet = (req, res) => {
  const user = usersStorage.getUser(req.params.id);
  res.render("updateUser", {
    title: "Update User",
    user: user,
  });
};

exports.usersUpdatePost = [
  validateUser,
  (req, res) => {
    const user = usersStorage.getUser(req.params.id);
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).render("updateUser", {
        title: "Update User",
        user: user,
        errors: errors.array(),
      });
    }

    const { firstName, lastName, email, age, bio } = matchedData(req);
    usersStorage.updateUser(req.params.id, {
      firstName,
      lastName,
      email,
      age,
      bio,
    });
    res.redirect("/");
  },
];

exports.usersDeletePost = (req, res) => {
  usersStorage.deleteUser(req.params.id);
  res.redirect("/");
};

exports.userSearchGet = [
  validateSearch,
  (req, res) => {
    const { name = "", email = "" } = matchedData(req);
    const nameQuery = name.toLowerCase();
    const emailQuery = email.toLowerCase();
    const hasQuery = Boolean(nameQuery || emailQuery);

    const results = hasQuery
      ? usersStorage.getUsers().filter((user) => {
          const fullName = `${user.firstName} ${user.lastName}`.toLowerCase();
          const matchName =
            !nameQuery ||
            user.firstName.toLowerCase().includes(nameQuery) ||
            user.lastName.toLowerCase().includes(nameQuery) ||
            fullName.includes(nameQuery);
          const matchEmail =
            !emailQuery ||
            (user.email && user.email.toLowerCase().includes(emailQuery));

          return matchName && matchEmail;
        })
      : [];

    res.render("search", {
      title: "Search Users",
      users: results,
      nameQuery: name,
      emailQuery: email,
    });
  },
];
