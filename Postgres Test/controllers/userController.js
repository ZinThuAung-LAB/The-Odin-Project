const db = require("../db/queries");

async function getUsernames(req, res) {
  const search = req.query.search || "";
  const usernames =
    search.trim() !== ""
      ? await db.getAllUsernameSearch(search)
      : await db.getAllUsernames();

  console.log(
    "Usernames:",
    usernames.map((u) => u.username),
  );
  res.render("index", { usernames, search });
}

async function searchUsernamesGet(req, res) {
  const search = (req.query.search || "").trim();
  const usernames = search ? await db.getAllUsernameSearch(search) : [];
  res.render("search", { usernames, search });
}

async function createUsernameGet(req, res) {
  res.render("form");
}

async function createUsernamePost(req, res) {
  const { username } = req.body;
  await db.insertUsername(username);
  res.redirect("/");
}

function deleteUsernamesGet(req, res) {
  res.render("deleteConfirm");
}

async function deleteUsernamesPost(req, res) {
  await db.deleteAllUsernames();
  res.redirect("/");
}

module.exports = {
  getUsernames,
  searchUsernamesGet,
  createUsernameGet,
  createUsernamePost,
  deleteUsernamesGet,
  deleteUsernamesPost,
};
