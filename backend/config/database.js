
const { Pool } = require("pg");

let pool = null;

function getDatabase() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not configured.");
  }

  if (!pool) {
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: {
        rejectUnauthorized: false
      },
      max: 5,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 10000
    });
  }

  return pool;
}

async function query(text, params = []) {
  const database = getDatabase();
  return database.query(text, params);
}

module.exports = {
  getDatabase,
  query
};
