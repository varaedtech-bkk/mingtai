export type ContactInquiryData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  service: string;
  message: string;
};

export const SERVICE_LABELS: Record<string, string> = {
  visa: "Visa Service",
  legal: "Legal & Regulation",
  banking: "Banking Service",
  property: "Property Sale/Rent",
  business: "Business Setup",
  car: "Car Service",
  paperwork: "Paperwork Assistance",
  digital: "Digital Media",
};

export const BRAND = {
  blue: "#174B8C",
  dark: "#0D1F33",
  gold: "#F5B820",
  page: "#f1f4f9",
  border: "#e3e8ef",
  label: "#6b7a90",
  text: "#1f2937",
  sans: "-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,Helvetica,sans-serif",
};

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function formatService(service: string): string {
  return SERVICE_LABELS[service] ?? service;
}

export function formatSubmittedAt(): string {
  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Bangkok",
  }).format(new Date());
}

export function buildContactInquiryEmail(data: ContactInquiryData) {
  const { firstName, lastName, email, phone, service, message } = data;

  const fullName = `${firstName} ${lastName}`.trim();
  const serviceLabel = formatService(service);
  const submittedAt = formatSubmittedAt();

  const safe = {
    fullName: escapeHtml(fullName || "Website visitor"),
    firstName: escapeHtml(firstName || "them"),
    email: escapeHtml(email),
    phone: escapeHtml(phone),
    service: escapeHtml(serviceLabel),
    message: escapeHtml(message).replace(/\n/g, "<br />"),
  };

  const subject = `${serviceLabel} inquiry — ${fullName || email}`;

  const text = [
    `New website inquiry — ${serviceLabel}`,
    "",
    `Name:    ${fullName}`,
    `Email:   ${email}`,
    `Phone:   ${phone}`,
    `Service: ${serviceLabel}`,
    `Sent:    ${submittedAt} (ICT)`,
    "",
    "Message",
    "-------",
    message,
    "",
    "Reply directly to this email to respond to the sender.",
  ].join("\n");

  const preheader = `${fullName} · ${phone} · ${email}`;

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
            <td style="background-color:${BRAND.blue};padding:20px 32px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="font-family:${BRAND.sans};font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:${BRAND.gold};font-weight:700;">
                    Mingtai Group
                  </td>
                  <td align="right" style="font-family:${BRAND.sans};font-size:11px;color:#a9c0dc;">
                    ${escapeHtml(submittedAt)} ICT
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr><td style="height:3px;background-color:${BRAND.gold};line-height:3px;font-size:0;">&nbsp;</td></tr>

          <tr>
            <td style="padding:32px 32px 8px;">
              <p style="margin:0 0 6px;font-family:${BRAND.sans};font-size:12px;letter-spacing:1px;text-transform:uppercase;color:${BRAND.label};font-weight:700;">
                New website inquiry
              </p>
              <h1 style="margin:0 0 14px;font-family:${BRAND.sans};font-size:24px;line-height:1.25;color:${BRAND.dark};font-weight:700;">
                ${safe.fullName}
              </h1>
              <span style="display:inline-block;background-color:#eaf1fa;color:${BRAND.blue};font-family:${BRAND.sans};font-size:12px;font-weight:700;padding:5px 12px;border-radius:20px;">
                ${safe.service}
              </span>
            </td>
          </tr>

          <tr>
            <td style="padding:24px 32px 0;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                ${row("Email", `<a href="mailto:${safe.email}" style="color:${BRAND.blue};text-decoration:none;font-weight:600;">${safe.email}</a>`)}
                ${row("Phone", `<a href="tel:${safe.phone.replace(/[^\d+]/g, "")}" style="color:${BRAND.blue};text-decoration:none;font-weight:600;">${safe.phone}</a>`, true)}
              </table>
            </td>
          </tr>

          <tr>
            <td style="padding:24px 32px 0;">
              <p style="margin:0 0 8px;font-family:${BRAND.sans};font-size:12px;letter-spacing:1px;text-transform:uppercase;color:${BRAND.label};font-weight:700;">
                Message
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
            <td style="padding:28px 32px 32px;">
              <a href="mailto:${safe.email}?subject=${encodeURIComponent(`Re: Your ${serviceLabel} inquiry — Mingtai Group`)}"
                 style="display:inline-block;background-color:${BRAND.blue};color:#ffffff;font-family:${BRAND.sans};font-size:14px;font-weight:700;text-decoration:none;padding:13px 26px;border-radius:5px;">
                Reply to ${safe.firstName}
              </a>
            </td>
          </tr>

          <tr>
            <td style="background-color:#f8fafc;border-top:1px solid ${BRAND.border};padding:16px 32px;font-family:${BRAND.sans};font-size:12px;line-height:1.6;color:${BRAND.label};">
              Sent automatically from the Mingtai Group website contact form.
              Replying to this email goes straight to the sender.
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

function row(label: string, value: string, isLast = false): string {
  return `
                <tr>
                  <td width="80" valign="top" style="padding:0 0 ${isLast ? "0" : "12px"};font-family:${BRAND.sans};font-size:13px;color:${BRAND.label};">
                    ${label}
                  </td>
                  <td valign="top" style="padding:0 0 ${isLast ? "0" : "12px"};font-family:${BRAND.sans};font-size:14px;color:${BRAND.dark};">
                    ${value}
                  </td>
                </tr>`;
}
