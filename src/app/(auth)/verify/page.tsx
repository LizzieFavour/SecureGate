import { verifyEmailAction } from "@/actions/verification";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Verify Email - SecureGate",
  description: "Verify your email address",
};

export default async function VerifyPage({
  searchParams,
}: {
  searchParams: { token?: string };
}) {
  const token = searchParams.token;
  
  if (!token) {
    return (
      <div className="text-center space-y-4">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Invalid verification link</h1>
        <p className="text-sm text-destructive">Missing token.</p>
        <div className="mt-4">
          <Link href="/login">
            <Button variant="secondary">Back to login</Button>
          </Link>
        </div>
      </div>
    );
  }

  const result = await verifyEmailAction(token);

  return (
    <div className="text-center space-y-4">
      <h1 className="text-2xl font-bold tracking-tight text-foreground">Email Verification</h1>
      
      {result.error && (
        <div className="p-3 bg-destructive/10 text-destructive text-sm rounded-md">
          {result.error}
        </div>
      )}
      
      {result.success && (
        <div className="p-3 bg-success/10 text-success text-sm rounded-md">
          {result.success}
        </div>
      )}

      <div className="mt-8 pt-4">
        <Link href="/login">
          <Button variant="default" className="w-full">Proceed to Login</Button>
        </Link>
      </div>
    </div>
  );
}
