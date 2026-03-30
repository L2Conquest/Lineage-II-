const initializeConnection = require("../db/connection");
const { generateToken, COOKIE_OPTIONS } = require("../middleware/auth");
const { sanitizeString, validateEmail } = require("../utils/validation");
const { verifyMasterPassword } = require("../utils/passwordHelpers");

module.exports = async function login(req, res) {
  const { email, password } = req.body || {};
  const sanitizedEmail = sanitizeString(email);

  if (!sanitizedEmail || !password) {
    return res.status(400).json({ error: "Email e senha são obrigatórios." });
  }

  const emailValidation = validateEmail(sanitizedEmail);
  if (!emailValidation.valid) return res.status(400).json({ error: emailValidation.error });

  try {
    const db = initializeConnection();
    const [rows] = await db.execute(
      "SELECT email, password FROM web_accounts WHERE email = ? LIMIT 1",
      [sanitizedEmail]
    );

    if (!rows.length) return res.status(401).json({ error: "Email ou senha inválidos." });
    const user = rows[0];

    const match = await verifyMasterPassword(password, user.password);
    if (!match) return res.status(401).json({ error: "Email ou senha inválidos." });

    const token = generateToken(user.email);
    res.cookie("authToken", token, COOKIE_OPTIONS);

    return res.json({
      message: "Login bem-sucedido!",
      email: user.email,
      token,
    });
  } catch (error) {
    return res.status(500).json({ error: "Erro no servidor durante o login." });
  }
};
