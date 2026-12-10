import {
  PASSWORD_RESET_REQUEST_TEMPLATE,
  PASSWORD_RESET_SUCCESS_TEMPLATE,
  VERIFICATION_EMAIL_TEMPLATE,
} from "./emailTemplates.js";
import { mailtrapClient, sender } from "./mailtrap.config.js";

const send = async (message) => mailtrapClient.send(message);

export const sendVerificationEmail = async (email, verificationToken) => {
  await send({
    from: sender,
    to: [{ email }],
    subject: "Verify your email",
    html: VERIFICATION_EMAIL_TEMPLATE.replace("{verificationCode}", verificationToken),
    category: "Email verification",
  });
};

export const sendWelcomeEmail = async (email, name) => {
  await send({
    from: sender,
    to: [{ email }],
    template_uuid: process.env.MAILTRAP_WELCOME_TEMPLATE_UUID,
    template_variables: { company_info_name: "Auth Company", name },
  });
};

export const sendPasswordResetEmail = async (email, resetURL) => {
  await send({
    from: sender,
    to: [{ email }],
    subject: "Reset your password",
    html: PASSWORD_RESET_REQUEST_TEMPLATE.replace("{resetURL}", resetURL),
    category: "Password Reset",
  });
};

export const sendResetSuccessEmail = async (email) => {
  await send({
    from: sender,
    to: [{ email }],
    subject: "Password reset successful",
    html: PASSWORD_RESET_SUCCESS_TEMPLATE,
    category: "Password Reset",
  });
};
