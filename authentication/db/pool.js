const { Pool } = require("pg");

module.exports = new Pool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "postgres",
  database: process.env.DB_NAME || "auth_demo",
  password: process.env.DB_PASSWORD,
  port: Number(process.env.DB_PORT) || 5432,
});
