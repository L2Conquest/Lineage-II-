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
  const smtpUser =
    (process.env.SMTP_USER || process.env.LOCAL_SMTP_USER || "").trim();
  const fromAddress =
    (process.env.SMTP_FROM || process.env.LOCAL_SMTP_FROM || smtpUser || "").trim();
  const frontendUrl = (process.env.FRONTEND_URL || process.env.LOCAL_FRONTEND_URL || "https://l2aegis.org").trim();
  const normalizedFrontendUrl = frontendUrl.replace(/\/+$/, "");
  const backgroundUrl = `${normalizedFrontendUrl}/img/bgadencastle.webp`;
  const transport = getTransporter();
  const linksHtml = recoveryLinks
    .map(
      (item) =>
        `<tr>
          <td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.08);">
            <div style="font-size:14px;color:#e5e7eb;margin-bottom:6px;"><strong>Conta:</strong> ${item.login}</div>
            <a href="${item.url}" style="display:inline-block;background:#7060FF;color:#ffffff;text-decoration:none;padding:10px 16px;border-radius:8px;font-size:13px;font-weight:700;">
              Recuperar ${item.login}
            </a>
          </td>
        </tr>`
    )
    .join("");
  const linksText = recoveryLinks.map((item) => `- ${item.login}: ${item.url}`).join("\n");

  await transport.sendMail({
    from: `"L2 Aegis Support" <${fromAddress}>`,
    sender: smtpUser || fromAddress,
    replyTo: fromAddress,
    to,
    subject: "Recuperacao de senha - L2 Aegis",
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body style="margin:0;padding:0;background:#0f1115;color:#e2e8f0;font-family:Inter,Arial,sans-serif;">
        <div style="background-image:url('${backgroundUrl}');background-size:cover;background-position:center;padding:28px 16px;">
          <div style="max-width:700px;margin:0 auto;background:rgba(26,26,26,0.92);border:1px solid rgba(255,255,255,0.2);border-radius:14px;overflow:hidden;">
            <div style="padding:28px 20px;text-align:center;border-bottom:1px solid rgba(255,255,255,0.12);background:linear-gradient(180deg,rgba(112,96,255,0.25),rgba(26,26,26,0));">
              <h1 style="margin:0;color:#ffffff;font-size:30px;font-weight:800;letter-spacing:0.5px;">L2 Aegis</h1>
              <p style="margin:10px 0 0;color:#d1d5db;font-size:14px;">Recuperacao de senha da conta</p>
            </div>
            <div style="padding:24px;">
              <p style="margin:0 0 12px;color:#e5e7eb;">Recebemos uma solicitacao para recuperar as contas vinculadas a este e-mail.</p>
              <p style="margin:0 0 14px;color:#cbd5e1;">Selecione a conta que deseja recuperar:</p>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
                ${linksHtml}
              </table>
              <div style="margin-top:18px;padding:12px;background:rgba(17,24,39,0.85);border:1px solid rgba(255,255,255,0.14);border-radius:8px;color:#cbd5e1;font-size:13px;">
                Os links expiram em 24 horas. Se voce nao solicitou esta recuperacao, ignore este e-mail com seguranca.
              </div>
            </div>
            <div style="padding:14px;text-align:center;font-size:12px;color:#9ca3af;background:rgba(17,24,39,0.75);border-top:1px solid rgba(255,255,255,0.12);">
              L2 Aegis - E-mail automatico de seguranca
            </div>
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
