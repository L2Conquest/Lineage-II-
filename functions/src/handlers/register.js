const initializeConnection = require("../db/connection");
const { sanitizeString, validateEmail, validateMasterPassword, validateGameLogin } = require("../utils/validation");
const { hashGamePassword } = require("../utils/passwordHelpers");
const { ensureAccountsTable } = require("../db/ensureAuthTables");
const { generateToken, COOKIE_OPTIONS } = require("../middleware/auth");
const MAX_ACCOUNTS_PER_EMAIL = 3;

module.exports = async function register(req, res) {
  const { login, email, password } = req.body || {};
  const sanitizedLogin = sanitizeString(login);
  const sanitizedEmail = sanitizeString(email);

  if (!sanitizedLogin || !sanitizedEmail || !password) {
    return res.status(400).json({ error: "Login, email e senha são obrigatórios." });
  }

  const loginValidation = validateGameLogin(sanitizedLogin);
  if (!loginValidation.valid) return res.status(400).json({ error: loginValidation.error });

  const emailValidation = validateEmail(sanitizedEmail);
  if (!emailValidation.valid) return res.status(400).json({ error: emailValidation.error });

  const passwordValidation = validateMasterPassword(password);
  if (!passwordValidation.valid) return res.status(400).json({ error: passwordValidation.error });

  try {
    const db = initializeConnection();
    await ensureAccountsTable(db);

    const [countRows] = await db.execute(
      "SELECT COUNT(*) AS total FROM accounts WHERE l2email = ?",
      [sanitizedEmail]
    );
    const totalAccounts = Number(countRows?.[0]?.total || 0);
    if (totalAccounts >= MAX_ACCOUNTS_PER_EMAIL) {
      return res.status(403).json({
        error: `Limite de ${MAX_ACCOUNTS_PER_EMAIL} contas por email atingido.`,
      });
    }

    const hashedPassword = await hashGamePassword(password);
    await db.execute("INSERT INTO accounts (login, password, l2email) VALUES (?, ?, ?)", [
      sanitizedLogin,
      hashedPassword,
      sanitizedEmail,
    ]);

    const token = generateToken({ login: sanitizedLogin, email: sanitizedEmail });
    res.cookie("authToken", token, COOKIE_OPTIONS);

    return res.status(201).json({
      message: "Conta criada com sucesso!",
      login: sanitizedLogin,
      email: sanitizedEmail,
      token,
    });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ error: "Este login já está em uso." });
    }
    return res.status(500).json({ error: "Erro ao registrar a conta." });
  }
};
