const initializeConnection = require("../db/connection");
const { ensureAccountsTable } = require("../db/ensureAuthTables");

const MAX_ACCOUNTS_PER_EMAIL = 3;

module.exports = async function getAccountSettings(req, res) {
  const accountLogin = req.user?.login;
  if (!accountLogin) {
    return res.status(401).json({ error: "Sessão inválida." });
  }

  try {
    const db = initializeConnection();
    await ensureAccountsTable(db);

    const [rows] = await db.execute(
      "SELECT login, l2email FROM accounts WHERE login = ? LIMIT 1",
      [accountLogin]
    );

    if (!rows.length) {
      return res.status(404).json({ error: "Conta não encontrada." });
    }

    const account = rows[0];
    const email = account.l2email || "";

    const [countRows] = await db.execute(
      "SELECT COUNT(*) AS total FROM accounts WHERE l2email = ?",
      [email]
    );

    const totalAccounts = Number(countRows?.[0]?.total || 0);
    const remaining = Math.max(0, MAX_ACCOUNTS_PER_EMAIL - totalAccounts);

    return res.status(200).json({
      login: account.login,
      email,
      totalAccounts,
      maxAccountsPerEmail: MAX_ACCOUNTS_PER_EMAIL,
      remainingAccounts: remaining,
    });
  } catch (error) {
    return res.status(500).json({ error: "Erro ao buscar configurações da conta." });
  }
};
