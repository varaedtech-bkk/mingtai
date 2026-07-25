import {
  BRAND,
  escapeHtml,
  formatService,
  type ContactInquiryData,
} from "./contact-inquiry";

const COMPANY = {
  name: "Mingtai Group",
  email: "info@mingtai.org",
  phone: "+66 (0) 2-245-5634",
  website: "https://mingtai.org",
};

export function buildContactConfirmationEmail(data: ContactInquiryData) {
  const { firstName, lastName, email, phone, service, message } = data;

  const fullName = `${firstName} ${lastName}`.trim();
  const serviceLabel = formatService(service);

  const safe = {
    firstName: escapeHtml(firstName || "there"),
    email: escapeHtml(email),
    phone: escapeHtml(phone),
    service: escapeHtml(serviceLabel),
    message: escapeHtml(message).replace(/\n/g, "<br />"),
  };

  const subject = "We've received your inquiry — Mingtai Group";

  const text = [
    `Dear ${fullName || "Customer"},`,
    "",
    "Thank you for contacting Mingtai Group. We have received your inquiry and our team will get back to you as soon as possible, usually within one business day.",
    "",
    "What you sent us",
    "----------------",
    `Service: ${serviceLabel}`,
    `Phone:   ${phone}`,
    `Email:   ${email}`,
    "",
    "Your message:",
    message,
    "",
    "If you need to add anything, simply reply to this email.",
    "",
    "Best regards,",
    COMPANY.name,
    `${COMPANY.email} | ${COMPANY.phone}`,
    COMPANY.website,
  ].join("\n");

  const preheader = `We'll get back to you within one business day about your ${serviceLabel} inquiry.`;

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta http-equiv="X-UA-Compatible" content="IE=edge" />
  <title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;padding:0;background-color:${BRAND.page};font-family:${BRAND.sans};">
  <div style="display:none;max-height:0;overflow:hidden;mso-hide:all;font-size:1px;line-height:1px;color:${BRAND.page};">
    ${escapeHtml(preheader)}&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;
  </div>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:${BRAND.page};padding:28px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background-color:#ffffff;border:1px solid ${BRAND.border};border-radius:6px;overflow:hidden;">

          <tr>
            <td style="background-color:${BRAND.blue};padding:20px 32px;font-family:${BRAND.sans};font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:${BRAND.gold};font-weight:700;">
              Mingtai Group
            </td>
          </tr>
          <tr><td style="height:3px;background-color:${BRAND.gold};line-height:3px;font-size:0;">&nbsp;</td></tr>

          <tr>
            <td style="padding:32px 32px 0;">
              <h1 style="margin:0 0 16px;font-family:${BRAND.sans};font-size:23px;line-height:1.3;color:${BRAND.dark};font-weight:700;">
                Thank you for reaching out
              </h1>
              <p style="margin:0 0 14px;font-family:${BRAND.sans};font-size:15px;line-height:1.7;color:${BRAND.text};">
                Dear ${safe.firstName},
              </p>
              <p style="margin:0;font-family:${BRAND.sans};font-size:15px;line-height:1.7;color:${BRAND.text};">
                Thank you for contacting <strong>Mingtai Group</strong>. We have received your
                inquiry and a member of our team will get back to you as soon as possible —
                usually within one business day.
              </p>
            </td>
          </tr>

          <tr>
            <td style="padding:28px 32px 0;">
              <p style="margin:0 0 10px;font-family:${BRAND.sans};font-size:12px;letter-spacing:1px;text-transform:uppercase;color:${BRAND.label};font-weight:700;">
                What you sent us
              </p>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid ${BRAND.border};border-radius:5px;">
                <tr>
                  <td style="padding:16px 18px;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                      ${row("Service", `<span style="display:inline-block;background-color:#eaf1fa;color:${BRAND.blue};font-size:12px;font-weight:700;padding:4px 11px;border-radius:20px;">${safe.service}</span>`)}
                      ${row("Phone", safe.phone)}
                      ${row("Email", safe.email, true)}
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <tr>
            <td style="padding:20px 32px 0;">
              <p style="margin:0 0 8px;font-family:${BRAND.sans};font-size:12px;letter-spacing:1px;text-transform:uppercase;color:${BRAND.label};font-weight:700;">
                Your message
              </p>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="padding:16px 18px;background-color:#f8fafc;border-left:3px solid ${BRAND.gold};border-radius:0 4px 4px 0;font-family:${BRAND.sans};font-size:15px;line-height:1.65;color:${BRAND.text};">
                    ${safe.message}
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <tr>
            <td style="padding:24px 32px 32px;font-family:${BRAND.sans};font-size:14px;line-height:1.7;color:#475569;">
              Need to add something? Just reply to this email and it will reach our team directly.
            </td>
          </tr>

          <tr>
            <td style="background-color:${BRAND.dark};padding:22px 32px;font-family:${BRAND.sans};font-size:13px;line-height:1.7;color:#94a3b8;">
              <p style="margin:0 0 6px;color:${BRAND.gold};font-weight:700;letter-spacing:1px;text-transform:uppercase;font-size:11px;">
                ${escapeHtml(COMPANY.name)}
              </p>
              <p style="margin:0;">
                <a href="mailto:${escapeHtml(COMPANY.email)}" style="color:#cbd5e1;text-decoration:none;">${escapeHtml(COMPANY.email)}</a>
                &nbsp;&bull;&nbsp; ${escapeHtml(COMPANY.phone)}
                &nbsp;&bull;&nbsp; <a href="${escapeHtml(COMPANY.website)}" style="color:#cbd5e1;text-decoration:none;">${escapeHtml(COMPANY.website.replace(/^https?:\/\//, ""))}</a>
              </p>
            </td>
          </tr>

        </table>
        <p style="max-width:600px;margin:14px auto 0;font-family:${BRAND.sans};font-size:11px;line-height:1.6;color:#94a3b8;text-align:center;">
          Automated confirmation of the inquiry you submitted on the Mingtai Group website.
        </p>
      </td>
    </tr>
  </table>
</body>
</html>`;

  return { subject, text, html };
}

function row(label: string, value: string, isLast = false): string {
  const pad = isLast ? "0" : "10px";
  return `
                      <tr>
                        <td width="80" valign="top" style="padding:0 0 ${pad};font-family:${BRAND.sans};font-size:13px;color:${BRAND.label};">
                          ${label}
                        </td>
                        <td valign="top" style="padding:0 0 ${pad};font-family:${BRAND.sans};font-size:14px;color:${BRAND.dark};">
                          ${value}
                        </td>
                      </tr>`;
}
