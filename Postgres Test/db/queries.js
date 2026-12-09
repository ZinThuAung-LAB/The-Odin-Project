const pool = require("./pool");

async function getAllUsernames() {
  const { rows } = await pool.query("SELECT * FROM usernames");
  return rows;
}

async function getAllUsernameSearch(search) {
  const { rows } = await pool.query(
    "SELECT * FROM usernames WHERE username ILIKE $1 ORDER BY id",
    [`%${search.trim()}%`],
  );
  return rows;
}

async function insertUsername(username) {
  await pool.query("INSERT INTO usernames (username) VALUES ($1)", [username]);
}

async function deleteAllUsernames() {
  await pool.query("DELETE FROM usernames");
}

module.exports = {
  getAllUsernames,
  getAllUsernameSearch,
  insertUsername,
  deleteAllUsernames,
};
