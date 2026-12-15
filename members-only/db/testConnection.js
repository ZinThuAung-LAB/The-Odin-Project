const pool = require("./pool");

async function testConnection() {
  try {
    const result = await pool.query("SELECT NOW()");

    console.log("Connected to PostgreSQL successfully!");
    console.log("Database server time:", result.rows[0].now);
  } catch (error) {
    console.error("PostgreSQL connection failed:", error.message);
  } finally {
    await pool.end();
  }
}

testConnection();
