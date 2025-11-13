import nodemailer from "nodemailer";
import { appConfig } from "utils/config";
import { emailTemplates, TemplateNames } from "./templates";

const transporter = nodemailer.createTransport({
  host: appConfig.email.host!,
  port: Number(appConfig.email.port!),
  secure: appConfig.email.secure!,
  from: appConfig.email.from!,
  auth: {
    user: appConfig.email.auth.user!,
    pass: appConfig.email.auth.pass!
  }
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
