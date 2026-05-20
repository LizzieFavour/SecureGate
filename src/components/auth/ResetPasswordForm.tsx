"use client";

import * as React from "react";
import { resetPasswordAction } from "@/actions/verification";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { ResetPasswordSchema } from "@/schemas/auth";
import { useSearchParams, useRouter } from "next/navigation";

export function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token") || "";
  const router = useRouter();

  const [error, setError] = React.useState<string | null>(null);
  const [success, setSuccess] = React.useState<string | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const [validationErrors, setValidationErrors] = React.useState<{ [key: string]: string }>({});

  const [passwordStrength, setPasswordStrength] = React.useState("");

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (val.length === 0) setPasswordStrength("");
    else if (val.length < 8) setPasswordStrength("Weak");
    else if (/[A-Z]/.test(val) && /[0-9]/.test(val)) setPasswordStrength("Strong");
    else setPasswordStrength("Medium");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setSuccess(null);
    setValidationErrors({});

    const formData = new FormData(e.currentTarget);
    formData.append("token", token);
    
    const data = Object.fromEntries(formData.entries());

    const validatedFields = ResetPasswordSchema.safeParse(data);
    if (!validatedFields.success) {
      const fieldErrors: { [key: string]: string } = {};
      validatedFields.error.issues.forEach((issue) => {
        if (issue.path[0]) {
          fieldErrors[issue.path[0].toString()] = issue.message;
        }
      });
      setValidationErrors(fieldErrors);
      setIsLoading(false);
      return;
    }

    const res = await resetPasswordAction(formData);

    if (res?.error) {
      setError(res.error);
    } else if (res?.success) {
      setSuccess(res.success);
      setTimeout(() => {
        router.push("/login");
      }, 2000);
    }
    
    setIsLoading(false);
  };

  if (!token) {
    return <div className="p-3 bg-destructive/10 text-destructive text-sm rounded-md">Missing token. Invalid link.</div>;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <div className="p-3 bg-destructive/10 text-destructive text-sm rounded-md">{error}</div>}
      {success && <div className="p-3 bg-success/10 text-success text-sm rounded-md">{success}</div>}

      <div className="space-y-1">
        <Input
          label="New Password"
          name="password"
          type="password"
          placeholder="********"
          disabled={isLoading || !!success}
          error={validationErrors.password}
          onChange={handlePasswordChange}
        />
        {passwordStrength && !success && (
          <p className={`text-xs ${
            passwordStrength === "Weak" ? "text-destructive" :
            passwordStrength === "Medium" ? "text-warning" : "text-success"
          }`}>
            Password strength: {passwordStrength}
          </p>
        )}
      </div>

      <Button type="submit" className="w-full" isLoading={isLoading} disabled={!!success}>
        Reset Password
      </Button>
    </form>
  );
}
