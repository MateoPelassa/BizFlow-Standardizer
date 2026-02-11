import nodemailer from "nodemailer";
import { env } from "../config/env.js";

const transporter = nodemailer.createTransport({
  host: env.smtpHost,
  port: env.smtpPort,
  secure: false,
  auth: {
    user: env.smtpUser,
    pass: env.smtpPass
  }
});

export class NotificationService {
  async sendTriggerEmail(to: string, subject: string, body: string) {
    return transporter.sendMail({
      from: '"BizFlow Standardizer" <noreply@bizflow.local>',
      to,
      subject,
      text: body
    });
  }
}
