import {
  PASSWORD_RESET_REQUEST_TEMPLATE,
  PASSWORD_RESET_SUCCESS_TEMPLATE,
  VERIFICATION_EMAIL_TEMPLATE,
} from "./emailTemplates.js";
import { mailtrapClient, sender } from "./mailtrap.config.js";

export const sendVerificationEmail = async (email, verificationToken) => {
  await mailtrapClient.send({
    from: sender,
    to: [{ email }],
    subject: "Verify your email",
    html: VERIFICATION_EMAIL_TEMPLATE.replace("{verificationCode}", verificationToken),
    category: "Email verification",
  });
};

export const sendWelcomeEmail = async (email, name) => {
  await mailtrapClient.send({
    from: sender,
    to: [{ email }],
    subject: "Welcome!",
    html: `<h2>Welcome, ${String(name).replace(/[&<>"]/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]))}!</h2><p>Your email has been verified successfully.</p>`,
    category: "Welcome",
  });
};

export const sendPasswordResetEmail = async (email, resetURL) => {
  await mailtrapClient.send({
    from: sender,
    to: [{ email }],
    subject: "Reset your password",
    html: PASSWORD_RESET_REQUEST_TEMPLATE.replace("{resetURL}", resetURL),
    category: "Password Reset",
  });
};

export const sendResetSuccessEmail = async (email) => {
  await mailtrapClient.send({
    from: sender,
    to: [{ email }],
    subject: "Password reset successful",
    html: PASSWORD_RESET_SUCCESS_TEMPLATE,
    category: "Password Reset",
  });
};
