const initializeConnection = require("../db/connection");
const { ensureAccountsTable } = require("../db/ensureAuthTables");

module.exports = async function forgotPasswordAccounts(req, res) {
  const token = String(req.query.token || "").trim();
  if (!token) {
    return res.status(400).json({ error: "Token é obrigatório." });
  }

  try {
    const db = initializeConnection();
    await ensureAccountsTable(db);
    const [rows] = await db.execute(
      `SELECT login
       FROM accounts
       WHERE reset_token = ?
         AND reset_token_expires > NOW()
       ORDER BY login ASC`,
      [token]
    );

    if (rows.length === 0) {
      return res.status(400).json({ error: "Token inválido ou expirado." });
    }

    return res.json({ accounts: rows.map((row) => row.login) });
  } catch (error) {
    return res.status(500).json({ error: "Erro ao listar contas para recuperação." });
  }
};
