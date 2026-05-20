import { LoginForm } from "@/components/auth/LoginForm";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login - SecureGate",
  description: "Sign in to your SecureGate account",
};

export default function LoginPage() {
  return (
    <>
      <div className="text-center">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Sign in to your account</h1>
        <p className="mt-2 text-sm text-mutedForeground">
          Or{" "}
          <Link href="/register" className="font-medium text-primary hover:underline">
            create a new account
          </Link>
        </p>
      </div>
      <LoginForm />
    </>
  );
}
