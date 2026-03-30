const ALLOWED_ORIGINS = [
  "https://projetol2eldoria.web.app",
  "https://projetol2eldoria.firebaseapp.com",
  "https://l2aegis.web.app",
  "https://l2aegis.firebaseapp.com",
  "http://localhost:5173",
  "http://localhost:3000",
];

function setCorsHeaders(req, res) {
  const origin = req.headers.origin;
  if (ALLOWED_ORIGINS.includes(origin)) {
    res.set("Access-Control-Allow-Origin", origin);
  }
  res.set("Access-Control-Allow-Credentials", "true");
}

function setNoCacheHeaders(res) {
  res.set("Cache-Control", "no-cache, no-store, must-revalidate");
  res.set("Pragma", "no-cache");
  res.set("Expires", "0");
}

function handlePreflight(req, res) {
  if (req.method === "OPTIONS") {
    res.set("Access-Control-Allow-Methods", "GET, POST");
    res.set("Access-Control-Allow-Headers", "Content-Type, Authorization");
    res.set("Access-Control-Max-Age", "3600");
    res.status(204).send("");
    return true;
  }
  return false;
}

function setupResponseHeaders(req, res, options = {}) {
  const { noCache = true } = options;
  setCorsHeaders(req, res);
  if (noCache) setNoCacheHeaders(res);
  return !handlePreflight(req, res);
}

function sendSuccess(res, data, status = 200) {
  res.status(status).json(data);
}

function sendError(res, message, status = 500) {
  res.status(status).json({ error: message });
}

function isTransientError(error) {
  const transientCodes = [
    "ECONNREFUSED",
    "ETIMEDOUT",
    "ENOTFOUND",
    "PROTOCOL_CONNECTION_LOST",
    "ER_ACCESS_DENIED_ERROR",
    "ER_HOST_NOT_PRIVILEGED",
    "ER_BAD_DB_ERROR",
    "ER_NO_SUCH_TABLE",
    "ER_BAD_FIELD_ERROR",
    "ER_WRONG_FIELD_WITH_GROUP",
    "ER_MIX_OF_GROUP_FUNC_AND_FIELDS",
    "ER_WRONG_GROUP_FIELD",
    "ER_SUBQUERY_NO_1_ROW",
    "ER_OPERAND_COLUMNS",
    "ER_CANT_AGGREGATE_2COLLATIONS",
  ];
  return transientCodes.includes(error?.code);
}

function logError(context, error) {
  console.error(`${context} error:`, {
    message: error.message,
    code: error.code,
    errno: error.errno,
    sqlState: error.sqlState,
    sqlMessage: error.sqlMessage,
    stack: error.stack?.split("\n").slice(0, 5).join("\n"),
    timestamp: new Date().toISOString(),
  });
}

module.exports = {
  ALLOWED_ORIGINS,
  setCorsHeaders,
  setNoCacheHeaders,
  handlePreflight,
  setupResponseHeaders,
  sendSuccess,
  sendError,
  isTransientError,
  logError,
};
