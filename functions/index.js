if (
  process.env.FUNCTIONS_EMULATOR === "true" ||
  process.env.FIREBASE_CONFIG === undefined ||
  process.env.NODE_ENV === "development"
) {
  require("dotenv").config();
}

const functions = require("firebase-functions");
const express = require("express");
const cookieParser = require("cookie-parser");
const { defineSecret } = require("firebase-functions/params");
const admin = require("firebase-admin");
const { securityMiddleware, rateLimit, validatePayloadSize, loginRateLimit } = require("./src/middleware/security");
const { authenticateToken, COOKIE_OPTIONS, getSessionUser } = require("./src/middleware/auth");

const getRaidBossStatus = require("./src/handlers/getRaidBossStatus");
const getEpicJewelReport = require("./src/handlers/getEpicJewelReport");
const { getTopPvp } = require("./src/handlers/getTopPvp");
const { getTopPk } = require("./src/handlers/getTopPk");
const login = require("./src/handlers/login");
const register = require("./src/handlers/register");
const forgotPasswordRequest = require("./src/handlers/forgotPasswordRequest");
const forgotPasswordAccounts = require("./src/handlers/forgotPasswordAccounts");
const forgotPasswordReset = require("./src/handlers/forgotPasswordReset");
const getCharacters = require("./src/handlers/getCharacters");
const getAccountSettings = require("./src/handlers/getAccountSettings");
const changePassword = require("./src/handlers/changePassword");

admin.initializeApp();

const dbHost = defineSecret("DB_HOST");
const dbUser = defineSecret("DB_USER");
const dbPassword = defineSecret("DB_PASSWORD");
const dbDatabase = defineSecret("DB_DATABASE");
const jwtSecret = defineSecret("JWT_SECRET");
const smtpUser = defineSecret("SMTP_USER");
const smtpPassword = defineSecret("SMTP_PASSWORD");

const app = express();
const router = express.Router();

app.set("trust proxy", 1);

const ALLOWED_ORIGINS = new Set([
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "http://localhost:3000",
  "http://127.0.0.1:3000",
  "https://l2aegis.web.app",
  "https://l2aegis.firebaseapp.com",
  "https://l2aegis.org",
  "https://www.l2aegis.org",
]);

app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (origin && ALLOWED_ORIGINS.has(origin)) {
    res.set("Access-Control-Allow-Origin", origin);
    res.set("Access-Control-Allow-Credentials", "true");
    res.set("Vary", "Origin");
  }

  if (req.method === "OPTIONS") {
    res.set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    res.set("Access-Control-Allow-Headers", "Content-Type, Authorization");
    res.set("Access-Control-Max-Age", "3600");
    return res.status(204).send("");
  }

  return next();
});

app.use(cookieParser());
app.use(express.json());
app.use(securityMiddleware);
app.use(rateLimit);
app.use(validatePayloadSize);

router.get("/health", (req, res) => {
  res.status(200).json({
    service: "Aegis Functions",
    status: "OK",
    timestamp: new Date().toISOString(),
  });
});

router.get("/stats/raid-boss-status", getRaidBossStatus);
router.get("/stats/epic-jewel-report", getEpicJewelReport);
router.get("/stats/top-pvp", getTopPvp);
router.get("/stats/top-pk", getTopPk);
router.post("/login", loginRateLimit, login);

router.post("/register", loginRateLimit, (req, res, next) => {
  const allowRegisterFlag = process.env.ALLOW_PUBLIC_REGISTER;
  const allowPublicRegister = allowRegisterFlag !== "false";

  if (!allowPublicRegister) {
    return res.status(403).json({
      error: "Cadastro público desabilitado. Contate a administração.",
    });
  }
  return next();
}, register);
router.get("/auth/characters", authenticateToken, getCharacters);
router.get("/auth/settings", authenticateToken, getAccountSettings);
router.post("/auth/change-password", authenticateToken, loginRateLimit, changePassword);
router.post("/auth/forgot-password/request", loginRateLimit, forgotPasswordRequest);
router.get("/auth/forgot-password/accounts", loginRateLimit, forgotPasswordAccounts);
router.post("/auth/forgot-password/reset", loginRateLimit, forgotPasswordReset);

router.get("/auth/me", (req, res) => {
  const user = getSessionUser(req);
  if (!user) {
    return res.status(200).json({ authenticated: false });
  }
  return res.status(200).json({
    authenticated: true,
    login: user.login || null,
    email: user.email || null,
  });
});

router.post("/auth/logout", (req, res) => {
  res.clearCookie("authToken", COOKIE_OPTIONS);
  return res.status(200).json({ message: "Logout realizado com sucesso." });
});

app.use("/api", router);
app.use("/", router);

exports.api = functions.https.onRequest(
  {
    secrets: [
      dbHost,
      dbUser,
      dbPassword,
      dbDatabase,
      jwtSecret,
      smtpUser,
      smtpPassword,
    ],
  },
  app
);
