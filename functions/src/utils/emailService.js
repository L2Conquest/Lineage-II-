const nodemailer = require("nodemailer");

let transporter = null;

function resetTransporter() {
  transporter = null;
}

function getTransporter() {
  if (transporter) return transporter;

  const user = (process.env.SMTP_USER || process.env.LOCAL_SMTP_USER || "").trim();
  const pass = (process.env.SMTP_PASSWORD || process.env.LOCAL_SMTP_PASSWORD || "").trim();
  const hostEnv = (process.env.SMTP_HOST || process.env.LOCAL_SMTP_HOST || "").trim();
  const portEnv = process.env.SMTP_PORT || process.env.LOCAL_SMTP_PORT || "";
  const secureFlag =
    String(process.env.SMTP_SECURE || process.env.LOCAL_SMTP_SECURE || "false") === "true";

  if (!user || !pass) {
    throw new Error("SMTP_USER/SMTP_PASSWORD não configurados.");
  }

  const host = hostEnv || "smtp.gmail.com";
  let port = hostEnv ? (secureFlag ? 465 : 587) : 587;
  if (portEnv) {
    const n = Number(portEnv);
    if (Number.isFinite(n) && n > 0) port = n;
  }
  const secure = hostEnv ? secureFlag : false;

  transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
    connectionTimeout: 20_000,
    greetingTimeout: 20_000,
    socketTimeout: 25_000,
    tls: { minVersion: "TLSv1.2" },
  });
  return transporter;
}

async function sendForgotPasswordEmail(to, recoveryLinks) {
  const smtpUser =
    (process.env.SMTP_USER || process.env.LOCAL_SMTP_USER || "").trim();
  const hostEnv = (process.env.SMTP_HOST || process.env.LOCAL_SMTP_HOST || "").trim();
  const isGmailHost = !hostEnv || hostEnv.toLowerCase() === "smtp.gmail.com";

  let fromAddress = (
    process.env.SMTP_FROM ||
    process.env.LOCAL_SMTP_FROM ||
    smtpUser ||
    ""
  ).trim();

  // Gmail só envia como a conta autenticada ou aliases cadastrados em "Enviar e-mail como".
  // From arbitrário (ex.: outro domínio) falha ou some na caixa de entrada.
  if (isGmailHost && smtpUser && fromAddress.toLowerCase() !== smtpUser.toLowerCase()) {
    console.warn(
      "[email] SMTP_FROM difere de SMTP_USER no Gmail; usando SMTP_USER como remetente."
    );
    fromAddress = smtpUser;
  }

  if (!fromAddress) {
    throw new Error("Defina SMTP_FROM ou SMTP_USER para o remetente do e-mail.");
  }
  const frontendUrl = (process.env.FRONTEND_URL || process.env.LOCAL_FRONTEND_URL || "https://l2aegis.org").trim();
  const normalizedFrontendUrl = frontendUrl.replace(/\/+$/, "");
  const backgroundUrl = `${normalizedFrontendUrl}/img/bgadencastle.webp`;
  const transport = getTransporter();
  const linksHtml = recoveryLinks
    .map(
      (item) =>
        `<tr>
          <td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.08);">
            <div style="font-size:14px;color:#e5e7eb;margin-bottom:6px;"><strong>Account:</strong> ${item.login}</div>
            <a href="${item.url}" style="display:inline-block;background:#7060FF;color:#ffffff;text-decoration:none;padding:10px 16px;border-radius:8px;font-size:13px;font-weight:700;">
              Recover ${item.login}
            </a>
          </td>
        </tr>`
    )
    .join("");
  const linksText = recoveryLinks.map((item) => `- ${item.login}: ${item.url}`).join("\n");

  try {
    await transport.sendMail({
      from: `"L2 Aegis Support" <${fromAddress}>`,
      sender: smtpUser || fromAddress,
      replyTo: fromAddress,
      to,
      subject: "Password Recovery - L2 Aegis",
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
              <p style="margin:10px 0 0;color:#d1d5db;font-size:14px;">Account password recovery</p>
            </div>
            <div style="padding:24px;">
              <p style="margin:0 0 12px;color:#e5e7eb;">We received a request to recover the accounts linked to this email address.</p>
              <p style="margin:0 0 14px;color:#cbd5e1;">Select the account you want to recover:</p>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
                ${linksHtml}
              </table>
              <div style="margin-top:18px;padding:12px;background:rgba(17,24,39,0.85);border:1px solid rgba(255,255,255,0.14);border-radius:8px;color:#cbd5e1;font-size:13px;">
                These links expire in 24 hours. If you did not request this recovery, you can safely ignore this email.
              </div>
            </div>
            <div style="padding:14px;text-align:center;font-size:12px;color:#9ca3af;background:rgba(17,24,39,0.75);border-top:1px solid rgba(255,255,255,0.12);">
              L2 Aegis - Automated security email
            </div>
          </div>
        </div>
      </body>
      </html>
    `,
      text: `Password recovery - L2 Aegis\n\nChoose your account:\n${linksText}\n\nThese links expire in 24 hours.`,
    });
  } catch (err) {
    resetTransporter();
    throw err;
  }
}

module.exports = {
  sendForgotPasswordEmail,
};
