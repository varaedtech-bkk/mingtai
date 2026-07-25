export type ContactInquiryData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  service: string;
  message: string;
};

const SERVICE_LABELS: Record<string, string> = {
  visa: "Visa Service",
  legal: "Legal & Regulation",
  banking: "Banking Service",
  property: "Property Sale/Rent",
  business: "Business Setup",
  car: "Car Service",
  paperwork: "Paperwork Assistance",
  digital: "Digital Media",
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatService(service: string): string {
  return SERVICE_LABELS[service] ?? service;
}

function formatSubmittedAt(): string {
  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Bangkok",
  }).format(new Date());
}

export function buildContactInquiryEmail(data: ContactInquiryData) {
  const {
    firstName,
    lastName,
    email,
    phone,
    service,
    message,
  } = data;

  const fullName = `${firstName} ${lastName}`.trim();
  const serviceLabel = formatService(service);
  const submittedAt = formatSubmittedAt();

  const safe = {
    fullName: escapeHtml(fullName),
    firstName: escapeHtml(firstName),
    lastName: escapeHtml(lastName),
    email: escapeHtml(email),
    phone: escapeHtml(phone),
    service: escapeHtml(serviceLabel),
    message: escapeHtml(message).replace(/\n/g, "<br />"),
  };

  const subject = `New Inquiry: ${serviceLabel}`;

  const text = [
    "MINGTAI GROUP — New Website Inquiry",
    "====================================",
    "",
    `Submitted: ${submittedAt} (ICT)`,
    "",
    `Name:    ${fullName}`,
    `Email:   ${email}`,
    `Phone:   ${phone}`,
    `Service: ${serviceLabel}`,
    "",
    "Message",
    "-------",
    message,
    "",
    "------------------------------------",
    "Reply directly to this email to contact the sender.",
  ].join("\n");

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta http-equiv="X-UA-Compatible" content="IE=edge" />
  <title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;padding:0;background-color:#eef2f7;font-family:Georgia,'Times New Roman',serif;-webkit-font-smoothing:antialiased;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#eef2f7;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background-color:#ffffff;border-radius:4px;overflow:hidden;box-shadow:0 2px 12px rgba(13,31,51,0.08);">

          <!-- Header -->
          <tr>
            <td style="background-color:#174B8C;padding:28px 36px;border-bottom:3px solid #F5B820;">
              <p style="margin:0 0 4px;font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#F5B820;font-weight:700;">
                Mingtai Group
              </p>
              <h1 style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:22px;line-height:1.3;color:#ffffff;font-weight:700;">
                New Website Inquiry
              </h1>
              <p style="margin:8px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:13px;color:#b8c9de;">
                Submitted ${escapeHtml(submittedAt)} (ICT)
              </p>
            </td>
          </tr>

          <!-- Intro -->
          <tr>
            <td style="padding:28px 36px 8px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:#334155;">
              A new inquiry has been submitted through the Mingtai website contact form.
            </td>
          </tr>

          <!-- Details -->
          <tr>
            <td style="padding:16px 36px 8px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid #e2e8f0;border-radius:4px;overflow:hidden;">
                <tr>
                  <td colspan="2" style="background-color:#f8fafc;padding:12px 18px;border-bottom:1px solid #e2e8f0;font-family:Arial,Helvetica,sans-serif;font-size:12px;letter-spacing:1px;text-transform:uppercase;color:#64748b;font-weight:700;">
                    Contact Details
                  </td>
                </tr>
                ${row("Full Name", safe.fullName)}
                ${row("Email", `<a href="mailto:${safe.email}" style="color:#174B8C;text-decoration:none;">${safe.email}</a>`)}
                ${row("Phone", `<a href="tel:${safe.phone}" style="color:#174B8C;text-decoration:none;">${safe.phone}</a>`)}
                ${row("Service", `<span style="display:inline-block;background-color:#174B8C;color:#ffffff;font-size:12px;font-weight:700;padding:4px 10px;border-radius:3px;">${safe.service}</span>`, true)}
              </table>
            </td>
          </tr>

          <!-- Message -->
          <tr>
            <td style="padding:16px 36px 28px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid #e2e8f0;border-radius:4px;overflow:hidden;">
                <tr>
                  <td style="background-color:#f8fafc;padding:12px 18px;border-bottom:1px solid #e2e8f0;font-family:Arial,Helvetica,sans-serif;font-size:12px;letter-spacing:1px;text-transform:uppercase;color:#64748b;font-weight:700;">
                    Message
                  </td>
                </tr>
                <tr>
                  <td style="padding:18px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.7;color:#1e293b;background-color:#ffffff;">
                    ${safe.message}
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- CTA -->
          <tr>
            <td style="padding:0 36px 32px;" align="center">
              <a href="mailto:${safe.email}?subject=${encodeURIComponent(`Re: Your inquiry — ${serviceLabel}`)}"
                 style="display:inline-block;background-color:#174B8C;color:#ffffff;font-family:Arial,Helvetica,sans-serif;font-size:14px;font-weight:700;text-decoration:none;padding:12px 28px;border-radius:4px;border-bottom:3px solid #F5B820;">
                Reply to ${safe.firstName}
              </a>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color:#0D1F33;padding:20px 36px;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.6;color:#94a3b8;text-align:center;">
              <p style="margin:0 0 4px;color:#F5B820;font-weight:700;letter-spacing:1px;text-transform:uppercase;font-size:11px;">
                Mingtai Group
              </p>
              <p style="margin:0;">
                This notification was sent automatically from the website contact form.<br />
                You can also reply directly to this email to reach the sender.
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

function row(label: string, value: string, isLast = false): string {
  const border = isLast ? "" : "border-bottom:1px solid #e2e8f0;";
  return `
                <tr>
                  <td width="130" valign="top" style="padding:14px 18px;${border}font-family:Arial,Helvetica,sans-serif;font-size:13px;color:#64748b;font-weight:600;background-color:#ffffff;white-space:nowrap;">
                    ${label}
                  </td>
                  <td valign="top" style="padding:14px 18px;${border}font-family:Arial,Helvetica,sans-serif;font-size:14px;color:#0f172a;background-color:#ffffff;">
                    ${value}
                  </td>
                </tr>`;
}
