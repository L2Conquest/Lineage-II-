const jwt = require("jsonwebtoken");

function getJWTSecret() {
  const secret = process.env.JWT_SECRET || process.env.LOCAL_JWT_SECRET;
  if (!secret) throw new Error("JWT_SECRET não configurado.");
  return secret.trim();
}

function extractToken(req) {
  if (req.cookies?.authToken) return req.cookies.authToken;
  const authHeader = req.headers["authorization"];
  if (authHeader && authHeader.startsWith("Bearer ")) {
    return authHeader.split(" ")[1];
  }
  return null;
}

function authenticateToken(req, res, next) {
  let JWT_SECRET;
  try {
    JWT_SECRET = getJWTSecret();
  } catch (error) {
    return res.status(500).json({ error: "JWT_SECRET não configurado." });
  }

  const token = extractToken(req);
  if (!token) return res.status(401).json({ error: "Token de autenticação necessário." });

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: "Token inválido ou expirado." });
    req.user = user;
    next();
  });
}

function generateToken(payload) {
  const JWT_SECRET = getJWTSecret();
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" });
}

const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production" || Boolean(process.env.FIREBASE_CONFIG),
  sameSite: "strict",
  maxAge: 7 * 24 * 60 * 60 * 1000,
  path: "/",
};

module.exports = {
  authenticateToken,
  generateToken,
  extractToken,
  COOKIE_OPTIONS,
};
