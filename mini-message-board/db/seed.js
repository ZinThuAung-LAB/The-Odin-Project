// db/seed.js
require("dotenv").config();
const { Pool } = require("pg");

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

const SQL = `
CREATE TABLE IF NOT EXISTS messages (
  id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  username VARCHAR(50) NOT NULL,
  text VARCHAR(300) NOT NULL,
  added TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO messages (username, text)
SELECT * FROM (VALUES
  ('Amando', 'Hi there!'),
  ('Charles', 'Hello World!')
) AS seed_data(username, text)
WHERE NOT EXISTS (SELECT 1 FROM messages);
`;

async function seed() {
  try {
    console.log("Seeding Neon database...");
    await pool.query(SQL);
    console.log("Messages table ready and seeded.");
  } catch (err) {
    console.error("Failed to seed database:", err);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

seed();
