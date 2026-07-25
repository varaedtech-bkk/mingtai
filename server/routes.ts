import type { Express, Request, Response } from "express";

import { createServer, type Server } from "http";
import { body, validationResult } from "express-validator";
import nodemailer from "nodemailer";
import winston from "winston";
import "dotenv/config";
import { buildContactInquiryEmail } from "./email-templates/contact-inquiry";
import { buildContactConfirmationEmail } from "./email-templates/contact-confirmation";

const logger = winston.createLogger({
  level: process.env.NODE_ENV === "production" ? "info" : "debug",
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json(),
  ),
  transports: [
    new winston.transports.File({ filename: "error.log", level: "error" }),
    new winston.transports.File({ filename: "combined.log" }),
    ...(process.env.NODE_ENV !== "production"
      ? [new winston.transports.Console()]
      : []),
  ],
});

/**
 * SMTP_FROM may be:
 * - "Mingtai"
 * - "Mingtai <ceo@mingtai.org>"
 * - ceo@mingtai.org
 */
function resolveFrom(
  smtpFrom: string | undefined,
  smtpUser: string,
): { name: string; address: string } {
  const fallbackName = "Mingtai";
  if (!smtpFrom?.trim()) {
    return { name: fallbackName, address: smtpUser };
  }

  const value = smtpFrom.trim();
  const angled = value.match(/^(?:"?([^"<]*)"?\s*)?<([^>]+)>$/);
  if (angled) {
    const name = (angled[1] || fallbackName).trim() || fallbackName;
    return { name, address: angled[2].trim() || smtpUser };
  }

  if (value.includes("@")) {
    return { name: fallbackName, address: value };
  }

  return { name: value, address: smtpUser };
}

export async function registerRoutes(app: Express): Promise<Server> {
  const smtpUser = process.env.SMTP_USER || process.env.THE_EMAIL;
  const smtpPass = process.env.SMTP_PASS || process.env.THE_PASSWORD;
  const from = resolveFrom(process.env.SMTP_FROM, smtpUser || "");

  if (!smtpUser || !smtpPass) {
    logger.error("Email credentials not configured!");
    throw new Error("Email credentials not configured!");
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  transporter.verify((error) => {
    if (error) {
      console.error(error);
    } else {
      console.log(
        `Email transporter is ready (From: "${from.name}" <${from.address}>)`,
      );
    }
  });

  app.post(
    "/api/contact",
    [
      body("firstName").notEmpty().trim().withMessage("First name is required"),
      body("lastName").notEmpty().trim().withMessage("Last name is required"),
      body("email")
        .isEmail()
        .normalizeEmail()
        .withMessage("Valid email is required"),
      body("phone").notEmpty().trim().withMessage("Phone number is required"),
      body("service").notEmpty().trim().withMessage("Choice is required"),
      body("message").notEmpty().trim().withMessage("Message is required"),
    ],
    async (req: Request, res: Response) => {
      try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
          return res.status(400).json({ errors: errors.array() });
        }

        const { firstName, lastName, email, phone, service, message } =
          req.body;

        const officialEmails = [
          "mingtai2020@gmail.com",
          "ceo@mingtai.org",
          "info@mingtai.org",
        ];

        const inquiry = buildContactInquiryEmail({
          firstName,
          lastName,
          email,
          phone,
          service,
          message,
        });

        const confirmation = buildContactConfirmationEmail({
          firstName,
          lastName,
          email,
          phone,
          service,
          message,
        });

        // Staff notification. Subject + preheader carry the sender's name, since Gmail
        // labels the From column "me" whenever the sending account is also a recipient.
        await transporter.sendMail({
          from,
          replyTo: {
            name: `${firstName} ${lastName}`,
            address: email,
          },
          to: officialEmails,
          subject: inquiry.subject,
          text: inquiry.text,
          html: inquiry.html,
        });

        // Customer acknowledgement — branded as Mingtai
        try {
          const confirmInfo = await transporter.sendMail({
            from,
            replyTo: "info@mingtai.org",
            to: email,
            subject: confirmation.subject,
            text: confirmation.text,
            html: confirmation.html,
          });
          console.log(
            `Confirmation email sent to ${email} (id: ${confirmInfo.messageId})`,
          );
        } catch (confirmationErr) {
          console.error("Failed to send confirmation email:", confirmationErr);
          logger.error("Failed to send confirmation email", {
            to: email,
            error: confirmationErr,
          });
        }

        res.json({ status: "success", message: "Email sent successfully!" });
      } catch (err) {
        console.error("Error sending email:", err);
        res.status(500).json({
          status: "error",
          message: "Failed to send email. Please try again later.",
        });
      }
    },
  );

  const httpServer = createServer(app);
  return httpServer;
}
