/**
 * Email content builder for the Santander Custodia landing page contact form only.
 * Keeps template logic separate from other email flows.
 */

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildLandingContactEmail({ name, email, phone, company, message }) {
  const siteName = process.env.WebName || 'Santander Custodia';
  const submittedAt = new Date().toUTCString();

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safePhone = escapeHtml(phone);
  const safeCompany = company ? escapeHtml(company) : '';
  const safeMessage = escapeHtml(message);
  const safeSiteName = escapeHtml(siteName);
  const safeSubmittedAt = escapeHtml(submittedAt);

  const subject = `${siteName} Landing contact — ${name}`;

  const textLines = [
    `New contact form submission from the ${siteName} landing page`,
    '',
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone}`,
  ];

  if (company) {
    textLines.push(`Company: ${company}`);
  }

  textLines.push('', 'Message:', message, '', `Submitted at: ${submittedAt}`);

  const text = textLines.join('\n');

  const companyRow = company
    ? `<tr>
          <td style="padding: 12px 16px; color: #6b7280; font-size: 14px; border-bottom: 1px solid #f3f4f6; width: 120px; vertical-align: top;">Company</td>
          <td style="padding: 12px 16px; color: #111827; font-size: 14px; border-bottom: 1px solid #f3f4f6; vertical-align: top;">${safeCompany}</td>
        </tr>`
    : '';

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${safeSiteName} — Landing contact</title>
</head>
<body style="margin: 0; padding: 0; background-color: #f3f4f6; font-family: Inter, Arial, Helvetica, sans-serif; color: #111827; line-height: 1.6;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #f3f4f6; padding: 32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width: 620px; background-color: #ffffff; border-radius: 20px; overflow: hidden; box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08);">
          <tr>
            <td style="background-color: #d50000; padding: 28px 32px;">
              <div style="font-size: 13px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: rgba(255,255,255,0.85); margin-bottom: 8px;">
                Landing page contact
              </div>
              <div style="font-size: 28px; font-weight: 800; color: #ffffff; line-height: 1.2;">
                ${safeSiteName}
              </div>
            </td>
          </tr>
          <tr>
            <td style="padding: 32px;">
              <p style="margin: 0 0 24px; font-size: 16px; color: #4b5563;">
                A visitor submitted the contact form on your landing page. Review the details below and follow up when ready.
              </p>

              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border: 1px solid #e5e7eb; border-radius: 14px; overflow: hidden; margin-bottom: 24px;">
                <tr>
                  <td style="padding: 12px 16px; color: #6b7280; font-size: 14px; border-bottom: 1px solid #f3f4f6; width: 120px; vertical-align: top;">Name</td>
                  <td style="padding: 12px 16px; color: #111827; font-size: 14px; font-weight: 700; border-bottom: 1px solid #f3f4f6; vertical-align: top;">${safeName}</td>
                </tr>
                <tr>
                  <td style="padding: 12px 16px; color: #6b7280; font-size: 14px; border-bottom: 1px solid #f3f4f6; vertical-align: top;">Email</td>
                  <td style="padding: 12px 16px; color: #111827; font-size: 14px; border-bottom: 1px solid #f3f4f6; vertical-align: top;">
                    <a href="mailto:${safeEmail}" style="color: #d50000; text-decoration: none;">${safeEmail}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 12px 16px; color: #6b7280; font-size: 14px; border-bottom: 1px solid #f3f4f6; vertical-align: top;">Phone</td>
                  <td style="padding: 12px 16px; color: #111827; font-size: 14px; border-bottom: 1px solid #f3f4f6; vertical-align: top;">
                    <a href="tel:${safePhone}" style="color: #111827; text-decoration: none;">${safePhone}</a>
                  </td>
                </tr>
                ${companyRow}
              </table>

              <div style="background-color: #f9fafb; border: 1px solid #e5e7eb; border-radius: 14px; padding: 20px; margin-bottom: 24px;">
                <div style="font-size: 13px; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; color: #374151; margin-bottom: 10px;">
                  Message
                </div>
                <div style="font-size: 15px; color: #111827; white-space: pre-wrap; word-break: break-word;">${safeMessage}</div>
              </div>

              <table role="presentation" cellspacing="0" cellpadding="0">
                <tr>
                  <td style="border-radius: 10px; background-color: #d50000;">
                    <a href="mailto:${safeEmail}?subject=${encodeURIComponent(`Re: ${siteName} custody inquiry`)}"
                       style="display: inline-block; padding: 12px 20px; font-size: 14px; font-weight: 600; color: #ffffff; text-decoration: none;">
                      Reply to ${safeName}
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding: 20px 32px 28px; border-top: 1px solid #f3f4f6; background-color: #fafafa;">
              <p style="margin: 0; font-size: 13px; color: #9ca3af;">
                Submitted at ${safeSubmittedAt}
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  return { subject, text, html };
}

module.exports = { buildLandingContactEmail };
