/**
 * Renders both contact emails to build/email-preview/ so the layout can be
 * checked in a browser without sending real mail.
 *
 *   yarn tsx server/email-templates/preview.ts
 */
import { mkdirSync, writeFileSync } from "fs";
import { join } from "path";
import { buildContactInquiryEmail } from "./contact-inquiry";
import { buildContactConfirmationEmail } from "./contact-confirmation";

const sample = {
  firstName: "sunjay",
  lastName: "kumar",
  email: "sunnythai786@gmail.com",
  phone: "0948877955",
  service: "visa",
  message:
    "Hello, I would like to apply for a one-year non-immigrant visa and need help with the paperwork. Could you tell me what documents are required and your fees?",
};

const outDir = join(process.cwd(), "build", "email-preview");
mkdirSync(outDir, { recursive: true });

const inquiry = buildContactInquiryEmail(sample);
const confirmation = buildContactConfirmationEmail(sample);

writeFileSync(join(outDir, "staff-inquiry.html"), inquiry.html);
writeFileSync(join(outDir, "customer-confirmation.html"), confirmation.html);

console.log(`Staff subject:        ${inquiry.subject}`);
console.log(`Confirmation subject: ${confirmation.subject}`);
console.log(`\nPreviews written to ${outDir}`);
