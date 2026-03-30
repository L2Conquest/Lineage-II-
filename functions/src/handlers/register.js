const initializeConnection = require("../db/connection");
const { generateToken } = require("../middleware/auth");
const {
  sanitizeString,
  validateEmail,
  validateMasterPassword,
} = require("../utils/validation");
const { hashMasterPassword } = require("../utils/passwordHelpers");

async function ensureWebAccountsTable(db) {
  const createTableSQL = `
    CREATE TABLE IF NOT EXISTS \`web_accounts\` (
      \`id\` INT NOT NULL AUTO_INCREMENT,
      \`email\` VARCHAR(255) NOT NULL,
      \`password\` VARCHAR(255) NOT NULL,
      \`created_at\` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      PRIMARY KEY (\`id\`),
      UNIQUE KEY \`uk_email\` (\`email\`),
      KEY \`idx_email\` (\`email\`)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  `;
  await db.execute(createTableSQL);
}

module.exports = async function register(req, res) {
  const { email, password } = req.body || {};
  const sanitizedEmail = sanitizeString(email);

  if (!sanitizedEmail || !password) {
    return res.status(400).json({ error: "Email e senha são obrigatórios." });
  }

  const emailValidation = validateEmail(sanitizedEmail);
  if (!emailValidation.valid) return res.status(400).json({ error: emailValidation.error });

  const passwordValidation = validateMasterPassword(password);
  if (!passwordValidation.valid) return res.status(400).json({ error: passwordValidation.error });

  try {
    const db = initializeConnection();
    await ensureWebAccountsTable(db);

    const hashedPassword = await hashMasterPassword(password);
    await db.execute("INSERT INTO web_accounts (email, password) VALUES (?, ?)", [
      sanitizedEmail,
      hashedPassword,
    ]);

    const token = generateToken(sanitizedEmail);
    return res.status(201).json({
      message: "Conta master criada com sucesso!",
      email: sanitizedEmail,
      token,
    });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ error: "Este email já está em uso." });
    }
    return res.status(500).json({ error: "Erro ao registrar a conta master." });
  }
};
