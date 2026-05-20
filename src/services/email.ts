import { Resend } from "resend";
import VerificationEmail from "@/emails/VerificationEmail";
import ResetPasswordEmail from "@/emails/ResetPasswordEmail";

const resend = new Resend(process.env.RESEND_API_KEY);

const domain = process.env.NEXTAUTH_URL || "http://localhost:3000";

export const sendVerificationEmail = async (email: string, token: string) => {
  const confirmLink = `${domain}/verify?token=${token}`;

  await resend.emails.send({
    from: "SecureGate <onboarding@resend.dev>",
    to: email,
    subject: "Verify your email",
    react: VerificationEmail({ confirmLink }),
  });
};

export const sendPasswordResetEmail = async (email: string, token: string) => {
  const resetLink = `${domain}/reset-password?token=${token}`;

  await resend.emails.send({
    from: "SecureGate <onboarding@resend.dev>",
    to: email,
    subject: "Reset your password",
    react: ResetPasswordEmail({ resetLink }),
  });
};
