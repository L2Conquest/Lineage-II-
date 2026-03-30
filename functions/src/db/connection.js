const mysql = require("mysql2/promise");

let pool = null;

function initializeConnection() {
  if (pool) return pool;

  const hostInput = (process.env.DB_HOST || "").trim();
  const user = (process.env.DB_USER || "").trim();
  const password = (process.env.DB_PASSWORD || "").trim();
  const database = (process.env.DB_DATABASE || "").trim();
  const portInput = (process.env.DB_PORT || "").trim();

  let host = hostInput;
  let port = 3306;

  // Accept DB_HOST in "host:port" format when needed.
  if (hostInput.includes(":")) {
    const [parsedHost, parsedPort] = hostInput.split(":");
    host = parsedHost;
    const numericPort = Number(parsedPort);
    if (!Number.isNaN(numericPort) && numericPort > 0) {
      port = numericPort;
    }
  } else if (portInput) {
    const numericPort = Number(portInput);
    if (!Number.isNaN(numericPort) && numericPort > 0) {
      port = numericPort;
    }
  }

  if (!host || !user || !password || !database) {
    throw new Error("Database env vars are missing.");
  }

  pool = mysql.createPool({
    host,
    user,
    password,
    database,
    port,
    connectionLimit: 10,
    waitForConnections: true,
    queueLimit: 0,
    charset: "utf8mb4",
  });

  return pool;
}

module.exports = initializeConnection;
