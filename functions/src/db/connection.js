const mysql = require("mysql2/promise");

let pool = null;

function extractBlockedHostFromMessage(message = "") {
  const match = message.match(/Host '([^']+)' is not allowed/i);
  return match ? match[1] : null;
}

function initializeConnection() {
  if (pool) return pool;

  const isLocalRuntime =
    process.env.FUNCTIONS_EMULATOR === "true" ||
    process.env.FIREBASE_CONFIG === undefined ||
    process.env.NODE_ENV === "development";

  const hostInput = (
    isLocalRuntime
      ? process.env.LOCAL_DB_HOST || process.env.DB_HOST || ""
      : process.env.DB_HOST || process.env.LOCAL_DB_HOST || ""
  ).trim();
  const user = (
    isLocalRuntime
      ? process.env.LOCAL_DB_USER || process.env.DB_USER || ""
      : process.env.DB_USER || process.env.LOCAL_DB_USER || ""
  ).trim();
  const password = (
    isLocalRuntime
      ? process.env.LOCAL_DB_PASSWORD || process.env.DB_PASSWORD || ""
      : process.env.DB_PASSWORD || process.env.LOCAL_DB_PASSWORD || ""
  ).trim();
  const database = (
    isLocalRuntime
      ? process.env.LOCAL_DB_DATABASE || process.env.DB_DATABASE || ""
      : process.env.DB_DATABASE || process.env.LOCAL_DB_DATABASE || ""
  ).trim();
  const portInput = (
    isLocalRuntime
      ? process.env.LOCAL_DB_PORT || process.env.DB_PORT || ""
      : process.env.DB_PORT || process.env.LOCAL_DB_PORT || ""
  ).trim();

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
    connectTimeout: 5000,
  });

  pool.on("error", (error) => {
    const blockedHost = extractBlockedHostFromMessage(
      error?.sqlMessage || error?.message || ""
    );
    console.error("[DB] Pool error", {
      code: error?.code,
      errno: error?.errno,
      sqlState: error?.sqlState,
      sqlMessage: error?.sqlMessage,
      message: error?.message,
      blockedHost,
    });
  });

  return pool;
}

module.exports = initializeConnection;
