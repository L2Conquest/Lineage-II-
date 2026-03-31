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
const { authenticateToken, COOKIE_OPTIONS } = require("./src/middleware/auth");

const getRaidBossStatus = require("./src/handlers/getRaidBossStatus");
const getEpicJewelReport = require("./src/handlers/getEpicJewelReport");
const { getTopPvp } = require("./src/handlers/getTopPvp");
const { getTopPk } = require("./src/handlers/getTopPk");
const login = require("./src/handlers/login");
const register = require("./src/handlers/register");

admin.initializeApp();

const dbHost = defineSecret("DB_HOST");
const dbUser = defineSecret("DB_USER");
const dbPassword = defineSecret("DB_PASSWORD");
const dbDatabase = defineSecret("DB_DATABASE");
const jwtSecret = defineSecret("JWT_SECRET");

const app = express();
const router = express.Router();

app.set("trust proxy", 1);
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
  const allowPublicRegister = process.env.ALLOW_PUBLIC_REGISTER === "true";
  if (!allowPublicRegister) {
    return res.status(403).json({
      error: "Cadastro público desabilitado. Contate a administração.",
    });
  }
  return next();
}, register);

router.get("/auth/me", authenticateToken, (req, res) => {
  return res.status(200).json({
    authenticated: true,
    email: req.user?.email || null,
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
    secrets: [dbHost, dbUser, dbPassword, dbDatabase, jwtSecret],
  },
  app
);
