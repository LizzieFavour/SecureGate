"use client";

import * as React from "react";
import { forgotPasswordAction } from "@/actions/auth";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { ForgotPasswordSchema } from "@/schemas/auth";

export function ForgotPasswordForm() {
  const [error, setError] = React.useState<string | null>(null);
  const [success, setSuccess] = React.useState<string | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const [validationErrors, setValidationErrors] = React.useState<{ [key: string]: string }>({});

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setSuccess(null);
    setValidationErrors({});

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    const validatedFields = ForgotPasswordSchema.safeParse(data);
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

    const res = await forgotPasswordAction(formData);

    if (res?.error) {
      setError(res.error);
    } else if (res?.success) {
      setSuccess(res.success);
    }
    
    setIsLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <div className="p-3 bg-destructive/10 text-destructive text-sm rounded-md">{error}</div>}
      {success && <div className="p-3 bg-success/10 text-success text-sm rounded-md">{success}</div>}

      <Input
        label="Email"
        name="email"
        type="email"
        placeholder="john@example.com"
        disabled={isLoading}
        error={validationErrors.email}
      />

      <Button type="submit" className="w-full" isLoading={isLoading}>
        Send Reset Link
      </Button>
    </form>
  );
}
