const initializeConnection = require("../db/connection");
const { validateMasterPassword, validateGameLogin, sanitizeString } = require("../utils/validation");
const { hashGamePassword } = require("../utils/passwordHelpers");
const { ensureAccountsTable } = require("../db/ensureAuthTables");

module.exports = async function forgotPasswordReset(req, res) {
  const token = sanitizeString(req.body?.token);
  const login = sanitizeString(req.body?.login);
  const newPassword = req.body?.newPassword;

  if (!token || !login || !newPassword) {
    return res.status(400).json({ error: "Token, login e nova senha são obrigatórios." });
  }

  const loginValidation = validateGameLogin(login);
  if (!loginValidation.valid) return res.status(400).json({ error: loginValidation.error });

  const passwordValidation = validateMasterPassword(newPassword);
  if (!passwordValidation.valid) return res.status(400).json({ error: passwordValidation.error });

  try {
    const db = initializeConnection();
    await ensureAccountsTable(db);
    const [rows] = await db.execute(
      `SELECT login, l2email
       FROM accounts
       WHERE reset_token = ?
         AND reset_token_expires > NOW()
         AND login = ?
       LIMIT 1`,
      [token, login]
    );
    if (rows.length === 0) {
      return res.status(400).json({ error: "Token inválido, expirado ou conta não vinculada." });
    }

    const hashedPassword = await hashGamePassword(newPassword);
    await db.execute("UPDATE accounts SET password = ? WHERE login = ?", [hashedPassword, login]);
    await db.execute(
      "UPDATE accounts SET reset_token = NULL, reset_token_expires = NULL, reset_requested_at = NULL, reset_requested_ip = NULL WHERE l2email = ?",
      [rows[0].l2email]
    );

    return res.json({ message: "Senha alterada com sucesso." });
  } catch (error) {
    return res.status(500).json({ error: "Erro ao resetar senha." });
  }
};
