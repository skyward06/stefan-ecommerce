import nodemailer from "nodemailer";
import { appConfig } from "utils/config";
import { emailTemplates, TemplateNames } from "./templates";

const port = Number(appConfig.email.port!);

const transporter = nodemailer.createTransport({
  host: appConfig.email.host!,
  port: port,
  secure: port === 465, // true for 465, false for other ports
  from: appConfig.email.from!,
  auth: {
    user: appConfig.email.auth.user!,
    pass: appConfig.email.auth.pass!
  },
  // Additional TLS options for port 587
  ...(port === 587 && {
    requireTLS: true,
    tls: {
      ciphers: "SSLv3",
      rejectUnauthorized: false
    }
  })
});

interface SendEmailArgs {
  to: string;
  template: TemplateNames;
  data: any;
}

export async function sendEmail({ to, template, data }: SendEmailArgs) {
  try {
    const { subject, text, html } = emailTemplates[template](data);

    const info = await transporter.sendMail({
      to,
      text,
      html,
      subject,
      from: appConfig.email.from!
    });

    console.log("Email sent:", info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error("Error sending email:", error);
    return { success: false, error };
  }
}

export async function sendPasswordResetEmail({
  to,
  name,
  token
}: {
  to: string;
  name: string;
  token: string;
}) {
  const resetUrl = `${appConfig.domainUrl}/reset-password?token=${token}`;

  const result = await sendEmail({
    to,
    template: "passwordReset",
    data: { name, resetUrl }
  });

  return result;
}

export async function verifyEmailConfig() {
  try {
    await transporter.verify();
    console.log("Email server connection verified");
    return true;
  } catch (error) {
    console.error("Email server connection failed:", error);
    return false;
  }
}
