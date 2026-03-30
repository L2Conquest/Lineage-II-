const rateLimitMap = new Map();
const loginAttempts = new Map();
const adminRateLimitMap = new Map();

setInterval(() => {
  const now = Date.now();
  for (const [key, value] of rateLimitMap.entries()) {
    if (now > value.resetTime) rateLimitMap.delete(key);
  }
  for (const [key, value] of loginAttempts.entries()) {
    if (now > value.resetTime) loginAttempts.delete(key);
  }
  for (const [key, value] of adminRateLimitMap.entries()) {
    if (now > value.resetTime) adminRateLimitMap.delete(key);
  }
}, 60 * 1000);

function isDevelopment(req) {
  const host = req.headers.host || "";
  const isLocalhost =
    host.includes("localhost") ||
    host.includes("127.0.0.1") ||
    host.includes(":5001");

  return (
    process.env.FUNCTIONS_EMULATOR === "true" ||
    process.env.FIREBASE_CONFIG === undefined ||
    (process.env.NODE_ENV && process.env.NODE_ENV !== "production") ||
    isLocalhost
  );
}

function getClientKey(req) {
  return (
    req.headers["x-forwarded-for"]?.split(",")[0]?.trim() ||
    req.connection.remoteAddress ||
    "unknown"
  );
}

function createRateLimitMiddleware(store, maxRequests, windowMs) {
  return (req, res, next) => {
    if (isDevelopment(req)) return next();

    const key = getClientKey(req);
    const now = Date.now();
    if (!store.has(key)) {
      store.set(key, { count: 1, resetTime: now + windowMs });
      return next();
    }

    const clientData = store.get(key);
    if (now > clientData.resetTime) {
      store.set(key, { count: 1, resetTime: now + windowMs });
      return next();
    }

    if (clientData.count >= maxRequests) {
      return res.status(429).json({
        error: "Muitas requisições. Tente novamente em alguns minutos.",
        retryAfter: Math.ceil((clientData.resetTime - now) / 1000),
      });
    }

    clientData.count++;
    return next();
  };
}

const rateLimit = createRateLimitMiddleware(rateLimitMap, 1000, 15 * 60 * 1000);
const loginRateLimit = createRateLimitMiddleware(loginAttempts, 50, 15 * 60 * 1000);
const adminRateLimit = createRateLimitMiddleware(adminRateLimitMap, 200, 15 * 60 * 1000);

function validatePayloadSize(req, res, next) {
  const contentLength = parseInt(req.headers["content-length"] || "0", 10);
  const maxSize = 1024 * 1024;
  if (contentLength > maxSize) {
    return res.status(413).json({ error: "Payload muito grande. Máximo 1MB." });
  }
  return next();
}

function securityMiddleware(req, res, next) {
  res.set("X-Content-Type-Options", "nosniff");
  res.set("X-Frame-Options", "DENY");
  res.set("X-XSS-Protection", "1; mode=block");
  res.set("Referrer-Policy", "strict-origin-when-cross-origin");

  const allowedMethods = ["GET", "POST", "PUT", "DELETE", "OPTIONS"];
  if (!allowedMethods.includes(req.method)) {
    return res.status(405).json({ error: "Método não permitido" });
  }

  return next();
}

module.exports = {
  rateLimit,
  loginRateLimit,
  adminRateLimit,
  validatePayloadSize,
  securityMiddleware,
};
