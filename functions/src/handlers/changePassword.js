const initializeConnection = require("../db/connection");
const { ensureAccountsTable } = require("../db/ensureAuthTables");
const { sanitizeString, validateMasterPassword } = require("../utils/validation");
const { verifyGamePassword, hashGamePassword } = require("../utils/passwordHelpers");

module.exports = async function changePassword(req, res) {
  const accountLogin = sanitizeString(req.user?.login || "");
  const { currentPassword, newPassword } = req.body || {};

  if (!accountLogin) {
    return res.status(401).json({ error: "Sessão inválida." });
  }

  if (!currentPassword || !newPassword) {
    return res.status(400).json({ error: "Senha atual e nova senha são obrigatórias." });
  }

  const passwordValidation = validateMasterPassword(newPassword);
  if (!passwordValidation.valid) {
    return res.status(400).json({ error: passwordValidation.error });
  }

  try {
    const db = initializeConnection();
    await ensureAccountsTable(db);

    const [rows] = await db.execute(
      "SELECT password FROM accounts WHERE login = ? LIMIT 1",
      [accountLogin]
    );

    if (!rows.length) {
      return res.status(404).json({ error: "Conta não encontrada." });
    }

    const currentHash = rows[0].password;
    const isMatch = await verifyGamePassword(currentPassword, currentHash);
    if (!isMatch) {
      return res.status(401).json({ error: "Senha atual inválida." });
    }

    const nextHash = await hashGamePassword(newPassword);
    await db.execute("UPDATE accounts SET password = ? WHERE login = ?", [
      nextHash,
      accountLogin,
    ]);

    return res.status(200).json({ message: "Senha alterada com sucesso." });
  } catch (error) {
    return res.status(500).json({ error: "Erro ao alterar senha." });
  }
};
