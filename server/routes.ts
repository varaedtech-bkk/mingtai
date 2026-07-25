import type {Express, Request, Response } from "express";

import { createServer, type Server } from "http";
import { body, validationResult } from 'express-validator';
import nodemailer from 'nodemailer';
import winston from "winston";
import 'dotenv/config'; // or require('dotenv').config();
import { buildContactInquiryEmail } from "./email-templates/contact-inquiry";

// Initialize logger
const logger = winston.createLogger({
  level: process.env.NODE_ENV === "production" ? "info" : "debug",
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [
    new winston.transports.File({ filename: "error.log", level: "error" }),
    new winston.transports.File({ filename: "combined.log" }),
    ...(process.env.NODE_ENV !== "production"
      ? [new winston.transports.Console()]
      : []),
  ],
});
export async function registerRoutes(app: Express): Promise<Server> {

  const smtpUser = process.env.SMTP_USER || process.env.THE_EMAIL;
  const smtpPass = process.env.SMTP_PASS || process.env.THE_PASSWORD;

  // Validate email configuration
  if (!smtpUser || !smtpPass) {
    logger.error("Email credentials not configured!");
    throw new Error("Email credentials not configured!");
  }

// Nodemailer setup
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user: smtpUser,
    pass: smtpPass,
  },
});

// Verify transporter
transporter.verify((error : any, success: any) => {
  if (error) {
    console.error(error);
  } else {
    console.log("Email transporter is ready");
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
    body("phone")
      .notEmpty()
      .trim()
      .withMessage("Phone number is required"),
    body("service").notEmpty().trim().withMessage("Choice is required"),
    body("message").notEmpty().trim().withMessage("Message is required"),
  ],
  async (req: Request, res: Response) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const {
        firstName,
        lastName,
        email,
        phone,
        service,
        message,
      } = req.body;

      const officialEmails = [
        "mingtai2020@gmail.com",
        "ceo@mingtai.org",
        "info@mingtai.org",
      ];

      const { subject, text, html } = buildContactInquiryEmail({
        firstName,
        lastName,
        email,
        phone,
        service,
        message,
      });

      // Gmail requires From to match the authenticated account
      await transporter.sendMail({
        from: {
          name: "Mingtai Contact Form",
          address: smtpUser,
        },
        replyTo: {
          name: `${firstName} ${lastName}`,
          address: email,
        },
        to: officialEmails,
        subject,
        text,
        html,
      });

      res.json({ status: "success", message: "Email sent successfully!" });
    } catch (err) {
      console.error("Error sending email:", err);
      res.status(500).json({
        status: "error",
        message: "Failed to send email. Please try again later.",
      });
    }
  }
);
  const httpServer = createServer(app);
  return httpServer;
}
