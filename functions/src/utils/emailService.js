const nodemailer = require("nodemailer");

let transporter = null;

function getTransporter() {
  if (transporter) return transporter;

  const user = (process.env.SMTP_USER || process.env.LOCAL_SMTP_USER || "").trim();
  const pass = (process.env.SMTP_PASSWORD || process.env.LOCAL_SMTP_PASSWORD || "").trim();
  const host = (process.env.SMTP_HOST || process.env.LOCAL_SMTP_HOST || "").trim();
  const port = Number(process.env.SMTP_PORT || process.env.LOCAL_SMTP_PORT || 587);
  const secure = String(process.env.SMTP_SECURE || process.env.LOCAL_SMTP_SECURE || "false") === "true";

  if (!user || !pass) {
    throw new Error("SMTP_USER/SMTP_PASSWORD não configurados.");
  }

  transporter = nodemailer.createTransport(
    host
      ? { host, port, secure, auth: { user, pass } }
      : { service: "gmail", auth: { user, pass } }
  );
  return transporter;
}

async function sendForgotPasswordEmail(to, recoveryLinks) {
  const fromAddress =
    (process.env.SMTP_FROM || process.env.LOCAL_SMTP_FROM || process.env.SMTP_USER || "").trim();
  const transport = getTransporter();
  const linksHtml = recoveryLinks
    .map(
      (item) =>
        `<li style="margin-bottom:8px;"><strong>${item.login}</strong>: <a href="${item.url}">${item.url}</a></li>`
    )
    .join("");
  const linksText = recoveryLinks.map((item) => `- ${item.login}: ${item.url}`).join("\n");

  await transport.sendMail({
    from: `"L2 Aegis" <${fromAddress}>`,
    to,
    subject: "Recuperacao de senha - L2 Aegis",
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body style="margin:0;padding:20px;background:#0f172a;color:#e2e8f0;font-family:Inter,Arial,sans-serif;">
        <div style="max-width:680px;margin:0 auto;background:#1f2937;border:1px solid #374151;border-radius:12px;overflow:hidden;">
          <div style="background:linear-gradient(135deg,#fbbf24,#f59e0b,#d97706);padding:28px 20px;text-align:center;">
            <h1 style="margin:0;color:#fff;font-size:28px;font-weight:700;">L2 Aegis</h1>
            <p style="margin:8px 0 0;color:#fff;font-size:14px;">Recuperacao de senha</p>
          </div>
          <div style="padding:24px;">
            <p style="margin:0 0 12px;">Recebemos uma solicitacao para recuperar as contas vinculadas a este e-mail.</p>
            <p style="margin:0 0 12px;">Escolha a conta que deseja recuperar:</p>
            <ul style="padding-left:18px;line-height:1.8;">${linksHtml}</ul>
            <div style="margin-top:16px;padding:12px;background:#111827;border:1px solid #374151;border-radius:8px;color:#cbd5e1;">
              Os links expiram em 24 horas. Se voce nao solicitou esta recuperacao, ignore este e-mail.
            </div>
          </div>
          <div style="padding:16px;text-align:center;font-size:12px;color:#94a3b8;background:#111827;">
            L2 Aegis - E-mail automatico de seguranca
          </div>
        </div>
      </body>
      </html>
    `,
    text: `Recuperacao de senha - L2 Aegis\n\nEscolha a conta:\n${linksText}\n\nOs links expiram em 24 horas.`,
  });
}

module.exports = {
  sendForgotPasswordEmail,
};
