import { RegisterForm } from "@/components/auth/RegisterForm";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Register - SecureGate",
  description: "Create a new SecureGate account",
};

export default function RegisterPage() {
  return (
    <>
      <div className="text-center">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Create an account</h1>
        <p className="mt-2 text-sm text-mutedForeground">
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-primary hover:underline">
            Sign in
          </Link>
        </p>
      </div>
      <RegisterForm />
    </>
  );
}
