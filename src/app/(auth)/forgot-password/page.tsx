import { ForgotPasswordForm } from "@/components/auth/ForgotPasswordForm";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Forgot Password - SecureGate",
  description: "Reset your SecureGate password",
};

export default function ForgotPasswordPage() {
  return (
    <>
      <div className="text-center">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Forgot password?</h1>
        <p className="mt-2 text-sm text-mutedForeground">
          Enter your email and we will send you a reset link.
        </p>
      </div>
      <ForgotPasswordForm />
      <div className="text-center">
        <Link href="/login" className="text-sm font-medium text-primary hover:underline">
          Back to login
        </Link>
      </div>
    </>
  );
}
