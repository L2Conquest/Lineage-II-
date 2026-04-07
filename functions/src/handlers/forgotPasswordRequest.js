const crypto = require("crypto");
const initializeConnection = require("../db/connection");
const { validateEmail, sanitizeString } = require("../utils/validation");
const { ensureAccountsTable } = require("../db/ensureAuthTables");
const { sendForgotPasswordEmail } = require("../utils/emailService");

module.exports = async function forgotPasswordRequest(req, res) {
  const { email } = req.body || {};
  const sanitizedEmail = sanitizeString(email);
  const emailValidation = validateEmail(sanitizedEmail);
  if (!emailValidation.valid) {
    return res.status(400).json({ error: emailValidation.error });
  }

  try {
    const db = initializeConnection();
    await ensureAccountsTable(db);

    const [rows] = await db.execute(
      "SELECT login FROM accounts WHERE l2email = ? ORDER BY login ASC",
      [sanitizedEmail]
    );

    if (rows.length > 0) {
      const token = crypto.randomBytes(32).toString("hex");
      const expiresAt = new Date(Date.now() + 24 * 3600000);
      const clientIp =
        req.headers["x-forwarded-for"]?.split(",")[0]?.trim() ||
        req.headers["x-real-ip"] ||
        req.connection?.remoteAddress ||
        "unknown";

      await db.execute(
        `UPDATE accounts
         SET reset_token = ?, reset_token_expires = ?, reset_requested_at = NOW(), reset_requested_ip = ?
         WHERE l2email = ?`,
        [token, expiresAt, clientIp, sanitizedEmail]
      );

      const frontendUrl = (process.env.FRONTEND_URL || process.env.LOCAL_FRONTEND_URL || "").trim();
      const baseUrl = frontendUrl || "https://l2aegis.web.app";
      const recoveryLinks = rows.map((row) => ({
        login: row.login,
        url: `${baseUrl}/?resetToken=${encodeURIComponent(token)}&login=${encodeURIComponent(
          row.login
        )}#account`,
      }));
      try {
        await sendForgotPasswordEmail(sanitizedEmail, recoveryLinks);
      } catch (emailErr) {
        // Mesma resposta HTTP que quando não há conta: evita enumeração de e-mails.
        // Erros de SMTP (ex.: Gmail 535 EAUTH) aparecem nos logs da função.
        console.error("[forgotPasswordRequest] falha ao enviar e-mail", {
          message: emailErr?.message,
          code: emailErr?.code,
          responseCode: emailErr?.responseCode,
          command: emailErr?.command,
        });
      }
    }

    return res.json({
      message: "Se o email existir, um link de recuperação foi enviado.",
    });
  } catch (error) {
    console.error("[forgotPasswordRequest]", {
      message: error?.message,
      code: error?.code,
      errno: error?.errno,
      sqlState: error?.sqlState,
      sqlMessage: error?.sqlMessage,
      responseCode: error?.responseCode,
      command: error?.command,
    });
    return res.status(500).json({ error: "Erro ao processar recuperação de senha." });
  }
};
