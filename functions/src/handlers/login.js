const initializeConnection = require("../db/connection");
const { generateToken, COOKIE_OPTIONS } = require("../middleware/auth");
const { sanitizeString, validateGameLogin } = require("../utils/validation");
const { verifyGamePassword } = require("../utils/passwordHelpers");
const { ensureAccountsTable } = require("../db/ensureAuthTables");

module.exports = async function login(req, res) {
  const { login, password } = req.body || {};
  const sanitizedLogin = sanitizeString(login);

  if (!sanitizedLogin || !password) {
    return res.status(400).json({ error: "Login e senha são obrigatórios." });
  }

  const loginValidation = validateGameLogin(sanitizedLogin);
  if (!loginValidation.valid) return res.status(400).json({ error: loginValidation.error });

  try {
    const db = initializeConnection();
    await ensureAccountsTable(db);
    const [rows] = await db.execute(
      "SELECT login, l2email, password FROM accounts WHERE login = ? LIMIT 1",
      [sanitizedLogin]
    );

    if (!rows.length) return res.status(401).json({ error: "Login ou senha inválidos." });
    const user = rows[0];

    const match = await verifyGamePassword(password, user.password);
    if (!match) return res.status(401).json({ error: "Login ou senha inválidos." });

    const token = generateToken({ login: user.login, email: user.l2email });
    res.cookie("authToken", token, COOKIE_OPTIONS);

    return res.json({
      message: "Login bem-sucedido!",
      login: user.login,
      email: user.l2email,
      token,
    });
  } catch (error) {
    return res.status(500).json({ error: "Erro no servidor durante o login." });
  }
};
