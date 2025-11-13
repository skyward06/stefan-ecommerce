import { appConfig } from "utils/config";

export type TemplateNames = keyof typeof emailTemplates;

export const emailTemplates = {
  passwordReset: ({ name, resetUrl }: { name: string; resetUrl: string }) => ({
    subject: "Reset Your Password",
    text: `Hello ${name},\n\nYou requested to reset your password. Please click the link below to reset your password:\n\n${resetUrl}\n\nThis link will expire in 1 hour.\n\nIf you didn't request this, please ignore this email.\n\nRegards,\nThe ${appConfig.appName} Team`,
    html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">Reset Your Password</h2>
          <p>Hello ${name},</p>
          <p>You requested to reset your password. Please click the button below to reset your password:</p>
          <div style="text-align: center; margin: 30px 0;">
            <a href="${resetUrl}" style="background-color: black; color: white; padding: 12px 20px; text-decoration: none; border-radius: 4px; display: inline-block;">Reset Password</a>
          </div>
          <p>Or copy and paste this link in your browser:</p>
          <p style="word-break: break-all; color: #666;">${resetUrl}</p>
          <p>This link will expire in 5 minutes.</p>
          <p>If you didn't request this, please ignore this email.</p>
          <p>Regards,<br>The ${appConfig.appName} Team</p>
        </div>
      `
  })
};
