import { ResetPasswordForm } from "@/components/auth/ResetPasswordForm";
import { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Reset Password - SecureGate",
  description: "Set a new password for your SecureGate account",
};

export default function ResetPasswordPage() {
  return (
    <>
      <div className="text-center">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Reset your password</h1>
        <p className="mt-2 text-sm text-mutedForeground">
          Please enter your new password below.
        </p>
      </div>
      <Suspense fallback={<div className="text-center text-sm text-mutedForeground">Loading...</div>}>
        <ResetPasswordForm />
      </Suspense>
    </>
  );
}
